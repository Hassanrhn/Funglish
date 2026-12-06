// Builds design-system/review/review.html: a single self-contained page for design review
// (character names and sheets, the host redesign, icons and components next to the Figma file).
// Usage: node design-system/scripts/build-review.mjs <shots-dir>
//   <shots-dir> holds fig-*.png (crops of the Figma "Components" section), ours-*.png (sections of the
//   RN catalog web export) and icons-before.png. Without it, the comparison sections are left out.
// Also writes every pose to assets/characters/poses/<character>-<pose>.svg.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cast, draw, EXPRESSIONS, VIEWS } from './character-poses.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const shots = process.argv[2];
const img = (f) => (shots && existsSync(join(shots, f)) ? `data:image/png;base64,${readFileSync(join(shots, f)).toString('base64')}` : null);
const font = (w) => `@font-face{font-family:Peyda;font-weight:${w[1]};src:url(data:font/woff2;base64,${readFileSync(join(root, 'assets/fonts/peyda/woff2', `Peyda-${w[0]}.woff2`)).toString('base64')}) format('woff2')}`;

// ── Characters ─────────────────────────────────────────────────────────────
const chars = cast(root);
const CAST = [
  { key: 'fan', fa: 'فان', latin: 'Fan', meaning: 'از «Fun» و حرف F', tint: '#FFF0E3', role: 'میزبان و معلم',
    about: 'شخصیت اصلی فانگلیش. بدنش خودِ حرف F است: سرِ زرد بالای F و بدنِ نارنجی دو شاخه‌ی دیگرش. مهربان، صبور و تشویق‌کننده؛ درس را شروع می‌کند، راهنمایی می‌دهد و در خانه و اعلان‌ها با کاربر حرف می‌زند.',
    line: '«آماده‌ای؟ امروز فقط پنج دقیقه!»' },
  { key: 'bean', fa: 'واژه', latin: 'Vazheh', meaning: 'یعنی «کلمه»', tint: '#E6F7EE', role: 'واژگان',
    about: 'کنجکاو و پرانرژی. کلمه‌های تازه را مثل برچسب جمع می‌کند و از یاد گرفتن یک کلمه‌ی جدید ذوق می‌کند. در درس‌های واژگان و هر جا کلمه‌ی جدید می‌آید ظاهر می‌شود.',
    line: '«این یکی رو نداشتم!»' },
  { key: 'bloom', fa: 'آوا', latin: 'Ava', meaning: 'یعنی «صدا»', tint: '#FFE9E0', role: 'شنیدن و تلفظ',
    about: 'پرشور، اهل آواز و موسیقی و عاشق تلفظ درست. در تمرین‌های شنیداری و گفتاری و بازخورد تلفظ کنار کاربر است.',
    line: '«یه بار دیگه، بلندتر!»' },
  { key: 'peak', fa: 'گپ', latin: 'Gap', meaning: 'یعنی «گفتگو»', tint: '#FFF6E5', role: 'گفتگو و داستان',
    about: 'اجتماعی و شوخ، همیشه آماده‌ی حرف زدن. اشتباه می‌کند و به اشتباهش می‌خندد، پس به کاربر یاد می‌دهد از اشتباه نترسد. در گفتگوها، داستان‌ها و لحظه‌های «اوپس».',
    line: '«اشکال نداره، دوباره!»' },
];

const poseDir = join(root, 'assets', 'characters', 'poses');
mkdirSync(poseDir, { recursive: true });
for (const c of CAST) for (const p of [...VIEWS, ...EXPRESSIONS]) writeFileSync(join(poseDir, `${c.key}-${p.key}.svg`), draw(chars[c.key], p.key) + '\n');

const cell = (c, p) => `<figure class="pose" style="background:${c.tint}">${draw(chars[c.key], p.key)}<figcaption>${p.fa}<span>${p.key}</span></figcaption></figure>`;
const sheet = (c) => `
<section class="sheet" id="${c.key}">
  <header class="sheet-head">
    <div><h3>${c.fa} <small>${c.latin} · ${c.meaning}</small></h3><p class="role">${c.role}</p></div>
    <p class="quote">${c.line}</p>
  </header>
  <h4>چرخش (turnaround)</h4>
  <div class="row views">${VIEWS.map((p) => cell(c, p)).join('')}</div>
  <h4>حالت‌ها (expressions)</h4>
  <div class="row exprs">${EXPRESSIONS.map((p) => cell(c, p)).join('')}</div>
</section>`;

