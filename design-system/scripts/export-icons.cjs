// Exports the app's icon set (mobile/src/icons/Icon.tsx) to assets/icons/<name>.svg for the web design system.
// The RN component is the single source; this reads the SVG it renders in the catalog web export.
// Run: (cd mobile && npm run catalog:web) && node design-system/scripts/export-icons.cjs
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../mobile/dist-web'), OUT = path.join(__dirname, '../../assets/icons');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg' };
const names = [...fs.readFileSync(path.join(__dirname, '../../mobile/src/icons/Icon.tsx'), 'utf8').matchAll(/^  (\w+): \{/gm)].map((m) => m[1]);
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(0, '127.0.0.1');
(async () => {
  await new Promise((r) => (server.listening ? r() : server.once('listening', r)));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 420, height: 2000 } });
  await p.goto(`http://127.0.0.1:${server.address().port}/`);
  await p.waitForTimeout(2000);
  const svgs = await p.evaluate((names) => {
    const out = {};
    for (const el of document.querySelectorAll('div')) {
      const t = el.textContent.trim();
      if (el.children.length === 0 && names.includes(t) && !out[t]) {
        const svg = el.parentElement.querySelector('svg');
        if (svg) out[t] = svg.outerHTML;
      }
    }
    return out;
  }, names);
  fs.mkdirSync(OUT, { recursive: true });
  for (const n of names) {
    if (!svgs[n]) throw new Error(`icon ${n} not found in the catalog`);
    const svg = svgs[n].replace(/<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">').replace(/ style="[^"]*"/g, '');
    fs.writeFileSync(path.join(OUT, `${n}.svg`), svg + '\n');
  }
  console.log(`Exported ${names.length} icons → assets/icons/`);
  await b.close(); server.close();
})();
