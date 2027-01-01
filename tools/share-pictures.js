// Makes the picture that WhatsApp, Facebook and others show when a page is shared:
// assets/share/NAME.jpg, 1200 x 630, one for each page of the website.
// Build the website first. Then:  npm install playwright && node tools/share-pictures.js _site
// To make only some of them:      node tools/share-pictures.js _site /zikr/ /hi/murshid/
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const site = path.resolve(process.argv[2] || '_site'), only = process.argv.slice(3);
const out = path.join(__dirname, '..', 'assets', 'share'), port = 8147, base = 'http://localhost:' + port;

// What stands on the right of the picture. The first line that fits the address wins; /ur/ and /hi/ are taken off first.
// Any other page shows the Urdu or Arabic word from its own heading, or the Dargah if it has none.
const art = [
  [/^\/$/, { arch: 'dargah-golden-arch', at: '50% 100%' }],
  [/^\/shariat-tariqat-marifat-haqiqat\/$/, { word: 'شریعت\u00a0طریقت معرفت\u00a0حقیقت' }],
  [/^\/syed-adil-ali-chishti\/$/, { arch: 'syed-adil-ali-chishti', whole: true }],
  [/^\/masters\/shah-zarif-ahmad-quddusi\/$/, { portrait: 'shah-zarif-ahmad-quddusi' }],
  [/^\/shijra-e-nasab\/haji-syed-iqbal-ali-chishty\/$/, { portrait: 'haji-syed-iqbal-ali-chishty' }],
  [/^\/shijra-e-nasab\/syed-shaukat-ali-chishty\/$/, { portrait: 'syed-shaukat-ali-chishty' }],
  [/^\/(khwaja-gharib-nawaz\/dargah-and-urs|calendar)\/$/, { arch: 'dargah-night', at: '50% 72%' }],
  [/^\/khwaja-gharib-nawaz\//, { arch: 'dargah-arch' }],
  [/^\/welcome\/$/, { arch: 'langar', at: '88% 50%' }],
  [/^\/library\/sama-/, { arch: 'qawwali', at: '66% 50%' }],
  [/^\/(begin|daily|lamp)\/$/, { lamp: true }],
  [/^\/heart\/$/, { word: 'دل' }],
  [/^\/stories\/$/, { word: 'واقعات' }],
  [/^\/sayings\/$/, { word: 'اقوال' }],
  [/^\/words\/$/, { word: 'الفاظ' }],
  [/^\/shijra-e-tariqat\/$/, { word: 'شجرۂ طریقت' }],
  [/^\/shijra-e-nasab\/$/, { word: 'شجرۂ نسب' }],
];
const skip = /^\/(404|about|contact|khwaja)\.html$|^\/search\//;

const css = `
html{scroll-behavior:auto}body{margin:0;background:#06241c}
#c{width:1200px;height:630px;position:relative;overflow:hidden;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:52px;padding:50px 62px 0;color:var(--ivory);
 background:radial-gradient(560px 480px at 80% 60%,#1b5f4a 0,#0b332900 74%),var(--jali),var(--night)}
#c[dir=rtl]{background-image:radial-gradient(560px 480px at 20% 60%,#1b5f4a 0,#0b332900 74%),var(--jali)}
#c .l{display:flex;flex-direction:column;justify-content:space-between;padding-bottom:46px;min-width:0}
#c .n{display:flex;align-items:center;gap:18px;margin:0;font:500 33px/1 Garamond,serif;letter-spacing:0}
#c .n img{width:66px;height:66px}
#c h1{color:var(--ivory);font:500 100px/1.02 Garamond,serif;letter-spacing:-.018em;text-wrap:balance;margin:0;max-width:none}
#c[lang=hi] h1{font-family:Tiro,serif;line-height:1.24;letter-spacing:0}
#c[lang=ur] h1{font-family:Nastaliq,serif;line-height:1.95;letter-spacing:0}
#c .e{margin:0 0 12px;color:#dcbd78;font:italic 500 40px/1.2 Garamond,serif;letter-spacing:0}
#c[lang=hi] .e{font:400 32px/1.5 Tiro,serif;margin-bottom:6px}
#c[lang=ur] .e{font:400 30px/2 Nastaliq,serif;margin:0}
#c .f{margin:0;border-top:2px solid #c8a55a80;padding-top:20px;display:flex;justify-content:space-between;color:#dcbd78;font:500 29px/1 Garamond,serif;letter-spacing:0}
#c .r{align-self:end;position:relative;height:580px;display:flex;align-items:flex-end}
#c .r>.arch{width:400px;height:578px;max-width:none;margin:0;display:flex;align-items:flex-end;background:#070505;-webkit-mask:var(--niche) center/100% 100% no-repeat;mask:var(--niche) center/100% 100% no-repeat}
#c .r>.arch img{width:400px;height:578px;object-fit:cover;-webkit-mask:none;mask:none}
#c .r>.arch img.whole{height:520px}
#c .r>.po{width:400px;height:520px;object-fit:cover;object-position:50% 0;display:block;align-self:center;margin-bottom:28px;border:2px solid #c8a55a80}
#c .r svg{width:400px;height:auto;display:block;position:absolute;inset:auto 0 -2px}
#c canvas{position:absolute;inset:auto 0 0;width:400px;height:578px}
#c .la-glow,#c .la-flame{animation:none}`;
const maskVar = o => `#c{--niche:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 578" preserveAspectRatio="none"><path d="${o}"/></svg>`)}")}`;
const outline = 'M2 577V238c0-49 16-70 37-86 4-40 32-63 65-65 16-38 47-56 96-85 49 29 80 47 96 84 33 3 61 26 65 66 21 16 37 37 37 86v339z';
const niche = `<svg viewBox="0 0 400 578" aria-hidden="true"><path d="${outline}" fill="#06241c" fill-opacity=".55" stroke="#c8a55a" stroke-width="2.5"/><path d="M20 577V242c0-42 14-60 33-74 3-38 28-58 60-60 14-35 42-52 87-80 45 28 73 45 87 80 32 2 57 22 60 60 19 14 33 32 33 74v335" fill="none" stroke="#c8a55a" stroke-opacity=".45" stroke-width="1.5"/></svg>`;

