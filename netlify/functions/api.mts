import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { sign, verify, sameText, randomToken, secret } from "./lib/auth.mts";
import TASTE from "./lib/taste-public.mts";
import EV from "./lib/taste-ev.mts";
import COPY from "./lib/taste-copy.mts";
import INBOX from "./lib/inbox.json";
// what Taste Protocol has learned since this edition was cut; a nightly task rewrites this file from the live profile
import LIVE from "./lib/taste-live.json";
// the public wording laid over the source rules, then the live layer: retired rules out, rewordings in, strengths and new rules on top
const L: any = LIVE || {};
const RETIRED = new Set<string>(Array.isArray(L.retired) ? L.retired : []);
const DOMS = new Set<string>(TASTE.domains.map((d: any) => d.id));
const PUBLIC = {
  ...TASTE,
  updated: L.updated && L.updated > TASTE.updated ? L.updated : TASTE.updated,
  rules: [
    ...TASTE.rules.filter((r: any) => !RETIRED.has(r.id)).map((r: any) => {
      const o: any = { ...r }, rw = L.reworded && L.reworded[r.id], c = (COPY as any)[r.id];
      if (rw) o.t = String(rw);
      else if (c) { if (c.t) o.t = c.t; if (c.w !== undefined) { if (c.w) o.w = c.w; else delete o.w; } }
      const k = L.kept && L.kept[r.id]; if (k) o.kept = k;
      return o;
    }),
    ...(Array.isArray(L.added) ? L.added : []).filter((r: any) => r && r.id && r.t && DOMS.has(r.d) && !RETIRED.has(r.id))
      .map((r: any) => ({ id: String(r.id), d: r.d, t: String(r.t), p: r.p === "stated" ? "stated" : "observed", ...(r.w ? { w: String(r.w) } : {}), ...(L.kept && L.kept[r.id] ? { kept: L.kept[r.id] } : {}), live: true })),
  ],
};
// the public Index: one mark per rule, by domain, from the same live edition, so it grows as Taste learns. No rule text.
const ORDER: Record<string, number> = { stated: 0, observed: 1, inferred: 2 };
const INDEX = {
  updated: PUBLIC.updated,
  domains: TASTE.domains.map((d: any) => ({
    n: d.name,
    p: PUBLIC.rules.filter((r: any) => r.d === d.id).map((r: any) => r.p).sort((a: string, b: string) => (ORDER[a] ?? 2) - (ORDER[b] ?? 2)).map((x: string) => x === "stated" ? "s" : x === "observed" ? "o" : "i").join(""),
  })),
};
import { VOICE, WRITING } from "./lib/voice.mts";

