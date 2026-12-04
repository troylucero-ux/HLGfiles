// Builds src/data/marketYtd.ts for the "LA Apartment Market Update: year to date" article: this year vs last year, January 1
// through a cut-off date, for apartment buildings of 5 to 99 units, split into rent control (City of LA, built before 1978),
// AB 1482 (City of LA, built 1978 or later) and the rest of LA County.
//
//   node scripts/market-ytd.mjs <master.xlsx> <newer-export.xlsx> <newer-export-first-day> <through-day>
//   node scripts/market-ytd.mjs "C:/.../LA County Multifamily Sales Master 2024-2026 YTD.xlsx" "C:/.../CostarExport (53).xlsx" 2026-10-27 2026-11-30
//
// The master workbook holds every earlier CoStar export. The newer export replaces every master row dated on or after its
// first day, so late-reported sales are picked up. Rules match scripts/market-update.mjs: Sold, Multifamily, prices marked
// Approximate or Allocated left out, rows marked No under "Include in Reports" left out, repeated rows (same address, price,
// date) counted once. Buildings of 100 or more units are reported separately, never mixed in. Never print buyer, seller or
// broker names. Sale dates in the workbooks sit at local midnight (07:00Z or 08:00Z), so the day is taken with +12 hours.
import fs from 'node:fs';
import XLSX from 'xlsx';

const [masterFile, newFile, newFrom, through] = process.argv.slice(2);
if (!masterFile || !newFile || !newFrom || !through) {
	console.error('usage: node scripts/market-ytd.mjs <master.xlsx> <newer-export.xlsx> <newer-export-first-day> <through-day>');
	process.exit(1);
}
const read = (f) => {
	const wb = XLSX.readFile(f, { cellDates: true });
	return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: null });
};
const day = (d) => new Date(new Date(d).getTime() + 12 * 3600e3).toISOString().slice(0, 10);
const key = (r) => [String(r['Property Address']).toLowerCase().replace(/\(part of[^)]*\)/g, '').replace(/[^a-z0-9]/g, ''), r['Sale Price'], day(r['Sale Date'])].join('|');
const master = read(masterFile);
// A newer export can carry listings that are only in escrow or under contract; only closed sales on or after its first day count.
const fresh = read(newFile).filter((r) => r['Sale Status'] === 'Sold' && day(r['Sale Date']) >= newFrom);
const year = Number(through.slice(0, 4));
const mmdd = through.slice(5);

// Master rows before the newer export begins, plus every row of the newer export.
const keepNow = master.filter((r) => day(r['Sale Date']).startsWith(String(year)) && day(r['Sale Date']) < newFrom);
const oldTail = master.filter((r) => day(r['Sale Date']).startsWith(String(year)) && day(r['Sale Date']) >= newFrom);
const oldKeys = new Set(oldTail.map(key));
// Sales dated inside the stretch the older data already covered, but missing from it: they were reported late.
const lastOldDay = oldTail.map((x) => day(x['Sale Date'])).sort().at(-1);
// Matched by address, so a sale whose price or date CoStar merely revised is not counted as new.
const addrKey = (r) => String(r['Property Address']).toLowerCase().replace(/\(part of[^)]*\)/g, '').replace(/[^a-z0-9]/g, '') + '|' + r['Property City'];
const oldAddr = new Set(oldTail.map(addrKey));
const lateKeys = new Set();
const lateAdded = fresh.filter((r) => !oldKeys.has(key(r)) && !oldAddr.has(addrKey(r)) && day(r['Sale Date']) <= lastOldDay && !lateKeys.has(key(r)) && lateKeys.add(key(r)));
const rowsNow = [...keepNow, ...fresh];
const rowsLast = master.filter((r) => day(r['Sale Date']).startsWith(String(year - 1)));

// Neighborhood names CoStar uses inside the City of Los Angeles (Property City alone is not a reliable city-limits test).
const CITY_OF_LA = new Set(['Los Angeles', 'North Hollywood', 'Van Nuys', 'Sherman Oaks', 'Venice', 'Studio City', 'Valley Village', 'Canoga Park', 'Reseda', 'Harbor City', 'Northridge', 'San Pedro', 'Wilmington', 'Panorama City', 'Playa del Rey', 'Sun Valley', 'Tujunga', 'Tarzana', 'Lake Balboa', 'North Hills', 'Woodland Hills', 'Sunland', 'Pacoima', 'Granada Hills', 'Pacific Palisades', 'Hollywood', 'West Hills', 'Highland Park', 'Chatsworth', 'Sepulveda', 'Mission Hills', 'Eagle Rock', 'West Toluca Lake', 'Toluca Lake', 'Encino', 'Sylmar', 'Winnetka']);