const type = { '.html': 'text/html;charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(site, p), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': type[path.extname(p)] || 'application/octet-stream' }); r.end(b); });
});
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const name = u => u.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';

(async () => {
  await new Promise(z => server.listen(port, z));
  fs.mkdirSync(out, { recursive: true });
  const all = walk(site).map(f => '/' + path.relative(site, f).split(path.sep).join('/').replace(/index\.html$/, '')).filter(u => !skip.test(u) && (!only.length || only.includes(u)));
  const browser = await chromium.launch(); let made = 0;
  await Promise.all([0, 1, 2, 3].map(async () => {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 } });
    const read = await ctx.newPage(), card = await ctx.newPage();
    await read.route(/\.(webp|png|woff2|js)$/, r => r.abort());
    await card.goto(base + '/privacy/'); await card.addStyleTag({ content: css + maskVar(outline) });
    const term = async u => { const a = await read.goto(base + u); return a.ok() ? read.evaluate(() => { const t = document.querySelector('.phead .term'); return t ? { word: t.textContent.trim(), font: getComputedStyle(t).fontFamily } : null; }) : null; };
    let u;
    while ((u = all.pop())) {
      const plain = u.replace(/^\/(ur|hi)\//, '/'); let a = (art.find(x => x[0].test(plain)) || [])[1];
      if (!a) a = await term(plain) || { arch: 'dargah-arch' };
      await read.goto(base + u);
      const p = await read.evaluate(() => ({ h: document.querySelector('main h1').textContent.replace(/\s+/g, ' ').trim(), up: (c => c.length > 2 ? c[c.length - 2].textContent.trim() : '')([...document.querySelectorAll('.crumbs li')]), lang: document.documentElement.lang, dir: document.documentElement.dir || 'ltr' }));
      await card.evaluate(async ({ p, a, niche, lamp }) => {
        const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        // a name such as Sultan-ul-Hind stays on one line, a longer one breaks only before its last part
        const one = t => `<span style="white-space:nowrap">${t}</span>`;
        const names = s => esc(s).replace(/[^\s-]+(?:-[^\s-]+)+/g, w => { const i = w.lastIndexOf('-') + 1; return w.length < 16 ? one(w) : one(w.slice(0, i)) + '<wbr>' + one(w.slice(i)); });
        const r = a.arch ? `<div class="arch"><img${a.whole ? ' class="whole"' : ''} src="/assets/img/${a.arch}.webp" style="object-position:${a.at || '50% 50%'}" alt=""></div>`
          : a.portrait ? `<img class="po" src="/assets/img/${a.portrait}.webp" alt="">`
          : a.lamp ? lamp : niche + '<canvas width="400" height="578"></canvas>';
        document.body.innerHTML = `<div id="c" lang="${p.lang}" dir="${p.dir}"><div class="l"><p class="n" dir="ltr"><img src="/assets/img/logo-180.png" alt="">Chishty Sufi Markaz</p><div>${p.up ? `<p class="e">${esc(p.up)}</p>` : ''}<h1>${names(p.h)}</h1></div><p class="f" dir="ltr"><span>Ajmer Sharif</span><span>chishtysufimarkaz.com</span></p></div><div class="r">${r}</div></div>`;
        document.documentElement.lang = p.lang; document.documentElement.dir = p.dir;
        await Promise.all([...document.images].map(i => i.decode())); await document.fonts.ready;
        const fit = (e, size, least, box) => { for (; size > least; size -= 3) { e.style.fontSize = size + 'px'; if (e.scrollWidth <= box.w + 1 && e.offsetHeight <= box.h) return; } };
        const ur = p.lang === 'ur', hi = p.lang === 'hi';
        fit(document.querySelector('#c h1'), ur ? 84 : hi ? 100 : 112, 40, { w: document.querySelector('#c .l').clientWidth, h: (ur ? 372 : 340) - (p.up ? 56 : 0) });
        if (a.word) { // the word is set by its ink, because Nastaliq letters reach far above and below their line
          const font = a.font || 'Nastaliq', x = document.querySelector('#c canvas').getContext('2d');
          await document.fonts.load('100px ' + font, a.word); x.fillStyle = '#e4c682';
          const size = s => { x.font = s + 'px ' + font; };
          const ink = t => { const m = x.measureText(t); return { l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent }; };
          const breaks = (w, n) => n === 1 ? [[w.join(' ')]] : w.slice(1).flatMap((_, i) => breaks(w.slice(i + 1), n - 1).map(rest => [w.slice(0, i + 1).join(' '), ...rest]));
          // words that belong together stay on one line: Farid ud-Din, Rasul Allah, Abu Ishaq, Ganj Shakar
          const bare = a.word.replace(/[\u064B-\u064F\u0651\u0652\u0670]|\u0650(?!\s|$)/g, '');
          const words = bare.replace(/\s+(?=ال|ﷺ|شکر|نواز|کاکی|دراز|دہلی|پتی|بن\s|ابن\s)/g, '\u00a0').replace(/(^|[\s\u00a0])(بن|ابن|ابو|ابی|عبد|ذکر|قطب|پانی)\s+/g, '$1$2\u00a0').split(/[ \n]+/); let best; size(100);
          for (let n = 1; n <= Math.min(4, words.length); n++) for (const lines of breaks(words, n)) {
            const m = lines.map(ink), h = m.reduce((t, k) => t + k.a + k.d, 0) + (n - 1) * 14, s = Math.min(296 / Math.max(...m.map(k => k.w)), 326 / h, 1.9);
            if (!best || s > best.s * 1.05) best = { s, lines };
          }
          size(100 * best.s); const m = best.lines.map(ink), gap = 14 * best.s, h = m.reduce((t, k) => t + k.a + k.d, 0) + (m.length - 1) * gap;
          let y = 366 - h / 2; best.lines.forEach((t, i) => { x.fillText(t, 200 - m[i].w / 2 + m[i].l, y + m[i].a); y += m[i].a + m[i].d + gap; });
        }
        await document.fonts.ready;
      }, { p, a, niche, lamp: a.lamp ? await lampArt(read) : '' });
      await card.screenshot({ path: path.join(out, name(u) + '.jpg'), type: 'jpeg', quality: 75 }); made++;
    }
    await ctx.close();
  }));
  await browser.close(); server.close(); console.log(made + ' share pictures');
})();
let lampSvg; async function lampArt(p) { if (!lampSvg) { await p.goto(base + '/lamp/'); lampSvg = await p.evaluate(() => document.querySelector('.lampart').outerHTML); } return lampSvg; }
