"""Builds design-system/design-system-preview.html: a one-file copy of index.html with the
fonts, CSS, token data, scripts and sounds inlined, so it opens with a double-click anywhere.
Run after build-tokens.mjs:  python3 design-system/scripts/build-preview.py   (no dependencies)"""
import base64, pathlib, re

D = pathlib.Path(__file__).resolve().parents[1]
ROOT = D.parent
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()

# Fonts: only the weights the system uses, as WOFF2 data URIs
used = {'Light', 'Regular', 'Medium', 'SemiBold', 'Bold', 'Black'}
faces = []
for block in re.findall(r'@font-face \{.*?\}', (D / 'css/fonts.css').read_text(), re.S):
    weight = re.search(r'Peyda-(\w+)\.woff2', block).group(1)
    if weight in used:
        data = b64(ROOT / 'assets/fonts/peyda/woff2' / f'Peyda-{weight}.woff2')
        faces.append(re.sub(r'src:.*?;', f'src: url(data:font/woff2;base64,{data}) format("woff2");', block, flags=re.S))
css = '\n'.join(faces) + '\n' + '\n'.join((D / f).read_text() for f in ['build/tokens.css', 'css/base.css', 'css/grid.css', 'css/components.css'])

html = (D / 'index.html').read_text()
html, n = re.subn(r'(<link rel="stylesheet" href="[^"]+">\s*)+', lambda m: f'<style>\n{css}\n</style>\n', html, count=1)
assert n == 1, 'stylesheet links not found'
html = html.replace('<script src="build/tokens.js"></script>', f'<script>\n{(D / "build/tokens.js").read_text()}</script>')

# Sidebar: pre-render the navigation so it shows even where scripts don't run (the page script reuses it)
import html as _h
_pages = re.findall(r'<section class="doc-page" id="([^"]+)" data-page="[^"]+" data-group="([^"]+)"(?: data-icon="([^"]*)")?(?: data-icon-img="([^"]*)")?(?: data-icon="([^"]*)")? data-title="([^"]+)"', html)
_groups = {}
for pid, grp, icon, img, icon2, title in _pages:
    mark = f'<img src="../assets/icons/{img}.svg" alt="" width="18" height="18">' if img else (icon or icon2)
    _groups.setdefault(grp, []).append(f'<a class="doc-link" href="#{pid}" data-page="{pid}"><span class="doc-link__icon" aria-hidden="true">{mark}</span><span>{title}</span></a>')
_nav = ''.join(f'<div class="doc-group"><div class="doc-group__label">{g}</div>{"".join(links)}</div>' for g, links in _groups.items())
assert len(_pages) == html.count('<section class="doc-page"'), (len(_pages), html.count('<section class="doc-page"'))
html = html.replace('<nav id="nav"></nav>', f'<nav id="nav">{_nav}</nav>', 1)

# Images: character art, poses and icons (SVG) and the Figma comparison captures (WebP) as data URIs
MIME = {'.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png'}
def inline(m):
    path = (ROOT / m.group(2)) if m.group(1) else (D / m.group(2))
    return f'src="data:{MIME[path.suffix]};base64,{b64(path)}"'
html = re.sub(r'src="(\.\./)?((?:assets|img)/[\w/.-]+\.(?:svg|webp|png))"', inline, html)

# Scripts: inline the two modules into the page's module script
persian = (D / 'js/persian.js').read_text().replace('export ', '')
sounds = (D / 'js/sounds.js').read_text().replace('export ', '')
sound_data = {n: f'data:audio/mpeg;base64,{b64(ROOT / "assets/sounds" / f"{n}.mp3")}' for n in ['correct', 'incorrect', 'streak-5', 'lesson-complete']}
sounds = sounds.replace("baseUrl = new URL('../../assets/sounds/', import.meta.url)", 'baseUrl') \
               .replace('new Audio(new URL(`${name}.mp3`, baseUrl))', 'new Audio(SOUND_DATA[name])')
sounds = 'const SOUND_DATA = ' + repr(sound_data).replace("'", '"') + ';\n' + sounds
html, n = re.subn(r"^import \{[^}]+\} from './js/sounds\.js';\nimport \{[^}]+\} from './js/persian\.js';\n",
                  lambda m: persian + '\n' + sounds + '\n', html, count=1, flags=re.M)
assert n == 1, 'module imports not found'
assert '../assets/' not in html and 'src="img/' not in html, 'unresolved asset path'
assert not re.search(r'^import ', html, re.M) and 'import.meta' not in html and 'SOUND_DATA[name]' in html

out = D / 'design-system-preview.html'
out.write_text(html)
print(f'Built {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)')