// ── Comparisons ────────────────────────────────────────────────────────────
// [title, figma crops, our catalog section, note]
const COMPARE = [
  ['دکمه', ['button', 'button2'], 'ours-1', 'رنگ اصلی نارنجی برند است (به‌جای سبز). دکمه‌ی آبیِ پر = <code>accent</code>، دورخط‌دار = <code>secondary</code>، متنی = <code>ghost</code>. ارتفاع و لبه‌ی سه‌بعدی مثل فیگما.'],
  ['نوار بالا و شمارنده', ['context', 'counter'], 'ours-2', 'پنج حالت فایل در یک کامپوننت. پرچم دوره، روز پیاپی، الماس و جان.'],
  ['نوار پیشرفت و حلقه', ['progress', 'ring'], 'ours-3', 'پر شدن از راست (RTL)، نوار براق بالایی مثل فیگما. رنگ پر شدن نارنجی برند.'],
  ['آمار', ['stats'], 'ours-4', ''],
  ['سؤال و کلمه‌ی سؤال', ['question', 'qword'], 'ours-5', 'شخصیت‌های فیگما (دولینگو) با شخصیت‌های فانگلیش جایگزین شده‌اند.'],
  ['ساخت جمله', ['answer', 'wordsel', 'word'], 'ours-6', 'جای خالی کلمه می‌ماند تا چیدمان نپرد.'],
  ['کاشی انتخاب', ['choice', 'hr'], 'ours-8', 'تصویرها فعلاً آیکون‌اند؛ تصویرسازی اختصاصی با شخصیت‌ها پیشنهاد شده.'],
  ['پایین صفحه‌ی سؤال', ['bottomnav'], 'ours-9', 'بررسی غیرفعال/فعال، درست، غلط با توضیح.'],
  ['ضبط صدا', ['record'], 'ours-10', ''],
  ['مسیر یادگیری', ['section', 'level', 'levelicon', 'starttip'], 'ours-11', 'چهار تم واحد: نارنجی، سبز، آبی، بنفش.'],
  ['مأموریت‌ها، چالش و صندوقچه', ['tasks', 'special', 'chests'], 'ours-12', 'صندوقچه‌ها و کارت چالش (صورتی) در این دور به شکل فیگما بازطراحی شدند.'],
  ['روزهای هفته و سطح', ['daytracker', 'daycheck', 'prof'], 'ours-13', ''],
  ['دوستان', ['friends'], 'ours-14', ''],
  ['انتخاب دوره', ['flagsel', 'sellang'], 'ours-15', 'فقط انگلیسی: آمریکایی و بریتانیایی (انتخاب لهجه).'],
  ['منوی پایین', ['menu', 'navbtn'], 'ours-tabbar', 'آیکون‌ها و قاب انتخاب‌شده مثل فیگما.'],
];
const compareRow = ([title, figs, ours, note]) => {
  const f = figs.map((k) => img(`fig-${k}.png`)).filter(Boolean);
  const o = img(`${ours}.png`);
  if (!f.length || !o) return '';
  return `<article class="cmp"><h3>${title}</h3>${note ? `<p class="note">${note}</p>` : ''}
    <div class="cmp-grid"><div><div class="tag">فیگما</div><div class="fig">${f.map((s) => `<img src="${s}" alt="">`).join('')}</div></div>
    <div><div class="tag ours">فانگلیش (React Native)</div><img class="ours-img" src="${o}" alt=""></div></div></article>`;
};
const iconsBefore = img('icons-before.png'), iconsFig = img('fig-icons.png'), iconsNow = img('ours-0.png');

