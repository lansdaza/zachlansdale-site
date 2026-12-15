// Signed cookies with WebCrypto HMAC. The key comes from SESSION_SECRET, or from ADMIN_PASSWORD when that's all there is.
const enc = new TextEncoder();

const b64u = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64u = (s: string) => {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
};

export function secret(): string | null {
  const s = Netlify.env.get("SESSION_SECRET") || Netlify.env.get("ADMIN_PASSWORD");
  return s ? "zl:" + s : null;
}

async function key(s: string) {
  return crypto.subtle.importKey("raw", enc.encode(s), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function sign(payload: Record<string, unknown>): Promise<string | null> {
  const s = secret();
  if (!s) return null;
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign("HMAC", await key(s), enc.encode(body));
  return body + "." + b64u(sig);
}

export async function verify(token: string | undefined | null): Promise<Record<string, any> | null> {
  const s = secret();
  if (!s || !token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(s), fromB64u(sig), enc.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(fromB64u(body)));
    if (typeof p.x !== "number" || p.x < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

// Compare two strings without leaking where they differ.
export async function sameText(a: string, b: string): Promise<boolean> {
  const k = await crypto.subtle.importKey("raw", crypto.getRandomValues(new Uint8Array(32)), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const [x, y] = await Promise.all([crypto.subtle.sign("HMAC", k, enc.encode(a)), crypto.subtle.sign("HMAC", k, enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < u.length; i++) d |= u[i] ^ v[i];
  return d === 0;
}

export const randomToken = (n = 24) => b64u(crypto.getRandomValues(new Uint8Array(n)));
