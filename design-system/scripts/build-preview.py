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

# Local media: original artwork, reference captures and the sample listening clip.
MIME = {'.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg'}
def inline(m):
    path = (ROOT / m.group(2)) if m.group(1) else (D / m.group(2))
    return f'src="data:{MIME[path.suffix]};base64,{b64(path)}"'
html = re.sub(r'src="(\.\./)?((?:assets|img)/[\w/.-]+\.(?:svg|webp|png|mp3))"', inline, html)

# Scripts: inline the modules into the page's module script.
persian = (D / 'js/persian.js').read_text().replace('export ', '')
sounds = (D / 'js/sounds.js').read_text().replace('export ', '')
demos = (D / 'js/component-demos.js').read_text().replace('export function ', 'function ')
sound_data = {n: f'data:audio/mpeg;base64,{b64(ROOT / "assets/sounds" / f"{n}.mp3")}' for n in ['correct', 'incorrect', 'streak-5', 'lesson-complete']}
sounds = sounds.replace("baseUrl = new URL('../../assets/sounds/', import.meta.url)", 'baseUrl') \
               .replace('new Audio(new URL(`${name}.mp3`, baseUrl))', 'new Audio(SOUND_DATA[name])')
sounds = 'const SOUND_DATA = ' + repr(sound_data).replace("'", '"') + ';\n' + sounds
html, n = re.subn(
    r"^import \{[^}]+\} from './js/sounds\.js';\n"
    r"import \{[^}]+\} from './js/persian\.js';\n"
    r"import \{[^}]+\} from './js/component-demos\.js';\n",
    lambda m: '\n'.join((persian, sounds, demos, '')), html, count=1, flags=re.M,
)
assert n == 1, 'module imports not found'
assert '../assets/' not in html and not re.search(r'src="(?:assets|img)/', html), 'unresolved asset path'
assert not re.search(r'^import ', html, re.M) and 'import.meta' not in html and 'SOUND_DATA[name]' in html

out = D / 'design-system-preview.html'
out.write_text(html)
print(f'Built {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)')
