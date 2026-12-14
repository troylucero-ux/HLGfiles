// Renders the cover (1200x900) of the one "submarket update" card in the article lists. The month and the neighborhood names are
// read from src/data/submarketReportAreas.ts. Run after each monthly refresh: node scripts/submarket-reports/make-update-cover.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const sharp = createRequire(path.join(root, 'package.json'))('sharp');
const src = fs.readFileSync(path.join(root, 'src/data/submarketReportAreas.ts'), 'utf8');
const through = src.match(/REPORT_THROUGH_SHORT = '([^']+)'/)[1].toUpperCase();
const block = src.slice(src.indexOf('export const REPORT_AREAS'));
const areas = [...block.matchAll(/\bname: '([^']+)'/g)].map((m) => m[1]);
if (areas.length < 14) throw new Error('Only found ' + areas.length + ' neighborhood names');
const logo = pathToFileURL(path.join(root, 'public/images/brand/hlg-logo-light.png')).href;
const NAVY = '#1b4478', GOLD = '#c8a24a', MUTED = '#5b6b7d';

const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1200px;height:900px;background:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden}</style></head><body>
<div style="position:absolute;left:0;top:0;width:100%;height:12px;background:${NAVY}"></div><div style="position:absolute;left:0;top:12px;width:100%;height:7px;background:${GOLD}"></div>
<div style="position:absolute;left:60px;top:52px;font-weight:800;font-size:24px;letter-spacing:1.2px;color:${NAVY}">LA SUBMARKET UPDATE, 2026 VS 2025</div><div style="position:absolute;left:60px;top:88px;width:80px;height:5px;background:${GOLD}"></div>
<div style="position:absolute;right:60px;top:44px;background:${GOLD};color:#fff;font-weight:800;font-size:17px;letter-spacing:2px;padding:8px 16px;border-radius:30px">THROUGH ${through}</div>
<div style="position:absolute;left:60px;top:125px;width:1080px;font-family:'Arial Black',Arial,sans-serif;font-size:64px;line-height:1.18;color:${NAVY}">New apartment sales data.<br>Find your neighborhood.</div>
<div style="position:absolute;left:60px;top:322px;font-size:26px;color:${MUTED}">Sales, price per unit and cap rates for buildings of 5\u201399 units</div>
<div style="position:absolute;left:60px;top:392px;width:1080px;display:flex;flex-wrap:wrap;gap:16px">${areas.map((n) => `<span style="border:3px solid ${NAVY};border-radius:40px;padding:14px 26px;font-size:27px;font-weight:700;color:${NAVY};white-space:nowrap">${n}</span>`).join('')}</div>
<div style="position:absolute;left:0;top:810px;width:1200px;height:90px;background:#f0f2f8"></div>
<div style="position:absolute;left:60px;top:842px;font-size:20px;color:${MUTED}">Source: CoStar; analysis by Highlight Multifamily Group.</div>
<img src="${logo}" style="position:absolute;right:50px;top:818px;height:76px"></body></html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'update-cover-'));
const page = path.join(tmp, 'cover.html');
const png = path.join(tmp, 'cover.png');
fs.writeFileSync(page, html);
const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
execFileSync(edge, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run', `--user-data-dir=${path.join(tmp, 'profile')}`, '--window-size=1200,900', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(page).href], { stdio: 'ignore' });
await sharp(png).resize(1200, 900, { fit: 'cover', position: 'top' }).webp({ quality: 90 }).toFile(path.join(root, 'public/images/insights/la-submarket-update.webp'));
console.log('la-submarket-update.webp | through', through, '|', areas.length, 'neighborhoods');
