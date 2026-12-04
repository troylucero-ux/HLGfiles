// Rebuilds the sales figures behind the free value calculator and the neighborhood pages (SALES_STATS and
// WEST_LA_AREAS in src/data/valuationAssumptions.ts) from the CoStar sales master. The rules are the ones written at the
// top of that file.
//
//   node scripts/calculator-stats.cjs [master.xlsx] [through YYYY-MM-DD]           compare with the file, change nothing
//   node scripts/calculator-stats.cjs [master.xlsx] [through YYYY-MM-DD] --write   write the new figures into the file
//
// Only the figures are written. The header comment, the period labels, and any wording on the site are edited by hand.
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'src/data/valuationAssumptions.ts');
const args = process.argv.slice(2).filter((a) => a !== '--write');
const WRITE = process.argv.includes('--write');
const MASTER = args[0] || path.join(ROOT, '..', 'sales-data', 'LA County Multifamily Sales Master 2024-2026 YTD.xlsx');
const THROUGH = args[1] || '2026-11-30';
const YEAR = THROUGH.slice(0, 4);

const norm = (v) => String(v ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const day = (v) => (typeof v === 'number' ? new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10) : String(v ?? '').slice(0, 10));
// One sale can be listed with and without "(Part of a N Property Portfolio)"; count it once.
const address = (v) => norm(v).replace(/\(part of[^)]*\)/g, '').trim();

const wb = XLSX.readFile(MASTER);
const seen = new Set();
const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: null }).filter((r) => {
	const d = day(r['Sale Date']);
	const keep =
		String(r['Include in Reports']) !== 'No' &&
		r['Sale Status'] === 'Sold' &&
		r['Property Type'] === 'Multifamily' &&
		r['Sale Price Comment'] !== 'Approximate' &&
		r['Sale Price Comment'] !== 'Allocated' &&
		r['Number of Units'] >= 5 &&
		r['Number of Units'] < 100 &&
		r['Sale Price'] > 0 &&
		d.startsWith(YEAR) &&
		d <= THROUGH;
	if (!keep) return false;
	const k = [address(r['Property Address']), r['Sale Price'], d].join('|');
	if (seen.has(k)) return false;
	seen.add(k);
	return true;
});

const INDEPENDENT = ['santa monica', 'west hollywood', 'beverly hills', 'culver city', 'burbank', 'glendale', 'pasadena', 'south pasadena', 'long beach', 'inglewood', 'marina del rey', 'universal city', 'san fernando', 'calabasas', 'el segundo'];
const cityLA = (r) => !INDEPENDENT.includes(norm(r['Property City']));
const sub = (...names) => (r) => names.map(norm).includes(norm(r['Submarket Name']));
const city = (name) => (r) => norm(r['Property City']) === norm(name);
const zip = (...codes) => (r) => codes.includes(String(r['Property Zip Code']).slice(0, 5));
const inLA = (test) => (r) => test(r) && cityLA(r);

const AREAS = {
	koreatown: inLA(sub('Koreatown')),
	'pico-union': inLA(sub('Pico-Union', 'Harvard Heights')),
	westlake: inLA(sub('Westlake North', 'MacArthur Park')),
	'east-hollywood': inLA(sub('East Hollywood', 'Little Armenia', 'Thai Town')),
	'silver-lake': inLA(sub('Silver Lake')),
	brentwood: zip('90049'),
	'santa-monica': city('Santa Monica'),
	'north-hollywood': inLA(sub('North Hollywood')),
	'van-nuys': inLA(sub('Van Nuys')),
	'mid-wilshire': sub('Miracle Mile'),
	'west-hollywood': city('West Hollywood'),
	'beverly-hills': city('Beverly Hills'),
	'west-la': inLA(zip('90024', '90025', '90064', '90034', '90066')),
	hollywood: inLA(sub('Hollywood')),
	'south-la': inLA(sub('South Central LA', 'Crenshaw')),
	'sherman-oaks': inLA(sub('Sherman Oaks')),
	'studio-city': inLA(sub('Studio City')),
	reseda: inLA(sub('Reseda')),
	palms: inLA(sub('Palms')),
	'mar-vista': inLA(sub('Mar Vista')),
	westwood: inLA(sub('Westwood')),
	venice: inLA(sub('Venice')),
	pasadena: city('Pasadena'),
	burbank: city('Burbank'),
	glendale: city('Glendale'),
	'long-beach': city('Long Beach'),
	inglewood: city('Inglewood'),
};