const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>فانگلیش — بازبینی شخصیت‌ها، آیکون‌ها و کامپوننت‌ها</title>
<style>
${[['Regular', 400], ['Bold', 700], ['Black', 900]].map(font).join('\n')}
:root{--ink:#343433;--brand:#FF6D00;--muted:#777;--line:#E5E5E5;--bg:#FAFAF7}
*{box-sizing:border-box}body{margin:0;font-family:Peyda,system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.7;font-feature-settings:"ss02"}
main{max-width:1180px;margin:0 auto;padding:40px 20px 80px}
h1{font-size:34px;font-weight:900;margin:0 0 4px;color:var(--brand)}h2{font-size:26px;font-weight:900;margin:56px 0 8px;padding-top:12px;border-top:2px solid var(--line)}
h3{font-size:20px;font-weight:900;margin:0}h3 small{font-size:14px;font-weight:400;color:var(--muted);margin-inline-start:6px}h4{font-size:15px;margin:18px 0 8px;color:var(--muted)}
.lead{color:var(--muted);margin:0 0 20px}nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}nav a{padding:6px 14px;border-radius:99px;background:#fff;border:2px solid var(--line);color:var(--ink);text-decoration:none;font-weight:700;font-size:14px}
.decisions{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}.card{background:#fff;border:2px solid var(--line);border-radius:16px;padding:16px}.card b{display:block;margin-bottom:4px}
.names{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.name{border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:4px}
.name svg{width:100%;max-width:240px;height:auto;align-self:center}.name h3{font-size:24px}.name p{margin:4px 0 0;font-size:14px}.name .role{display:inline-block;background:#fff;border-radius:99px;padding:0 10px;font-size:12px;font-weight:700}
.sheet{background:#fff;border:2px solid var(--line);border-radius:24px;padding:20px;margin:16px 0}.sheet-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.role{margin:0;color:var(--muted);font-size:14px}.quote{margin:0;font-weight:700;color:var(--brand)}
.row{display:grid;gap:8px}.views{grid-template-columns:repeat(4,1fr)}.exprs{grid-template-columns:repeat(6,1fr)}
.pose{margin:0;border-radius:14px;padding:4px 4px 8px;text-align:center}.pose svg{width:100%;height:auto;display:block}
.pose figcaption{font-weight:700;font-size:14px}.pose figcaption span{display:block;font-weight:400;font-size:11px;color:var(--muted);direction:ltr}
.host{display:grid;grid-template-columns:1fr 1.3fr;gap:16px;align-items:center}.host svg{width:100%;max-width:360px;height:auto}.host ul{margin:0;padding-inline-start:18px}
.icons3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:start}.icons3 img{width:100%;border-radius:12px;border:2px solid var(--line);background:#fff}
.icons3 .figbox img{background:#444}
.cmp{background:#fff;border:2px solid var(--line);border-radius:20px;padding:16px;margin:12px 0}.note{margin:4px 0 10px;color:var(--muted);font-size:14px}
.cmp-grid{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;align-items:start}.fig{background:#444;border-radius:12px;padding:8px;display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}
.fig img{max-width:100%;height:auto;max-height:520px}.ours-img{width:100%;max-width:420px;border-radius:12px;border:2px solid var(--line)}
.tag{display:inline-block;font-size:12px;font-weight:700;background:#444;color:#fff;border-radius:99px;padding:0 10px;margin-bottom:6px}.tag.ours{background:var(--brand)}
code{direction:ltr;unicode-bidi:embed;background:#F1F1EE;border-radius:6px;padding:0 5px;font-size:.9em}
@media (max-width:820px){.exprs{grid-template-columns:repeat(3,1fr)}.views{grid-template-columns:repeat(2,1fr)}.cmp-grid,.host,.icons3{grid-template-columns:1fr}}
</style></head><body><main>
<h1>بازبینی فانگلیش</h1>
<p class="lead">نام و شخصیت کاراکترها، بازطراحی «فان»، برگه‌ی شخصیت (character sheet) هر کاراکتر، آیکون‌های بازطراحی‌شده و مقایسه‌ی کامپوننت‌ها با فایل فیگما.</p>
<nav><a href="#decisions">تصمیم‌ها</a><a href="#names">نام‌ها</a><a href="#host">بازطراحی فان</a>${CAST.map((c) => `<a href="#${c.key}">برگه‌ی ${c.fa}</a>`).join('')}<a href="#icons">آیکون‌ها</a><a href="#components">کامپوننت‌ها</a></nav>

<h2 id="decisions">تصمیم‌های این دور</h2>
<div class="decisions">
  <div class="card"><b>دوره‌ها</b>فقط آموزش انگلیسی، شبیه دولینگو. کاشی‌های «آمریکایی / بریتانیایی» برای انتخاب لهجه می‌مانند؛ دوره‌ی دیگری فعلاً نداریم.</div>
  <div class="card"><b>رنگ واحدها</b>نارنجی، سبز، آبی، بنفش — تأیید شد.</div>
  <div class="card"><b>فقط حالت روشن</b>سؤال قبلی این بود: در مودبورد، صفحه‌های جایزه (پایان درس، باز کردن صندوقچه) پس‌زمینه‌ی تیره دارند. چون کل اپ روشن است، این صفحه‌ها هم روشن می‌مانند و هیجان را با رنگ، شخصیت و کانفتی نشان می‌دهیم.</div>
  <div class="card"><b>«فان» شخصیت اصلی است</b>عروسک F به سبک تخت بقیه‌ی شخصیت‌ها بازطراحی شد (پایین‌تر). نسخه‌ی عکس فقط مرجع می‌ماند.</div>
</div>

<h2 id="names">نام‌ها و شخصیت‌ها</h2>
<p class="lead">نام‌ها از دنیای زبان آمده‌اند: کلمه، صدا و گفتگو — سه چیزی که در هر درس تمرین می‌شود. جایگزین‌های ممکن: «لغت»، «لهجه»، «جمله».</p>
<div class="names">${CAST.map((c) => `<div class="name" style="background:${c.tint}">${draw(chars[c.key], 'happy')}<div><h3>${c.fa} <small>${c.latin}</small></h3><span class="role">${c.role}</span><p>${c.about}</p></div></div>`).join('')}</div>

<h2 id="host">بازطراحی «فان» (عروسک F)</h2>
<div class="host"><div style="background:#FFF0E3;border-radius:24px">${draw(chars.fan, 'neutral')}</div>
<div><ul>
<li><b>نگه داشتیم:</b> سرِ زردِ کشیده (بالای F)، بدنِ نارنجی به شکل F، چشم‌های گرد درشت و لبخند کوچک.</li>
<li><b>به سبک تخت درآمد:</b> بدون بافت پشمی و سایه؛ دست و پای خطی جوهری، پاهای رنگی (سبز)، رنگ‌های ساده.</li>
<li><b>نشانه‌ی میزبان:</b> «فان» تنها شخصیتی است که چشم سفید دارد؛ بقیه چشم نقطه‌ای دارند. این او را از بقیه جدا می‌کند.</li>
<li><b>پالت:</b> نارنجی برند <code>#FF6D00</code> فقط برای «فان» به پالت شخصیت‌ها اضافه شد.</li>
</ul></div></div>

<h2>برگه‌ی شخصیت‌ها</h2>
<p class="lead">مثل نمونه‌های فایل فیگما: چرخش چهارطرفه و شش حالت. همه از یک مجموعه قطعه ساخته می‌شوند تا شکل‌ها یکسان بمانند. فایل SVG هر حالت در <code>assets/characters/poses/</code> است.</p>
${CAST.map(sheet).join('')}

${iconsFig ? `<h2 id="icons">آیکون‌ها</h2>
<p class="lead">آیکون‌ها از نو و به زبان شکلیِ فیگما کشیده شدند: آتشِ گرد با قطره‌ی زرد، الماسِ شش‌ضلعی با حاشیه‌ی سفید، قلب با نقطه‌ی براق، خانه با سقف قرمز، صندوقچه‌ی قاب‌دار، دمبل مورب، تایمر و هدف با فلش.</p>
<div class="icons3"><div><div class="tag">قبل</div>${iconsBefore ? `<img src="${iconsBefore}" alt="">` : ''}</div>
<div class="figbox"><div class="tag">فیگما</div><img src="${iconsFig}" alt=""></div>
<div><div class="tag ours">الان</div><img src="${iconsNow}" alt=""></div></div>` : ''}

${iconsFig ? `<h2 id="components">کامپوننت‌ها کنار فیگما</h2>
<p class="lead">تفاوت‌های عمدی: رنگ اصلی نارنجی برند به‌جای سبز/آبی، فونت پیدا، راست‌به‌چپ، اعداد فارسی، و شخصیت‌های فانگلیش به‌جای شخصیت‌های دولینگو. اگر جایی شکل یا اندازه فرق دارد، بگویید تا درست کنم.</p>
${COMPARE.map(compareRow).join('')}` : ''}
</main></body></html>`;

mkdirSync(join(root, 'design-system', 'review'), { recursive: true });
writeFileSync(join(root, 'design-system', 'review', 'review.html'), html);
console.log(`Built design-system/review/review.html (${Math.round(html.length / 1024)} KB), ${CAST.length * (VIEWS.length + EXPRESSIONS.length)} poses → assets/characters/poses/`);
