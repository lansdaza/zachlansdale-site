"""Give every /assets/*.css|js reference a content hash, so assets can be cached for a year
and a deploy still lands at once. Page changes happen in place now (site.js), so the old
speculation rules are taken out: the router fetches the other pages itself."""
import hashlib, pathlib, re
P = pathlib.Path(__file__).resolve().parent.parent / 'public'
def h(rel):
    f = P / rel.lstrip('/')
    return hashlib.sha1(f.read_bytes()).hexdigest()[:8] if f.exists() else None
SPEC = '<script type="speculationrules">{"prefetch":[{"urls":["/","/lab/","/about/","/taste/"],"eagerness":"eager"}],"prerender":[{"where":{"href_matches":["/","/lab/","/about/","/taste/"]},"eagerness":"moderate"}]}</script>'
MAIN = {'index.html', 'lab/index.html', 'about/index.html', 'taste/index.html'}
n = 0
# site.js loads the Side A record on demand; its link gets a hash too, before the pages stamp site.js itself
sj = P / 'assets/site.js'; so = sj.read_text()
sn = re.sub(r"(/assets/score\.js)(\?v=[0-9a-f]+)?", lambda m: m.group(1) + '?v=' + h(m.group(1)), so)
if sn != so: sj.write_text(sn)
for f in list(P.glob('*.html')) + list(P.glob('*/index.html')) + list(P.glob('taste/*/index.html')):
    rel = str(f.relative_to(P)); s = f.read_text(); o = s
    s = re.sub(r'(/assets/[A-Za-z0-9_.-]+\.(?:css|js))(\?v=[0-9a-f]+)?', lambda m: m.group(1) + ('?v=' + h(m.group(1)) if h(m.group(1)) else ''), s)
    s = re.sub(r'<script type="speculationrules">.*?</script>\n?', '', s)
    if s != o: f.write_text(s); n += 1
print('stamped', n, 'pages')