const pctile = (a, p) => {
	const s = [...a].sort((x, y) => x - y);
	const i = (s.length - 1) * p;
	const lo = Math.floor(i);
	return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo);
};
const medianOf = (list) => (list.length ? { median: Math.round(pctile(list, 0.5)), compCount: list.length } : null);
const group = (rs) => {
	const caps = rs.map((r) => r['Actual Cap Rate']).filter((x) => x > 0).map((x) => (x > 1 ? x / 100 : x));
	const round4 = (n) => Math.round(n * 1e4) / 1e4;
	return {
		pricePerUnit: medianOf(rs.map((r) => r['Price Per Unit']).filter((x) => x > 0)),
		pricePerSf: medianOf(rs.map((r) => r['Price Per SF']).filter((x) => x > 0)),
		capRate: caps.length ? { low: round4(pctile(caps, 0.25)), high: round4(pctile(caps, 0.75)), compCount: caps.length } : null,
	};
};
const older = (r) => r['Year Built'] > 0 && r['Year Built'] < 1978;
const stats = Object.fromEntries(
	Object.entries(AREAS).map(([key, test]) => {
		const inArea = rows.filter(test);
		return [key, { rso: group(inArea.filter(older)), post1978: group(inArea.filter((r) => r['Year Built'] >= 1978)) }];
	}),
);
// West LA page breakdown: Westwood, Palms and Mar Vista match their own pages; West Los Angeles is ZIPs 90025 and 90064.
const westAreas = {
	Westwood: stats.westwood.rso.pricePerUnit,
	'West Los Angeles': group(rows.filter(inLA(zip('90025', '90064'))).filter(older)).pricePerUnit,
	Palms: stats.palms.rso.pricePerUnit,
	'Mar Vista': stats['mar-vista'].rso.pricePerUnit,
};

// ---------- compare with, and optionally write into, the data file ----------
const raw = fs.readFileSync(FILE, 'utf8');
const crlf = raw.includes('\r\n');
let s = raw.replace(/\r\n/g, '\n');
const val = (x) => (x ? `{ median: ${x.median}, compCount: ${x.compCount} }` : 'null');
// A cap rate range that was blank stays blank until at least 5 sales report one.
const capText = (c, was) => (!c || (was === 'null' && c.compCount < 5) ? 'null' : `{ low: ${c.low}, high: ${c.high}, compCount: ${c.compCount} }`);
const changes = [];
const table = s.indexOf('export const SALES_STATS');
for (const [key, groups] of Object.entries(stats)) {
	const m = new RegExp(`\\n\\t'?${key}'?: \\{\\n`).exec(s.slice(table));
	if (!m) throw new Error('area not in file: ' + key);
	const at = table + m.index + m[0].length;
	const close = s.indexOf('\n\t},\n', at - 1);
	let body = s.slice(at, close + 1);
	for (const g of ['rso', 'post1978']) {
		const a = body.indexOf(`\t\t${g}: {\n`);
		const b = body.indexOf('\n\t\t},\n', a) + '\n\t\t},\n'.length;
		const old = body.slice(a, b);
		const wasCap = /capRate: (.*),\n/.exec(old)[1];
		const n = groups[g];
		const next = `\t\t${g}: {\n\t\t\tpricePerUnit: ${val(n.pricePerUnit)},\n\t\t\tpricePerSf: ${val(n.pricePerSf)},\n\t\t\tcapRate: ${capText(n.capRate, wasCap)},\n\t\t},\n`;
		if (next !== old) {
			for (const field of ['pricePerUnit', 'pricePerSf', 'capRate']) {
				const pick = (t) => new RegExp(`${field}: (.*),\\n`).exec(t)[1];
				if (pick(old) !== pick(next)) changes.push(`${key}.${g}.${field}: ${pick(old)} -> ${pick(next)}`);
			}
		}
		body = body.slice(0, a) + next + body.slice(b);
	}
	s = s.slice(0, at) + body + s.slice(close + 1);
}
for (const [name, v] of Object.entries(westAreas)) {
	const re = new RegExp(`(\\{ name: '${name}', zips: '[^']+', pricePerUnit: )(\\{ median: \\d+, compCount: \\d+ \\})`);
	const m = re.exec(s);
	if (!m) throw new Error('west area not in file: ' + name);
	if (m[2] !== val(v)) changes.push(`WEST_LA_AREAS ${name}: ${m[2]} -> ${val(v)}`);
	s = s.replace(re, (_, p) => p + val(v));
}

const days = rows.map((r) => day(r['Sale Date'])).sort();
console.log(`${rows.length} comps, ${days[0]} to ${days.at(-1)}; ${changes.length} figures differ from the file`);
for (const c of changes) console.log('  ' + c);
if (WRITE) {
	fs.writeFileSync(FILE, crlf ? s.replace(/\n/g, '\r\n') : s);
	console.log('written');
}
