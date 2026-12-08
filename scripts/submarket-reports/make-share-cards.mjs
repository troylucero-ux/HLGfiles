// Share card (1200x630) for the 14 submarket reports, used for og:image and twitter:image (see src/lib/socialImage.ts).
// Every number is read from src/data/submarketReport<Area>.ts, so rerun this after each data refresh. Usage: node scripts/submarket-reports/make-share-cards.mjs [area-slug ...]
// Writes public/images/social/insights/<area>-apartment-market-report-card.webp. Needs Microsoft Edge (headless).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = 'C:/Users/Troy Lucero/OneDrive/Claude Code/highlightreg/';
const sharp = createRequire(REPO + 'package.json')('sharp');
const logo = pathToFileURL(REPO + 'public/images/brand/hlg-logo-dark.svg').href;
const AREAS = {
 hollywood:['Hollywood','Hollywood','la'], koreatown:['Koreatown','Koreatown','la'], 'west-la':['West LA','WestLa','la'], 'south-la':['South LA','SouthLa','la'],
 'east-hollywood':['East Hollywood','EastHollywood','la'], 'silver-lake':['Silver Lake','SilverLake','la'], 'mid-wilshire':['Mid-Wilshire','MidWilshire','la'],
 'macarthur-park-pico-union':['MacArthur Park<br>+ Pico-Union','MacArthurParkPicoUnion','la'], 'north-hollywood':['North Hollywood','NorthHollywood','la'],
 'van-nuys':['Van Nuys','VanNuys','la'], 'sherman-oaks':['Sherman Oaks','ShermanOaks','la'], 'santa-monica':['Santa Monica','SantaMonica','sm'],
 pasadena:['Pasadena','Pasadena','pas'], 'long-beach':['Long Beach','LongBeach','lb'] };
const RENT = { la:'Rent-controlled', sm:'Rent-controlled', pas:'Rent-stabilized', lb:'Pre-1978' };
const usd = (x) => '$' + Math.round(x).toLocaleString('en-US');
const pc = (a, b) => Math.round((b / a - 1) * 100);
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(AREAS);
const NAVY = '#17457a', DEEP = '#0e2f55', GOLD = '#c49e48', INK = '#14253a', MUT = '#5b6b7d';
const row = (label, a, b, fmt, chip) => {
 const max = Math.max(a, b), w = (v) => Math.round((v / max) * 230);
 return `<div class="row"><div class="l"><div class="lab">${label}</div>
 <div class="bar"><span class="yr">2025</span><i style="width:${w(a)}px;background:${GOLD}"></i><b>${fmt(a)}</b></div>
 <div class="bar"><span class="yr">2026</span><i style="width:${w(b)}px;background:${NAVY}"></i><b>${fmt(b)}</b></div></div>
 <div class="r"><div class="val">${fmt(b)}</div><div class="chip">${chip}</div></div></div>`; };
