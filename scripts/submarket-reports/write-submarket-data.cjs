// Turns <slug>.json (from koreatown-data.cjs / hollywood-data.cjs) into src/data/submarketReport<Name>.ts for the site.
// Aggregates and price-band counts only: no addresses, dates or individual sale records go into the public repo.
// Usage: node write-submarket-data.cjs <jsonName> <Name> <CONST> <bandFrom> <bandTo>
const fs = require('fs');
const [, , jsonName, Name, CONST, bandFrom, bandTo] = process.argv;
const K = JSON.parse(fs.readFileSync((process.env.REPORT_TMP || __dirname) + '/' + jsonName + '.json', 'utf8'));
const pick = (s) => ({ sales: s.sales, units: s.units, volume: s.volume, avgUnits: s.avgUnits == null ? null : Math.round(s.avgUnits * 10) / 10, ppu: s.ppu, psf: s.psf == null ? null : Math.round(s.psf), cap: s.cap, capN: s.capN, ask: s.ask == null ? null : Math.round(s.ask * 1000) / 1000, askN: s.askN, ppuMin: s.ppuMin, ppuMax: s.ppuMax });
const period = (p) => ({ all: pick(p.all), rso: pick(p.rso), ab: pick(p.ab) });
const STEP = 25000, FROM = Number(bandFrom), TO = Number(bandTo);
const bands = [];
for (let lo = FROM; lo < TO; lo += STEP) bands.push({ from: lo, to: lo + STEP, rso25: 0, ab25: 0, rso26: 0, ab26: 0 });
bands.push({ from: TO, to: null, rso25: 0, ab25: 0, rso26: 0, ab26: 0 });
for (const [key, yr] of [['ytd25', '25'], ['ytd26', '26']]) {
	for (const d of K[key].dots) {
		const i = Math.min(bands.length - 1, Math.max(0, Math.floor((d.ppu - FROM) / STEP)));
		bands[i][(d.grp === 'ab' ? 'ab' : 'rso') + yr]++;
	}
}
// How many of the 1978-or-later sales were built in 2012 or later, so under 15 years old and exempt from AB 1482.
const recent = (key) => K[key].dots.filter((d) => d.grp === 'ab' && d.built >= 2012).length;
// 100+ unit sales only inside January 1 to November 30 of each year, the same window as the rest of the report.
const big = (y) => { const rs = K.big.filter((b) => b[0] >= `${y}-01-01` && b[0] <= `${y}-11-30`); return { sales: rs.length, units: rs.reduce((s, b) => s + b[1], 0), volume: rs.reduce((s, b) => s + b[2], 0) }; };
const out = {
	asOf: K.through,
	name: K.area,
	cut: K.cut ?? 1978,
	last: period(K.ytd25), now: period(K.ytd26),
	q3Last: period(K.q3_25), q3Now: period(K.q3_26),
	abNewBuild: { last: recent('ytd25'), now: recent('ytd26'), q3Last: K.q3_25.dots.filter((d) => d.grp === 'ab' && d.built >= 2012).length, q3Now: K.q3_26.dots.filter((d) => d.grp === 'ab' && d.built >= 2012).length },
	quarters: K.quarters.map((q) => ({ name: q.name, sales25: q.s25, sales26: q.s26, volume25: q.v25, volume26: q.v26 })),
	cityRsoMedianPpu: { last: K.cityRsoMedianPpu.y25, now: K.cityRsoMedianPpu.y26 },
	bands,
	large: { last: big('2025'), now: big('2026') },
};
const head = `// GENERATED from the CoStar master workbook (last updated from the December 4, 2026 export), ${K.area}${K.inCityLA === false ? '' : ' submarket inside the City of Los Angeles'}.\n// Apartment buildings of 5 to 99 units, January 1 through 2026-11-30, 2025 (last) vs 2026 (now). PROVISIONAL: recent months keep filling in.\n// Prices marked approximate or allocated are left out; repeated rows count once. Price bands hold counts only, never individual sales.\n// "rso" = built before ${K.cut ?? 1978} (the area's own rent-control line); "ab" = built ${K.cut ?? 1978} or later.\n// abNewBuild counts "ab" sales built in 2012 or later (under 15 years old, exempt from AB 1482). Rebuild after the next CoStar export; do not edit by hand.\n`;
fs.writeFileSync(`C:/Users/Troy Lucero/OneDrive/Claude Code/highlightreg/src/data/submarketReport${Name}.ts`, head + `export const ${CONST} = ` + JSON.stringify(out, null, '\t') + ' as const;\n');
console.log(Name, 'large', JSON.stringify(out.large), 'abNewBuild', JSON.stringify(out.abNewBuild), '\n', out.bands.map((b) => `${b.from / 1000}K:${b.rso25}+${b.ab25}|${b.rso26}+${b.ab26}`).join(' '));