const DAY = 86400000;
const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const err = (status: number, message: string, extra: Record<string, unknown> = {}) => json({ error: message, ...extra }, status);
const site = () => getStore({ name: "site", consistency: "strong" });
const media = () => getStore({ name: "media", consistency: "strong" });
const access = () => getStore({ name: "access", consistency: "strong" });
const emailOk = (e: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(e);
const clean = (s: unknown, n = 400) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

async function isAdmin(context: Context) {
  const p = await verify(context.cookies.get("zl_admin"));
  return !!p && p.r === "admin";
}
/* Guest access to the full profile is closed while the product is being built: approving someone
   keeps them on the list but shows them nothing. Flip to true only when guests should see it again. */
const GUESTS_OPEN = false;
// someone Zach approved, whether or not guests can open the full profile yet
async function approvedGuest(context: Context): Promise<string | null> {
  const p = await verify(context.cookies.get("zl_taste"));
  if (!p || p.r !== "taste" || !p.e) return null;
  const rec: any = await access().get("req/" + p.e, { type: "json" });
  return rec && rec.status === "approved" ? p.e : null;
}
async function tasteUser(context: Context): Promise<string | null> {
  if (await isAdmin(context)) return "admin";
  if (!GUESTS_OPEN) return null;
  const p = await verify(context.cookies.get("zl_taste"));
  if (!p || p.r !== "taste" || !p.e) return null;
  const rec: any = await access().get("req/" + p.e, { type: "json" });
  return rec && rec.status === "approved" ? p.e : null;
}
function setCookie(context: Context, name: string, value: string, days: number) {
  context.cookies.set({ name, value, path: "/", httpOnly: true, secure: true, sameSite: "Lax", expires: new Date(Date.now() + days * DAY) });
}

async function seed(req: Request) {
  const r = await fetch(new URL("/data/content.json", req.url));
  if (!r.ok) throw new Error("seed missing");
  return r.json();
}
async function loadContent(req: Request) {
  const saved: any = await site().get("content", { type: "json" });
  if (!saved) return seed(req);
  // Fields added to the site after the last publish come from the seed, so new sections never show up empty.
  try {
    const s = await seed(req);
    saved.site = { ...(s.site || {}), ...(saved.site || {}) };
    for (const k of ["brands", "frames", "lab"]) if (!Array.isArray(saved[k])) saved[k] = s[k] || [];
  } catch {}
  return saved;
}
function publicView(c: any) {
  const brands = (c.brands || []).filter((b: any) => b.on !== false);
  const live = new Set(brands.map((b: any) => b.id));
  return {
    ...c,
    brands,
    frames: (c.frames || []).filter((f: any) => f.on !== false && live.has(f.p)),
    lab: (c.lab || []).filter((l: any) => l.on !== false),
  };
}

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const m = req.method;

  try {
    /* ---------- content ---------- */
    if (path === "/api/content" && m === "GET") {
      const c = await loadContent(req);
      if (url.searchParams.get("all") === "1") {
        if (!(await isAdmin(context))) return err(401, "Sign in first");
        return json(c);
      }
      return json(publicView(c), 200, { "cache-control": "public, max-age=0, must-revalidate" });
    }
    if (path === "/api/content" && m === "PUT") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const c: any = await req.json();
      if (!c || typeof c !== "object" || !c.site || !Array.isArray(c.frames) || !Array.isArray(c.brands)) return err(400, "That doesn't look like site content");
      c.updated = new Date().toISOString();
      const prev = await site().get("content", { type: "json" });
      if (prev) await site().setJSON("history/" + Date.now(), prev);
      await site().setJSON("content", c);
      // keep the 12 most recent versions
      const { blobs } = await site().list({ prefix: "history/" });
      const old = blobs.map((b) => b.key).sort().slice(0, Math.max(0, blobs.length - 12));
      await Promise.all(old.map((k) => site().delete(k)));
      return json({ ok: true, updated: c.updated });
    }
    // Frames staged from Figma, including the ones that never went on the wall. Only the studio sees this list.
    if (path === "/api/inbox" && m === "GET") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      return new Response(JSON.stringify(INBOX), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    }
    if (path === "/api/history" && m === "GET") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const { blobs } = await site().list({ prefix: "history/" });
      return json(blobs.map((b) => +b.key.split("/")[1]).sort((a, b) => b - a));
    }
    if (path === "/api/history/restore" && m === "POST") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const { at } = await req.json();
      const v = await site().get("history/" + Number(at), { type: "json" });
      if (!v) return err(404, "That version is gone");
      const cur = await site().get("content", { type: "json" });
      if (cur) await site().setJSON("history/" + Date.now(), cur);
      await site().setJSON("content", v);
      return json({ ok: true });
    }

    /* ---------- sign in ---------- */
    if (path === "/api/me" && m === "GET") {
      const t = await tasteUser(context);
      return json({ admin: await isAdmin(context), taste: !!t, setup: !!Netlify.env.get("ADMIN_PASSWORD") });
    }
    if (path === "/api/login" && m === "POST") {
      const pw = Netlify.env.get("ADMIN_PASSWORD");
      if (!pw || !secret()) return err(503, "Add ADMIN_PASSWORD in Netlify first, then redeploy.");
      const { password } = await req.json().catch(() => ({}));
      await new Promise((r) => setTimeout(r, 350));
      if (!password || !(await sameText(String(password), pw))) return err(401, "That's not it");
      const tok = await sign({ r: "admin", x: Date.now() + 30 * DAY });
      setCookie(context, "zl_admin", tok!, 30);
      return json({ ok: true });
    }
    if (path === "/api/logout" && m === "POST") {
      context.cookies.delete({ name: "zl_admin", path: "/" });
      return json({ ok: true });
    }

    /* ---------- media ---------- */
    if (path === "/api/media" && m === "POST") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const type = clean(req.headers.get("content-type") || "application/octet-stream", 80);
      if (!/^(image\/(jpeg|png|webp|gif|avif|svg\+xml)|video\/(mp4|webm|quicktime)|text\/html)$/.test(type)) return err(415, "Images, video or an HTML toy only");
      const part = Number(url.searchParams.get("part") || 0), parts = Number(url.searchParams.get("parts") || 1);
      let k = clean(url.searchParams.get("key"), 120);
      if (!k) {
        const base = clean(url.searchParams.get("name") || "file", 60).toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "file";
        k = Date.now().toString(36) + "-" + base;
      }
      if (!/^[a-z0-9-]+$/.test(k) || part < 0 || parts < 1 || parts > 40 || part >= parts) return err(400, "Bad upload");
      const buf = await req.arrayBuffer();
      if (parts === 1) await media().set(k, buf, { metadata: { type, parts: 1 } });
      else {
        await media().set(k + "/p" + part, buf);
        if (part === parts - 1) await media().set(k, new ArrayBuffer(0), { metadata: { type, parts } });
      }
      return json({ ok: true, key: k, url: "/media/" + k });
    }
    if (path.startsWith("/media/") && m === "GET") {
      const k = path.slice(7);
      if (!/^[a-z0-9-]+$/.test(k)) return new Response("Not found", { status: 404 });
      const head: any = await media().getWithMetadata(k, { type: "arrayBuffer" });
      if (!head) return new Response("Not found", { status: 404 });
      const md = head.metadata || {};
      const hdr = { "content-type": md.type || "application/octet-stream", "cache-control": "public, max-age=31536000, immutable" };
      if (!md.parts || md.parts === 1) return new Response(head.data, { headers: hdr });
      const n = md.parts;
      const stream = new ReadableStream({
        async start(ctrl) {
          for (let i = 0; i < n; i++) {
            const b = await media().get(k + "/p" + i, { type: "arrayBuffer" });
            if (b) ctrl.enqueue(new Uint8Array(b));
          }
          ctrl.close();
        },
      });
      return new Response(stream, { headers: hdr });
    }
    if (path === "/api/media/delete" && m === "POST") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const { key: k } = await req.json();
      if (!/^[a-z0-9-]+$/.test(String(k))) return err(400, "Bad key");
      const md: any = await media().getMetadata(k);
      if (md?.metadata?.parts > 1) for (let i = 0; i < md.metadata.parts; i++) await media().delete(k + "/p" + i);
      await media().delete(k);
      return json({ ok: true });
    }

    /* ---------- taste access ---------- */
    if (path === "/api/access/request" && m === "POST") {
      const b: any = await req.json().catch(() => ({}));
      if (b.website) return json({ ok: true }); // a field people never see
      const email = clean(b.email, 254).toLowerCase();
      if (!emailOk(email)) return err(400, "That email doesn't look right");
      const k = "req/" + email;
      const prev: any = await access().get(k, { type: "json" });
      if (prev) return json({ ok: true, status: prev.status === "approved" ? "approved" : "pending" });
      const { blobs } = await access().list({ prefix: "req/" });
      if (blobs.length > 2000) return err(429, "Lots of requests right now. Try again later.");
      const TOOLS = ["Figma", "Slack", "Meeting notes", "Claude", "ChatGPT", "Notion", "Linear", "Other"];
      const own = b.own === true ? { own: true, scope: b.scope === "team" ? "team" : "me", tools: (Array.isArray(b.tools) ? b.tools : []).filter((t: any) => TOOLS.includes(t)).slice(0, 8) } : {};
      await access().setJSON(k, { email, name: clean(b.name, 80), why: clean(b.why, 600), ...own, status: "pending", at: Date.now() });
      return json({ ok: true, status: "pending" });
    }
    if (path === "/api/access" && m === "GET") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const { blobs } = await access().list({ prefix: "req/" });
      const all = await Promise.all(blobs.map((b) => access().get(b.key, { type: "json" })));
      return json(all.filter(Boolean).sort((a: any, b: any) => b.at - a.at));
    }
    if (path === "/api/access/decide" && m === "POST") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const { email, action } = await req.json();
      const k = "req/" + String(email).toLowerCase();
      const rec: any = await access().get(k, { type: "json" });
      if (!rec) return err(404, "No request from that email");
      if (rec.token) await access().delete("tok/" + rec.token);
      if (action === "approve") {
        rec.status = "approved";
        rec.token = randomToken();
        rec.decided = Date.now();
        await access().setJSON("tok/" + rec.token, { email: rec.email });
      } else if (action === "revoke" || action === "decline") {
        rec.status = action === "revoke" ? "revoked" : "declined";
        delete rec.token;
        rec.decided = Date.now();
      } else if (action === "delete") {
        await access().delete(k);
        return json({ ok: true });
      } else return err(400, "Unknown action");
      await access().setJSON(k, rec);
      return json({ ok: true, rec, link: rec.token ? url.origin + "/taste/enter?k=" + rec.token : null });
    }
    if (path === "/taste/enter" && m === "GET") {
      const t = clean(url.searchParams.get("k"), 80);
      const hit: any = t && (await access().get("tok/" + t, { type: "json" }));
      if (!hit) return Response.redirect(url.origin + "/taste/?invite=used", 302);
      const tok = await sign({ r: "taste", e: hit.email, x: Date.now() + 180 * DAY });
      if (!tok) return Response.redirect(url.origin + "/taste/?invite=setup", 302);
      setCookie(context, "zl_taste", tok, 180);
      const rec: any = await access().get("req/" + hit.email, { type: "json" });
      if (rec) { rec.opened = Date.now(); await access().setJSON("req/" + hit.email, rec); }
      return new Response(null, { status: 302, headers: { location: url.origin + (GUESTS_OPEN ? "/taste/" : "/taste/start/"), "cache-control": "no-store" } });
    }
    if (path === "/api/taste/index" && m === "GET") return json(INDEX);
    if (path === "/api/taste" && m === "GET") {
      const who = await tasteUser(context);
      if (!who) return err(401, "By request", (await approvedGuest(context)) ? { approved: true } : {});
      return json({ ...PUBLIC, viewer: who === "admin" ? "admin" : "guest" });
    }
    if (path.startsWith("/taste-ev/") && m === "GET") {
      if (!(await tasteUser(context))) return new Response("By request", { status: 401 });
      const id = path.slice(10).replace(/\.jpg$/, "");
      const b64 = (EV as Record<string, string>)[id];
      if (!b64) return new Response("Not found", { status: 404 });
      return new Response(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=86400" } });
    }

    /* ---------- write it in my voice ---------- */
    if (path === "/api/draft" && m === "POST") {
      if (!(await isAdmin(context))) return err(401, "Sign in first");
      const b: any = await req.json();
      const prompt = `You are writing copy for Zach Lansdale's personal website, as Zach, in his own voice.

${VOICE}

His writing rules:
${WRITING}

Hard rules: no em dashes, no hype words, plain and specific, first person where it fits. Return only the new text, nothing else.

Where it goes: ${clean(b.field, 120)}${b.hint ? " (" + clean(b.hint, 200) + ")" : ""}
Roughly ${Number(b.words) || 30} words.
What's there now: ${clean(b.current, 2000) || "(empty)"}
${b.note ? "What he wants: " + clean(b.note, 600) : ""}`;
      const keyA = Netlify.env.get("ANTHROPIC_API_KEY");
      if (!keyA) return err(501, "No model connected yet", { prompt });
      const base = (Netlify.env.get("ANTHROPIC_BASE_URL") || "https://api.anthropic.com").replace(/\/$/, "");
      const r = await fetch(base + "/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": keyA, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: Netlify.env.get("DRAFT_MODEL") || "claude-sonnet-5-5", max_tokens: 600, messages: [{ role: "user", content: prompt }] }),
      });
      if (!r.ok) return err(502, "The model didn't answer", { prompt });
      const d: any = await r.json();
      const text = (d.content || []).map((x: any) => x.text || "").join("").trim().replace(/—/g, ", ");
      return json({ text });
    }

    return err(404, "Not found");
  } catch (e: any) {
    console.error(e);
    return err(500, "Something broke on our side");
  }
};

export const config: Config = {
  path: ["/api/*", "/media/*", "/taste-ev/*", "/taste/enter"],
};
