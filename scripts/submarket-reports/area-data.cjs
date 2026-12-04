// Submarket report data for one area (node area-data.cjs <slug> [master.xlsx]): 5-99 unit priced sales, 2026 vs 2025 for Jan 1 to Nov 30 and Q3, split at the area's own rent-control line. Read only; writes <slug>.json.
const fs = require('fs');
const slug = process.argv[2];
const zipOf = (r) => String(r['Property ZIP Code'] ?? r['Property Zip Code'] ?? '').slice(0, 5);
const XLSX = require(require.resolve('xlsx', { paths: ['C:/Users/Troy Lucero/OneDrive/Claude Code/highlightreg'] }));
const read = (f) => { const wb = XLSX.readFile(f, { cellDates: true }); return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: null }); };
// The master workbook already holds every CoStar export, newest on top, so it is the only input.
const rows = read(process.argv[3] || 'C:/Users/Troy Lucero/OneDrive/Claude Code/sales-data/LA County Multifamily Sales Master 2024-2026 YTD.xlsx');
const day = (d) => new Date(new Date(d).getTime() + 12 * 3600e3).toISOString().slice(0, 10);
const key = (r) => [String(r['Property Address']).toLowerCase().replace(/\(part of[^)]*\)/g, '').replace(/[^a-z0-9]/g, ''), r['Sale Price'], day(r['Sale Date'])].join('|');
const CITY_OF_LA = new Set(['Los Angeles', 'North Hollywood', 'Van Nuys', 'Sherman Oaks', 'Venice', 'Studio City', 'Valley Village', 'Canoga Park', 'Reseda', 'Harbor City', 'Northridge', 'San Pedro', 'Wilmington', 'Panorama City', 'Playa del Rey', 'Sun Valley', 'Tujunga', 'Tarzana', 'Lake Balboa', 'North Hills', 'Woodland Hills', 'Sunland', 'Pacoima', 'Granada Hills', 'Pacific Palisades', 'Hollywood', 'West Hills', 'Highland Park', 'Chatsworth', 'Sepulveda', 'Mission Hills', 'Eagle Rock', 'West Toluca Lake', 'Toluca Lake', 'Encino', 'Sylmar', 'Winnetka']);
const la = (r) => CITY_OF_LA.has(r['Property City']);
const sub = (r) => r['Submarket Name'];
const zip = (r) => String(r['Property Zip Code'] ?? '').slice(0, 5);
const AREAS = {
	koreatown: { name: 'Koreatown', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Koreatown' },
	hollywood: { name: 'Hollywood', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Hollywood' },
	'west-la': { name: 'West LA', inCityLA: true, cut: 1978, f: (r) => la(r) && ['90024', '90025', '90064', '90034', '90066'].includes(zip(r)) },
	'south-la': { name: 'South LA', inCityLA: true, cut: 1978, f: (r) => la(r) && ['South Central LA', 'Crenshaw'].includes(sub(r)) },
	'north-hollywood': { name: 'North Hollywood', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'North Hollywood' },
	'van-nuys': { name: 'Van Nuys', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Van Nuys' },
	'east-hollywood': { name: 'East Hollywood', inCityLA: true, cut: 1978, f: (r) => la(r) && ['East Hollywood', 'Little Armenia', 'Thai Town'].includes(sub(r)) },
	'silver-lake': { name: 'Silver Lake', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Silver Lake' },
	'mid-wilshire': { name: 'Mid-Wilshire', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Miracle Mile' },
	'sherman-oaks': { name: 'Sherman Oaks', inCityLA: true, cut: 1978, f: (r) => la(r) && sub(r) === 'Sherman Oaks' },
	// Long Beach has no local rent cap; the 1978 line is kept only so older and newer buildings compare with the City of Los Angeles areas.
	'macarthur-park-pico-union': { name:'MacArthur Park and Pico-Union', inCityLA:true, cut:1978, f:(r)=>la(r)&&['MacArthur Park','Westlake North','Pico-Union'].includes(sub(r)) },
	'long-beach': { name: 'Long Beach', inCityLA: false, cut: 1978, f: (r) => r['Property City'] === 'Long Beach' },
	// Separate cities with their own rent rules. Santa Monica's rent control covers buildings from before April 1979;
	// Pasadena's Measure H covers buildings built before February 1, 1995.
	'santa-monica': { name: 'Santa Monica', inCityLA: false, cut: 1979, f: (r) => r['Property City'] === 'Santa Monica' },
	pasadena: { name: 'Pasadena', inCityLA: false, cut: 1995, f: (r) => r['Property City'] === 'Pasadena' },
};
const A = AREAS[slug];
if (!A) throw new Error('unknown area ' + slug);
const seen = new Set();
const all = rows
	.filter((r) => r['Include in Reports'] !== 'No' && /^Multifamily/.test(r['Property Type'] ?? '') && r['Sale Status'] === 'Sold')
	.filter((r) => r['Sale Price Comment'] !== 'Approximate' && r['Sale Price Comment'] !== 'Allocated' && r['Sale Price'] > 0 && r['Number of Units'] >= 5)
	.filter((r) => { const k = key(r); if (seen.has(k)) return false; seen.add(k); return true; });
const small = all.filter((r) => r['Number of Units'] < 100);
const K = small.filter((r) => A.f(r)).map((r) => ({ buyer: r['Buyer (True) Company'], seller: r['Seller (True) Company'], addr: r['Property Address'], 
	date: day(r['Sale Date']), units: r['Number of Units'], price: r['Sale Price'], ppu: r['Price Per Unit'], psf: r['Price Per SF'], built: r['Year Built'],
	cap: r['Actual Cap Rate'] > 0 ? r['Actual Cap Rate'] / (r['Actual Cap Rate'] > 1 ? 100 : 1) : null,
	ask: r['Asking Price'] > 0 ? r['Sale Price'] / r['Asking Price'] : null, zip: String(r['Property Zip Code']).slice(0, 5),
	grp: r['Year Built'] > 0 && r['Year Built'] < A.cut ? 'rso' : r['Year Built'] >= A.cut ? 'ab' : 'unk',
}));
const median = (a) => { const s = a.filter((x) => x != null && Number.isFinite(x)).sort((x, y) => x - y); if (!s.length) return null; const i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
const win = (y, a, b) => (x) => x.date >= `${y}-${a}` && x.date <= `${y}-${b}`;
const summ = (rs) => ({ sales: rs.length, units: rs.reduce((s, r) => s + r.units, 0), volume: rs.reduce((s, r) => s + r.price, 0), avgUnits: rs.length ? rs.reduce((s, r) => s + r.units, 0) / rs.length : null, ppu: median(rs.map((r) => r.ppu)), psf: median(rs.map((r) => r.psf)), cap: median(rs.map((r) => r.cap)), capN: rs.filter((r) => r.cap).length, ask: median(rs.map((r) => r.ask)), askN: rs.filter((r) => r.ask && r.ask > 0.5 && r.ask < 1.5).length, ppuMin: rs.length ? Math.min(...rs.map((r) => r.ppu)) : null, ppuMax: rs.length ? Math.max(...rs.map((r) => r.ppu)) : null });
const periods = { ytd25: win(2025, '01-01', '11-30'), ytd26: win(2026, '01-01', '11-30'), q3_25: win(2025, '07-01', '09-30'), q3_26: win(2026, '07-01', '09-30') };
const out = { area: A.name, slug, cut: A.cut, inCityLA: A.inCityLA, through: '2026-11-30' };
for (const [p, f] of Object.entries(periods)) {
	const rs = K.filter(f);
	out[p] = { all: summ(rs), rso: summ(rs.filter((x) => x.grp === 'rso')), ab: summ(rs.filter((x) => x.grp === 'ab')), unk: rs.filter((x) => x.grp === 'unk').length };
	out[p].dots = rs.map((x) => ({ date: x.date, ppu: x.ppu, units: x.units, grp: x.grp, built: x.built }));
}
// Quarter by quarter (Q4 is October and November only).
const q = (y, m1, m2) => K.filter(win(y, m1, m2));
out.quarters = ['Q1', 'Q2', 'Q3', 'Q4'].map((name, i) => {
	const m = [['01-01', '03-31'], ['04-01', '06-30'], ['07-01', '09-30'], ['10-01', '11-30']][i];
	const a = q(2025, ...m), b = q(2026, ...m);
	return { name: name + (i === 3 ? ' (Oct-Nov)' : ''), s25: a.length, s26: b.length, v25: a.reduce((s, r) => s + r.price, 0), v26: b.reduce((s, r) => s + r.price, 0), ppu25: median(a.map((r) => r.ppu)), ppu26: median(b.map((r) => r.ppu)) };
});
// Context: City of LA rent-controlled (built before 1978, all neighborhoods) for the same windows.
const laRso = small.filter((r) => CITY_OF_LA.has(r['Property City']) && r['Year Built'] > 0 && r['Year Built'] < 1978);
const ctx = (y) => median(laRso.filter((r) => day(r['Sale Date']) >= `${y}-01-01` && day(r['Sale Date']) <= `${y}-11-30`).map((r) => r['Price Per Unit']));
out.cityRsoMedianPpu = { y25: ctx(2025), y26: ctx(2026) };
out.zips = Object.fromEntries(Object.entries(K.filter((x) => x.date >= '2025-01-01').reduce((m, x) => ((m[x.zip] = (m[x.zip] || 0) + 1), m), {})).sort());
// 100+ unit sales in the area, for the note.
out.big = all.filter((r) => r['Number of Units'] >= 100 && A.f(r) && day(r['Sale Date']) >= '2025-01-01').map((r) => [day(r['Sale Date']), r['Number of Units'], r['Sale Price']]);
if (process.env.DEBUG_DUMP) fs.writeFileSync(__dirname + '/' + slug + '-debug.json', JSON.stringify(K));
fs.writeFileSync((process.env.REPORT_TMP || __dirname) + '/' + slug + '.json', JSON.stringify(out, null, 1));
const f = (n) => (n == null ? '-' : n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + 'M' : n > 1000 ? '$' + Math.round(n).toLocaleString() : (n < 1 ? (n * 100).toFixed(2) + '%' : n.toFixed(1)));
for (const p of ['ytd25', 'ytd26', 'q3_25', 'q3_26']) for (const g of ['all', 'rso', 'ab']) { const s = out[p][g]; console.log(`${p} ${g}: sales ${s.sales} | units ${s.units} (avg ${s.avgUnits?.toFixed(1)}) | vol ${f(s.volume)} | ppu ${f(s.ppu)} [${f(s.ppuMin)}-${f(s.ppuMax)}] | psf ${s.psf ? Math.round(s.psf) : '-'} | cap ${s.cap ? (s.cap * 100).toFixed(2) + '%' : '-'} (n ${s.capN}) | ask ${s.ask ? (s.ask * 100).toFixed(1) + '%' : '-'} (n ${s.askN})`); }
console.log('quarters', out.quarters.map((x) => `${x.name} ${x.s25}/${x.s26} ppu ${f(x.ppu25)}/${f(x.ppu26)}`).join(' | '));
console.log('City RSO median ppu', f(out.cityRsoMedianPpu.y25), f(out.cityRsoMedianPpu.y26), '| ZIPs', JSON.stringify(out.zips), '| 100+ units', JSON.stringify(out.big), '| unknown year', out.ytd25.unk, out.ytd26.unk);
