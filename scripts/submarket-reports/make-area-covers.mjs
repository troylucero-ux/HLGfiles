// Renders the article cover (1200x900) and share image (1200x630) for the six newer submarket reports from <slug>.json.
// Headlines and tiles are worded from the data, so they cannot say something the numbers do not. Usage: node make-area-covers.mjs [slug ...]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = 'C:/Users/Troy Lucero/OneDrive/Claude Code/highlightreg/';
const sharp = createRequire(root + 'package.json')('sharp');
const logo = pathToFileURL(root + 'public/images/brand/hlg-logo-light.png').href;
const NAVY = '#1b4478', GOLD = '#c8a24a', MUTED = '#5b6b7d';
const W = 1200, H = 900;
const usd = (x) => '$' + Math.round(x).toLocaleString('en-US');
const mm = (x) => '$' + (x / 1e6).toFixed(1) + 'M';
const pc = (a, b) => Math.round((b / a - 1) * 100);
const AREAS = {
	'west-la': { rent: 'Rent-controlled', foot: 'West LA, City of Los Angeles' },
	'south-la': { rent: 'Rent-controlled', foot: 'South LA, City of Los Angeles' },
	'north-hollywood': { rent: 'Rent-controlled', foot: 'North Hollywood, City of Los Angeles' },
	'van-nuys': { rent: 'Rent-controlled', foot: 'Van Nuys, City of Los Angeles' },
	'santa-monica': { rent: 'Rent-controlled', foot: 'Santa Monica (its own rent control law)', volumeTile: true },
	pasadena: { rent: 'Rent-stabilized', foot: 'Pasadena (its own rent stabilization law)' },
	'east-hollywood': { rent: 'Rent-controlled', foot: 'East Hollywood, City of Los Angeles' },
	'silver-lake': { rent: 'Rent-controlled', foot: 'Silver Lake, City of Los Angeles' },
	'mid-wilshire': { rent: 'Rent-controlled', foot: 'Mid-Wilshire, City of Los Angeles' },
	'sherman-oaks': { rent: 'Rent-controlled', foot: 'Sherman Oaks, City of Los Angeles' },
	'macarthur-park-pico-union': { eyebrow: 'MACARTHUR PARK + PICO-UNION', rent: 'Rent-controlled', foot: 'MacArthur Park and Pico-Union, City of Los Angeles' },
	'long-beach': { rent: 'Pre-1978', foot: 'Long Beach (no local rent cap)' },
};
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(AREAS);

const tile = (x, head, hb, hc, bg, val, valc, sub, subc) => `<div style="position:absolute;left:${x}px;top:470px;width:340px;height:290px;border:3px solid ${NAVY};border-radius:20px;overflow:hidden;background:${bg}"><div style="height:62px;background:${hb};color:${hc};font-weight:800;font-size:19px;letter-spacing:1px;display:flex;align-items:center;justify-content:center">${head}</div><div style="font-family:'Arial Black',Arial,sans-serif;font-size:64px;color:${valc};text-align:center;margin-top:44px;white-space:nowrap">${val}</div><div style="font-size:23px;color:${subc};text-align:center;margin-top:14px">${sub}</div></div>`;
const move = (a, b, pre = '') => (pc(a, b) === 0 ? 'About flat' : `${pc(a, b) > 0 ? 'Up' : 'Down'} ${Math.abs(pc(a, b))}%`) + (pre ? ` ${pre}` : '');

const pages = [];
for (const slug of slugs) {
	const K = JSON.parse(fs.readFileSync(path.join(here, slug + '.json'), 'utf8'));
	const C = AREAS[slug];
	const a = K.ytd25.all, b = K.ytd26.all, ra = K.ytd25.rso, rb = K.ytd26.rso;
	const salesPc = pc(a.sales, b.sales);
	const line1 = salesPc > 100 ? `${K.area} sales more than doubled.` : salesPc === 100 ? `${K.area} sales doubled.` : salesPc >= 1 ? `${K.area} sales rose ${salesPc}%.` : salesPc <= -1 ? `${K.area} sales fell ${-salesPc}%.` : `${K.area} sales held steady.`;
	const rp = pc(ra.ppu, rb.ppu);
	const line2 = C.volumeTile ? `Dollar volume ${pc(a.volume, b.volume) >= 0 ? 'rose' : 'fell'} ${Math.abs(pc(a.volume, b.volume))}%.` : rp >= 1 ? `${C.rent} prices rose ${rp}%.` : rp <= -1 ? `${C.rent} prices fell ${-rp}%.` : `${C.rent} prices held steady.`;
	const longest = Math.max(line1.length, line2.length);
	const fs1 = Math.min(59, Math.floor((59 * 31) / longest));
	const capSub = Math.abs(b.cap - a.cap) < 0.0005 ? `Flat vs. ${(a.cap * 100).toFixed(2)}%` : `${b.cap > a.cap ? 'Up' : 'Down'} from ${(a.cap * 100).toFixed(2)}%`;
	const tile2 = C.volumeTile
		? tile(430, 'DOLLAR VOLUME', GOLD, '#fff', '#fff', mm(b.volume), NAVY, `${move(a.volume, b.volume, 'from ' + mm(a.volume))}`, '#4a5560')
		: tile(430, `${C.rent.toUpperCase()} $/UNIT`, GOLD, '#fff', '#fff', usd(rb.ppu), NAVY, `Median, ${move(ra.ppu, rb.ppu, 'from ' + usd(ra.ppu)).toLowerCase().replace(/^about flat from/, 'about flat vs.')}`, '#4a5560');
	const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;background:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden}</style></head><body>
