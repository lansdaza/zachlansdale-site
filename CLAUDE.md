# zachlansdale.me

This repo is the source of truth for the live site. A nightly scheduled task deploys from it, so anything not pushed here gets overwritten on the next sync.

- Before every deploy: `python3 tools/stamp.py`, commit, push to main. Then deploy with the Netlify MCP deploy-site flow (site id `9fbc3414-fd11-48c8-a421-0b37df41031e`) from a clean checkout of main, with `.git` moved aside during the upload.
- Content edits go through the studio (Netlify Blobs), not code. Publishing site content is Zach's action.
- `netlify/functions/lib/taste-live.json` is written by the nightly "Taste Protocol to website" task. Edit it by hand only to fix it.
- Never commit secrets. ADMIN_PASSWORD, SESSION_SECRET and ANTHROPIC_API_KEY live in Netlify env vars; Zach sets ADMIN_PASSWORD himself.
- Never add personal family photos to this repo. No em dashes in copy written for Zach.