const clean = (rows, y) => {
	const seen = new Set();
	return rows
		.filter((r) => r['Include in Reports'] !== 'No' && /^Multifamily/.test(r['Property Type'] ?? '') && r['Sale Status'] === 'Sold')
		.filter((r) => day(r['Sale Date']) >= `${y}-01-01` && day(r['Sale Date']) <= `${y}-${mmdd}`)
		.filter((r) => r['Sale Price Comment'] !== 'Approximate' && r['Sale Price Comment'] !== 'Allocated' && r['Sale Price'] > 0 && r['Number of Units'] >= 5)
		.filter((r) => { const k = key(r); if (seen.has(k)) return false; seen.add(k); return true; })
		.map((r) => ({
			m: Number(day(r['Sale Date']).slice(5, 7)), units: r['Number of Units'], price: r['Sale Price'], ppu: r['Price Per Unit'], psf: r['Price Per SF'],
			cap: r['Actual Cap Rate'] > 0 ? r['Actual Cap Rate'] / (r['Actual Cap Rate'] > 1 ? 100 : 1) : null, ask: r['Asking Price'], built: r['Year Built'], la: CITY_OF_LA.has(r['Property City']),
		}));
};
const A = clean(rowsLast, year - 1), B = clean(rowsNow, year);
const small = (rs) => rs.filter((r) => r.units < 100), large = (rs) => rs.filter((r) => r.units >= 100);

const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };
const summ = (rs) => {
	const ppu = rs.map((r) => r.ppu).filter((x) => x > 0), psf = rs.map((r) => r.psf).filter((x) => x > 0), cap = rs.map((r) => r.cap).filter(Boolean);
	const ratio = rs.filter((r) => r.ask > 0 && r.price / r.ask > 0.5 && r.price / r.ask < 1.5).map((r) => r.price / r.ask);
	return { sales: rs.length, units: rs.reduce((s, r) => s + r.units, 0), volume: Math.round(rs.reduce((s, r) => s + r.price, 0)), ppu: Math.round(median(ppu) ?? 0), psf: Math.round(median(psf) ?? 0), cap: median(cap) === null ? null : Math.round(median(cap) * 1e5) / 1e5, capN: cap.length, ask: ratio.length ? Math.round(median(ratio) * 1e4) / 1e4 : null };
};
const groups = {
	all: () => true,
	rc: (r) => r.la && r.built > 0 && r.built < 1978,
	ab: (r) => r.la && r.built >= 1978,
	rest: (r) => !r.la,
	laNoYear: (r) => r.la && !(r.built > 0),
};
const split = (rs) => Object.fromEntries(Object.entries(groups).map(([k, f]) => [k, summ(rs.filter(f))]));
const a = small(A), b = small(B);
const months = Number(through.slice(5, 7));
const monthly = Array.from({ length: months }, (_, i) => ({
	month: i + 1,
	sales25: a.filter((r) => r.m === i + 1).length, sales26: b.filter((r) => r.m === i + 1).length,
	volume25: Math.round(a.filter((r) => r.m === i + 1).reduce((s, r) => s + r.price, 0)), volume26: Math.round(b.filter((r) => r.m === i + 1).reduce((s, r) => s + r.price, 0)),
}));
const abBig = (rs, n) => { const x = rs.filter((r) => r.la && r.built >= 1978 && r.units >= n); return { sales: x.length, volume: Math.round(x.reduce((s, r) => s + r.price, 0)), units: x.reduce((s, r) => s + r.units, 0) }; };
const lateBefore = oldTail.filter((r) => day(r['Sale Date']) <= through).length;
const out = {
	asOf: through,
	last: split(a),
	now: split(b),
	monthly,
	large: { last: summ(large(A)), now: summ(large(B)) },
	abBig70: { last: abBig(a, 70), now: abBig(b, 70) },
	built1978: { last: a.filter((r) => r.built === 1978).length, now: b.filter((r) => r.built === 1978).length },
	under15: { last: a.filter((r) => r.built >= year - 15).length, now: b.filter((r) => r.built >= year - 14).length },
	late: { added: lateAdded.length, before: oldTail.length, after: oldTail.length + lateAdded.length, newExportFrom: newFrom },
};
const header = `// GENERATED by scripts/market-ytd.mjs from the CoStar master workbook plus the newest export (${newFile.split(/[\\/]/).pop()}). Do not edit by hand.
// Apartment buildings of 5 to 99 units sold January 1 through ${through}, ${year - 1} (last) vs ${year} (now). PROVISIONAL: recent months keep filling in.
// Prices marked approximate or allocated are left out; repeated rows count once; buildings of 100+ units are in \`large\` only.
`;
fs.writeFileSync(new URL('../src/data/marketYtd.ts', import.meta.url), `${header}export const MARKET_YTD = ${JSON.stringify(out, null, '\t')} as const;\n`);
console.log('written src/data/marketYtd.ts');
console.log('sales', out.last.all.sales, '->', out.now.all.sales, '| volume', out.last.all.volume, '->', out.now.all.volume, '| late-reported', out.late);
console.log('groups now:', Object.fromEntries(Object.entries(out.now).map(([k, v]) => [k, v.sales])));