<div style="position:absolute;left:0;top:0;width:100%;height:12px;background:${NAVY}"></div><div style="position:absolute;left:0;top:12px;width:100%;height:7px;background:${GOLD}"></div>
<div style="position:absolute;left:60px;top:52px;font-weight:800;font-size:24px;letter-spacing:1.2px;color:${NAVY}">${C.eyebrow || K.area.toUpperCase() + ' MARKET REPORT'}, 2026 VS 2025</div><div style="position:absolute;left:60px;top:88px;width:80px;height:5px;background:${GOLD}"></div>
<div style="position:absolute;right:60px;top:44px;background:${GOLD};color:#fff;font-weight:800;font-size:17px;letter-spacing:2px;padding:8px 16px;border-radius:30px">THROUGH NOV. 30</div>
<div style="position:absolute;left:60px;top:125px;width:1080px;font-family:'Arial Black',Arial,sans-serif;font-size:${fs1}px;line-height:1.2;white-space:nowrap;color:${NAVY}">${line1}<br>${line2}</div>
<div style="position:absolute;left:60px;top:425px;font-size:24px;color:${MUTED}">Apartment buildings of 5\u201399 units, January 1 to November 30</div>
${tile(60, 'SALES', '#dbe2ee', NAVY, '#fff', b.sales, NAVY, `${move(a.sales, b.sales, 'from ' + a.sales)}`, '#4a5560')}
${tile2}
${tile(800, 'MEDIAN CAP RATE', NAVY, '#fff', NAVY, (b.cap * 100).toFixed(2) + '%', '#fff', capSub, '#fff')}
<div style="position:absolute;left:0;top:810px;width:${W}px;height:90px;background:#f0f2f8"></div>
<div style="position:absolute;left:60px;top:824px;font-size:18px;line-height:1.45;color:${MUTED}">Source: CoStar; analysis by Highlight Multifamily Group. Provisional through Nov. 30, 2026.<br>${C.foot}.</div>
<img src="${logo}" style="position:absolute;right:50px;top:818px;height:76px"></body></html>`;
	pages.push({ slug, html, line1, line2 });
}

const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const port = 9344;
const proc = spawn(edge, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(here, 'edge-areacov-profile')}`, '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 60 && !target; i++) { await sleep(500); try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {} }
if (!target) throw new Error('Edge did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) wait.get(m.id)(m); };
const send = (method, params = {}) => new Promise((res, rej) => { const n = ++id; wait.set(n, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result))); setTimeout(() => rej(new Error(method + ' timed out')), 30000).unref(); ws.send(JSON.stringify({ id: n, method, params })); });
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
const review = 'C:/Users/Troy Lucero/Downloads/highlight-submarket-reports/';
for (const p of pages) {
	const tmp = path.join(here, p.slug + '-cover.html');
	fs.writeFileSync(tmp, p.html);
	await send('Page.navigate', { url: pathToFileURL(tmp).href });
	await sleep(1200);
	await send('Runtime.evaluate', { expression: 'Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))', awaitPromise: true });
	const img = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
	const buf = Buffer.from(img.data, 'base64');
	fs.mkdirSync(review + p.slug + '-draft', { recursive: true });
	fs.writeFileSync(review + p.slug + '-draft/site-cover.png', buf);
	const name = `${p.slug}-apartment-market-report`;
	await sharp(buf).webp({ quality: 90 }).toFile(root + `public/images/insights/${name}.webp`);
	const og = await sharp(buf).resize({ height: 630, fit: 'inside' }).toBuffer({ resolveWithObject: true });
	const left = Math.round((1200 - og.info.width) / 2);
	const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14467a"/><stop offset="1" stop-color="#0c2e50"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="${left - 6}" y="0" width="6" height="630" fill="#b6944a"/><rect x="${left + og.info.width}" y="0" width="6" height="630" fill="#b6944a"/></svg>`;
	await sharp(Buffer.from(bg)).composite([{ input: og.data, left, top: 0 }]).webp({ quality: 86 }).toFile(root + `public/images/social/insights/${name}-og.webp`);
	fs.unlinkSync(tmp);
	console.log(p.slug, '|', p.line1, '|', p.line2);
}
ws.close(); proc.kill();
process.exit(0);