const pages = [];
for (const slug of slugs) {
 const [name, file, kind] = AREAS[slug];
 const s = fs.readFileSync(`${REPO}src/data/submarketReport${file}.ts`, 'utf8');
 const o = eval('(' + s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1) + ')');
 const A = o.last, B = o.now, sp = pc(A.all.sales, B.all.sales), rp = pc(A.rso.ppu, B.rso.ppu);
 const sLine = sp >= 100 ? (sp === 100 ? 'Sales doubled.' : 'Sales more than doubled.') : sp >= 1 ? `Sales rose ${sp}%.` : sp <= -1 ? `Sales fell ${-sp}%.` : 'Sales held steady.';
 const rw = kind === 'lb' ? 'Pre-1978 prices' : `${RENT[kind]} prices`;
 const pLine = rp >= 1 ? `${rw} rose ${rp}%.` : rp <= -1 ? `${rw} fell ${-rp}%.` : `${rw} held steady.`;
 const mv = (a, b, f) => { const p = pc(a, b); return p === 0 ? `Flat vs. ${f(a)}` : `${p > 0 ? '▲' : '▼'} ${Math.abs(p)}% from ${f(a)}`; };
 const cf = (c) => (c * 100).toFixed(2) + '%';
 const capChip = Math.abs(B.all.cap - A.all.cap) < 0.0005 ? 'Flat' : `${B.all.cap > A.all.cap ? '▲' : '▼'} ${Math.abs((B.all.cap - A.all.cap) * 100).toFixed(2)} pts vs. 2025`;
 const long = name.includes("<br>");
 const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}html,body{width:1200px;height:630px;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;background:#fff}
.left{position:absolute;inset:0 auto 0 0;width:500px;background:linear-gradient(160deg,${NAVY},${DEEP});color:#fff;padding:52px 48px}
.left:after{content:'';position:absolute;right:0;top:0;width:8px;height:100%;background:${GOLD}}
.eb{font-size:19px;font-weight:700;letter-spacing:2px;color:${GOLD}}
.nm{font-family:Bahnschrift,'Segoe UI',sans-serif;font-weight:700;font-size:${long ? 60 : 84}px;line-height:1;margin-top:18px;letter-spacing:-.5px}
.per{font-size:22px;color:#c9d6e8;margin-top:14px}
.hl{font-size:27px;font-weight:600;line-height:1.3;margin-top:${long ? 24 : 34}px;max-width:420px}
.logo{position:absolute;right:56px;bottom:30px;height:80px}
.prov{position:absolute;left:48px;bottom:40px;font-size:15px;color:#c9d6e8;line-height:1.35}
.right{position:absolute;left:500px;top:0;width:700px;height:630px;padding:40px 52px 0 60px}
.row{display:flex;justify-content:space-between;align-items:center;height:168px;border-bottom:1px solid #e3e8ef}
.row:last-of-type{border-bottom:0}
.lab{font-size:21px;font-weight:700;color:${NAVY};margin-bottom:12px}
.bar{display:flex;align-items:center;gap:10px;height:30px}.yr{width:44px;font-size:15px;color:${MUT}}
.bar i{display:block;height:16px;border-radius:3px}.bar b{font-size:15px;font-weight:600;color:${INK}}
.r{text-align:right;width:230px;flex:none}.val{font-family:Bahnschrift,'Segoe UI',sans-serif;font-weight:700;font-size:50px;color:${INK};line-height:1}
.chip{display:inline-block;margin-top:10px;font-size:16px;font-weight:600;color:${NAVY};background:#e8eef6;border-radius:20px;padding:5px 12px;white-space:nowrap}
.src{position:absolute;right:52px;bottom:18px;font-size:13px;color:${MUT}}
</style></head><body>
<div class="left"><div class="eb">APARTMENT MARKET REPORT</div><div class="nm">${name}</div><div class="per">2026 vs. 2025, January 1 to November 30</div>
<div class="hl">${sLine}<br>${pLine}</div><img class="logo" src="${logo}"><div class="prov">Buildings of 5 to 99 units<br>Provisional through Nov. 30, 2026</div></div>
<div class="right">
${row('Sales', A.all.sales, B.all.sales, (v) => String(v), mv(A.all.sales, B.all.sales, String))}
${row(`${RENT[kind]} median per unit`, A.rso.ppu, B.rso.ppu, usd, mv(A.rso.ppu, B.rso.ppu, usd))}
${row('Median cap rate', A.all.cap, B.all.cap, cf, capChip)}
<div class="src">Source: CoStar; analysis by Highlight Multifamily Group</div></div></body></html>`;
 pages.push({ slug, html });
}
const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const port = 9351;
const proc = spawn(edge, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(here, 'edge-areacov-profile')}`, '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 60 && !target; i++) { await sleep(500); try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) wait.get(m.id)(m); };
const send = (method, params = {}) => new Promise((res, rej) => { const n = ++id; wait.set(n, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result))); ws.send(JSON.stringify({ id: n, method, params })); });
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
for (const p of pages) {
 const tmp = path.join(here, p.slug + '.html'); fs.writeFileSync(tmp, p.html);
 await send('Page.navigate', { url: pathToFileURL(tmp).href }); await sleep(1000);
 await send('Runtime.evaluate', { expression: 'Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))', awaitPromise: true });
 const img = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
 await sharp(Buffer.from(img.data, 'base64')).webp({ quality: 90 }).toFile(REPO + `public/images/social/insights/${p.slug}-apartment-market-report-card.webp`); fs.unlinkSync(tmp); console.log('rendered', p.slug);
}
ws.close(); proc.kill(); process.exit(0);
