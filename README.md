# zachlansdale.me

Zach Lansdale's personal site. Static pages in `public/`, one Netlify function in `netlify/functions/api.mts` (studio CMS, Taste access, inbox). Site content lives in Netlify Blobs, not in this repo, so deploys never touch it.

## Deploy
1. `python3 tools/stamp.py` (versions the asset links)
2. Deploy with the Netlify MCP deploy-site flow for site id `9fbc3414-fd11-48c8-a421-0b37df41031e`, from this folder.
3. Commit and push here, so this repo always matches what is live.

The Netlify site is not linked to this repo on purpose: pushing does not deploy by itself.

## Taste sync
`netlify/functions/lib/taste-live.json` is rewritten nightly by the "Taste Protocol to website" scheduled task from the live Taste Protocol profile: strengths, rules added since the edition was cut, rewordings and retirements. Only finished rules go in, never inbox candidates. `taste-public.mts` is the cleaned edition underneath it.

Secrets (ADMIN_PASSWORD, SESSION_SECRET, ANTHROPIC_API_KEY) live in Netlify environment variables only. Never commit them.
