// Market report articles for the submarkets after Koreatown and Hollywood: West LA, South LA, North Hollywood, Van Nuys,
// Santa Monica, Pasadena, East Hollywood, Silver Lake, Mid-Wilshire, Sherman Oaks and Long Beach. Every number comes from src/data/submarketReport<Area>.ts (aggregates only, regenerated from
// the CoStar export), and the wording that depends on the numbers (rose or fell, busier or slower) is chosen from them,
// so a refresh only needs the data files regenerated. Charts are drawn by src/components/SubmarketReportCharts.astro.
// Rent rules differ by area: the City of Los Angeles areas split at 1978, Santa Monica at 1979 and Pasadena at 1995 (see
// submarketReportAreas.ts). Long Beach has no rent control, so its 1978 split only compares older and newer buildings. Santa Monica and Pasadena are separate cities, so the LA Rent Stabilization Ordinance does not apply.
import type { Post, PostFaq } from './posts';
import * as yf from '../lib/marketYtdFormat';
import { REPORTS_CHANGED_DEC7 } from './reportsUpdated';
import { REPORT_AREAS, type ReportArea } from './submarketReportAreas';
import { WEST_LA_REPORT } from './submarketReportWestLa';
import { SOUTH_LA_REPORT } from './submarketReportSouthLa';
import { NORTH_HOLLYWOOD_REPORT } from './submarketReportNorthHollywood';
import { VAN_NUYS_REPORT } from './submarketReportVanNuys';
import { SANTA_MONICA_REPORT } from './submarketReportSantaMonica';
import { PASADENA_REPORT } from './submarketReportPasadena';
import { EAST_HOLLYWOOD_REPORT } from './submarketReportEastHollywood';
import { SILVER_LAKE_REPORT } from './submarketReportSilverLake';
import { MID_WILSHIRE_REPORT } from './submarketReportMidWilshire';
import { SHERMAN_OAKS_REPORT } from './submarketReportShermanOaks';
import { LONG_BEACH_REPORT } from './submarketReportLongBeach';
import { MACARTHUR_PARK_PICO_UNION_REPORT } from './submarketReportMacArthurParkPicoUnion';

type Grp = { sales: number; units: number; volume: number; avgUnits: number | null; ppu: number | null; psf: number | null; cap: number | null; capN: number; ask: number | null; askN: number; ppuMin: number | null; ppuMax: number | null };
type Period = { all: Grp; rso: Grp; ab: Grp };
type ReportData = {
	name: string;
	cut: number;
	last: Period;
	now: Period;
	q3Last: Period;
	q3Now: Period;
	abNewBuild: { last: number; now: number; q3Last: number; q3Now: number };
	quarters: readonly { name: string; sales25: number; sales26: number; volume25: number; volume26: number }[];
	cityRsoMedianPpu: { last: number; now: number };
	large: { last: { sales: number; units: number; volume: number }; now: { sales: number; units: number; volume: number } };
};

export type Kind = 'la' | 'sm' | 'pas' | 'lb';
interface Cfg {
	area: ReportArea;
	D: ReportData;
	kind: Kind;
	pageHref: string;
	areaDef: string; // what the area covers, with a link to its neighborhood page
	imageHook: string; // headline of the cover graphic, for its alt text
	neighbor: { slug: string; label: string }; // another report to link to
	related: string[];
	soldExtra?: string[]; // extra paragraphs under "Where X Buildings Sold"
}

const m1 = (x: number) => '$' + (x / 1e6).toFixed(1) + 'M';
const pc = (a: number, b: number) => Math.round((b / a - 1) * 100);
// "rose 34%", "fell 4%" or a flat phrase, for sentences that follow the data.
const mv = (a: number, b: number, flat = 'was about flat') => (pc(a, b) >= 1 ? `rose ${pc(a, b)}%` : pc(a, b) <= -1 ? `fell ${-pc(a, b)}%` : flat);
// "down 3% from $295,833" or "about flat from $295,833".
const vs = (a: number, b: number, fmt: (x: number) => string) => (pc(a, b) === 0 ? `about flat from ${fmt(a)}` : `${pc(a, b) > 0 ? 'up' : 'down'} ${Math.abs(pc(a, b))}% from ${fmt(a)}`);
const fromTo = (a: number, b: number, fmt: (x: number) => string) => (pc(a, b) === 0 ? `about flat at ${fmt(b)}, against ${fmt(a)}` : `${pc(a, b) > 0 ? 'up' : 'down'} ${Math.abs(pc(a, b))}% to ${fmt(b)} from ${fmt(a)}`);
// "rose 74% to $552.9M", or "was about flat at $552.9M".
const mvTo = (a: number, b: number, fmt: (x: number) => string) => (pc(a, b) === 0 ? `was about flat at ${fmt(b)}` : `${pc(a, b) > 0 ? 'rose' : 'fell'} ${Math.abs(pc(a, b))}% to ${fmt(b)}`);
const cmpWord = (a: number, b: number, hi: string, lo: string, same: string) => (pc(a, b) >= 5 ? hi : pc(a, b) <= -5 ? lo : same);
const capPts = (x: number, y: number) => Math.abs(yf.capDiff(x, y)).toFixed(2);
const capDir = (x: number, y: number) => (Math.abs(y - x) < 0.0005 ? 'held steady' : y > x ? 'rose' : 'fell');

// "The Highlights" box at the top of each report: four short bullets built from the same data, so a refresh keeps them right.
export function reportHighlights(D: { name: string; cut: number; last: { all: { sales: number; ppu: number | null; cap: number | null }; rso: { ppu: number | null } }; now: { all: { sales: number; ppu: number | null; cap: number | null }; rso: { ppu: number | null } } }, kind: Kind): string[] {
	const A = D.last, B = D.now, rl = RULES[kind];
	const out = [
		`${B.all.sales} apartment buildings of 5 to 99 units sold in ${D.name} from January 1 through November 30, 2026, against ${A.all.sales} in the same months of 2025.`,
		`The median price per unit was ${yf.usd(B.all.ppu!)}, ${vs(A.all.ppu!, B.all.ppu!, yf.usd)}.`,
		`${rl.Word} buildings, those built before ${D.cut}, had a median of ${yf.usd(B.rso.ppu!)} per unit, ${vs(A.rso.ppu!, B.rso.ppu!, yf.usd)}.`,
	];
	if (A.all.cap != null && B.all.cap != null) out.push(`The median cap rate was ${yf.capf(B.all.cap)}, against ${yf.capf(A.all.cap)} a year earlier. The figures come from CoStar and are provisional while recent sales are still being reported.`);
	return out;
}

// lead: how the older group is introduced in "For ___ buildings"; adj: the same group as a compound for descriptions.
const RULES: Record<Kind, { word: string; Word: string; law: string; ruleTitle: string; lead: string; adj: string }> = {
	la: { word: 'rent-controlled', Word: 'Rent-controlled', law: 'the City of Los Angeles rent control ordinance', ruleTitle: 'Rent Control', lead: 'older, rent-controlled', adj: 'rent-controlled' },
	sm: { word: 'rent-controlled', Word: 'Rent-controlled', law: 'Santa Monica’s own rent control law', ruleTitle: 'Rent Control', lead: 'older, rent-controlled', adj: 'rent-controlled' },
	pas: { word: 'rent-stabilized', Word: 'Rent-stabilized', law: 'Pasadena’s rent stabilization law (Measure H)', ruleTitle: 'Rent Stabilization', lead: 'older, rent-stabilized', adj: 'rent-stabilized' },
	lb: { word: 'older', Word: 'Older', law: 'the statewide AB 1482 rent cap, because Long Beach has no rent cap of its own', ruleTitle: 'Rent Rules', lead: 'older', adj: 'older-building' },
};

const RULE_TEXT: Record<Kind, string> = {
	la: 'Which rent rules cover a building changes what it can earn, so we split sales by those rules. In the City of Los Angeles, buildings first built on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance (RSO). The Los Angeles Housing Department publishes a 3% yearly increase limit for July 1, 2026 through June 30, 2027. Newer buildings fall under the statewide AB 1482 cap, which is 8.7% in the Los Angeles area for increases effective on or after August 1, 2026. Our guides to the [2026 RSO rent increase](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) explain both.',
	sm: 'Which rent rules cover a building changes what it can earn, so we split sales by those rules. Santa Monica is its own city with its own rent control law, so the City of Los Angeles ordinance does not apply there. Voters passed rent control in April 1979, an elected Rent Control Board runs it, and buildings built before 1979 are covered. The Board sets a yearly General Adjustment, 2.6% with a $70 limit from September 1, 2026. Buildings built in 1979 or later sit outside the city’s rent limits, although the statewide AB 1482 cap generally applies once a building is 15 years old. Confirm your building’s status with the city before you price or sell. Our [Santa Monica page](/submarkets/santa-monica/) explains the local rules, and our [AB 1482 guide](/insights/ab-1482-rent-cap-2026/) explains the statewide cap.',
	pas: 'Which rent rules cover a building changes what it can earn, so we split sales by those rules. Pasadena is its own city, so the City of Los Angeles ordinance does not apply there. Voters approved rent stabilization in December 2022 (Measure H). It covers multi-unit rental buildings built before February 1, 1995, and the city sets a yearly Annual General Adjustment, 2.50% for October 1, 2026 through September 30, 2027. Owners register covered units with the city every year. Newer buildings generally fall under the statewide AB 1482 cap, which is 8.7% in the Los Angeles area for increases effective on or after August 1, 2026. Because Measure H draws its line at 1995, this report splits Pasadena sales at 1995 rather than the 1978 line used for City of Los Angeles areas (our [Pasadena page](/submarkets/pasadena/) uses the same 1995 line). Our [AB 1482 guide](/insights/ab-1482-rent-cap-2026/) explains the statewide cap.',
	lb: 'Which rent rules cover a building changes what it can earn, so we look at older and newer buildings separately. Long Beach is its own city, so the City of Los Angeles ordinance and Measure ULA do not apply there. It has no local rent cap, so the statewide AB 1482 limit applies to covered buildings, which is 8.7% in the Los Angeles area for increases effective on or after August 1, 2026. Buildings less than 15 years old are generally exempt from AB 1482. Long Beach does have its own just cause ordinance (Chapter 8.99 of its municipal code) with set relocation payments for no-fault move-outs. Because Long Beach has no rent control, 1978 is not a legal line here. We use it only so older and newer buildings compare with our City of Los Angeles reports. Our [Long Beach page](/submarkets/long-beach/) explains the local rules, and our [AB 1482 guide](/insights/ab-1482-rent-cap-2026/) explains the statewide cap.',
};

const SOURCES: Record<Kind, string[]> = {
	la: [
		'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
		'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
	],
	sm: [
		'[City of Santa Monica: Rent Control Charter Amendment and regulations](https://www.santamonica.gov/rent-control-charter-amendment-regulations)',
		'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
	],
	pas: [
		'[City of Pasadena: Rent Stabilization](https://www.cityofpasadena.net/rent-stabilization/)',
		'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
	],
	lb: [
		'[City of Long Beach: Tenant and Landlord Resources](https://www.longbeach.gov/lbcd/hn/tenant-landlord-resources/)',
		'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
	],
};

function build(c: Cfg): { post: Post; faqs: PostFaq[]; related: string[] } {
	const { D, kind } = c;
	const R = REPORT_AREAS[c.area];
	const N = D.name;
	const A = D.last, B = D.now;
	const rl = RULES[kind];
	const cut = D.cut;
	const slug = `${c.area}-apartment-market-report`;
	const H1 = { last: D.quarters[0].sales25 + D.quarters[1].sales25, now: D.quarters[0].sales26 + D.quarters[1].sales26 };
	const noLarge = D.large.now.sales === 0 && D.large.last.sales === 0;
	const allVol = { last: A.all.volume + D.large.last.volume, now: B.all.volume + D.large.now.volume };
	const abEnough = A.ab.sales >= 5 && B.ab.sales >= 5;
	const q3 = { last: D.q3Last, now: D.q3Now };
	const rsoPpuMove = pc(A.rso.ppu!, B.rso.ppu!);
	const capMove = capDir(A.rso.cap!, B.rso.cap!);

	const newBuild = (n: number, total: number) =>
		n === 0 ? '' : n === total ? (total === 1 ? ' That building was built in 2012 or later, so it is under 15 years old, and AB 1482 does not apply to a building that new.' : ` All of this year’s ${total} were built in 2012 or later, so they are under 15 years old, and AB 1482 does not apply to buildings that new.`) : ` ${yf.numWord(n)} of this year’s ${total} ${n === 1 ? 'was' : 'were'} built in 2012 or later, so ${n === 1 ? 'it is' : 'they are'} under 15 years old, and AB 1482 does not apply to a building that new.`;

	// What the 100-plus unit sales did to the totals.
	const largeText = noLarge
		? `We report buildings of 100 or more units separately, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. In ${N} there were no sales of buildings with 100 or more units in either year through November, so the numbers above cover the whole market for apartment buildings of 5 or more units.`
		: `We report buildings of 100 or more units separately from the numbers above, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. For context, ${N} had ${D.large.now.sales === 0 ? 'no' : D.large.now.sales} sale${D.large.now.sales === 1 ? '' : 's'} of buildings with 100 or more units this year through November${D.large.now.sales ? `, totaling ${m1(D.large.now.volume)}` : ''}, compared with ${D.large.last.sales === 0 ? 'none' : `${D.large.last.sales} sale${D.large.last.sales === 1 ? '' : 's'} totaling ${m1(D.large.last.volume)}`} a year earlier. Including them, total ${N} apartment dollar volume ${allVol.now >= allVol.last * 3 ? `was about ${Math.round(allVol.now / allVol.last)} times last year’s` : allVol.now >= allVol.last ? `was up about ${yf.pctAbs(allVol.last, allVol.now)}` : `was down about ${yf.pctAbs(allVol.last, allVol.now)}`}, from ${m1(allVol.last)} to ${m1(allVol.now)}.`;

	// Cap rate vs price per unit for rent-controlled buildings, in words an owner can use.
	const ppuClause = rsoPpuMove >= 1 ? 'price per unit rose' : rsoPpuMove <= -1 ? 'price per unit fell' : 'price per unit held steady';
	const capClause = capMove === 'rose' ? 'the cap rate rose' : capMove === 'fell' ? 'the cap rate fell' : 'the cap rate held steady';
	const capTail =
		capMove === 'rose'
			? 'so a price based on last year’s cap rate may need to be checked against this year’s.'
			: capMove === 'fell'
				? 'so check how your building compares with this year’s sales rather than last year’s.'
				: 'so last year’s pricing is still a fair starting point, though your building’s own rents and condition matter more than any median.';
	const meaning1 = `For ${rl.lead} ${N} buildings, ${ppuClause} and ${capClause} this year, ${capTail}`;

	const sections: Post['sections'] = [
		{
			heading: 'Key Takeaways',
			paragraphs: [
				`As of November 30, 2026: from January 1 through that date, ${B.all.sales} apartment buildings of 5 to 99 units sold in ${N}, against ${A.all.sales} in the same months of 2025 (${pc(A.all.sales, B.all.sales) === 0 ? 'flat' : yf.pct(A.all.sales, B.all.sales)}). The median price per unit for all buildings was ${yf.usd(B.all.ppu!)}, ${vs(A.all.ppu!, B.all.ppu!, yf.usd)}.`,
				`${rl.Word} buildings, those built before ${cut}, made up ${B.rso.sales} of this year’s ${B.all.sales} sales and fall under ${rl.law}. Their median price per unit ${mv(A.rso.ppu!, B.rso.ppu!, 'held steady')}${pc(A.rso.ppu!, B.rso.ppu!) === 0 ? ` at ${yf.usd(B.rso.ppu!)}` : `, to ${yf.usd(B.rso.ppu!)} from ${yf.usd(A.rso.ppu!)}`}.`,
				`Cap rates ${[capDir(A.all.cap!, B.all.cap!), capMove].sort().join() === 'fell,rose' ? 'were mixed' : capDir(A.all.cap!, B.all.cap!)}. The median cap rate was ${yf.capf(B.all.cap!)}${Math.abs(B.all.cap! - A.all.cap!) < 0.0005 ? '' : `, ${B.all.cap! > A.all.cap! ? 'up' : 'down'} ${capPts(A.all.cap!, B.all.cap!)} points from ${yf.capf(A.all.cap!)}`}, and ${yf.capf(B.rso.cap!)} for ${rl.word} buildings against ${yf.capf(A.rso.cap!)}. Units sold ${mv(A.all.units, B.all.units, 'held steady')} (${yf.n0(B.all.units)} against ${yf.n0(A.all.units)}), and dollar volume ${mvTo(A.all.volume, B.all.volume, m1)}, with the average building ${B.all.avgUnits! >= A.all.avgUnits! ? 'larger' : 'smaller'} (${B.all.avgUnits!.toFixed(1)} units against ${A.all.avgUnits!.toFixed(1)}).`,
				`Third quarter sales were ${cmpWord(q3.last.all.sales, q3.now.all.sales, 'higher than', 'lower than', 'about the same as')} a year earlier (${q3.now.all.sales} against ${q3.last.all.sales}), and October and November added ${D.quarters[3].sales26} against ${D.quarters[3].sales25} in the same two months of 2025. The newest months are still being reported, so treat this report as provisional.`,
				'Want to know where your building fits? Request a free [Broker Opinion of Value](/contact/?intent=bov).',
			],
		},
		{
			heading: `${N}, Year to Date`,
			paragraphs: [
				`Through the end of November, the ${N} market for buildings of 5 to 99 units looks like this compared with the same eleven months of 2025. ${c.areaDef} We leave out the largest buildings, which we explain further down.`,
			],
		},
		{
			heading: `Where ${N} Buildings Sold`,
			paragraphs: [
				`Medians hide the spread, so here is every sale. ${rl.Word} buildings sold from ${yf.usd(A.rso.ppuMin!)} to ${yf.usd(A.rso.ppuMax!)} per unit in 2025 and from ${yf.usd(B.rso.ppuMin!)} to ${yf.usd(B.rso.ppuMax!)} in 2026. Their median ${pc(A.rso.ppu!, B.rso.ppu!) === 0 ? `was about flat at ${yf.usd(B.rso.ppu!)}` : `${pc(A.rso.ppu!, B.rso.ppu!) > 0 ? 'rose' : 'fell'} from ${yf.usd(A.rso.ppu!)} to ${yf.usd(B.rso.ppu!)}`}.`,
				`For comparison, the median for buildings built before 1978 across the whole City of Los Angeles was ${yf.usd(D.cityRsoMedianPpu.now)} this year, so ${N} ${rl.word} buildings sold for ${B.rso.ppu! > D.cityRsoMedianPpu.now ? 'more' : 'less'} per unit than the citywide median.${abEnough && B.ab.ppu! > B.rso.ppu! * 1.2 ? ' Newer buildings sold at higher prices per unit, which is why they sit toward the right edge of the chart.' : ''}`,
				...(c.soldExtra ?? []),
			],
		},
		{
			heading: R.groupsHeading,
			paragraphs: [
				RULE_TEXT[kind],
				`Most ${N} sales are ${rl.word} buildings: ${A.rso.sales} in 2025 and ${B.rso.sales} in 2026, against ${A.ab.sales} and ${B.ab.sales} built in ${cut} or later. ${rl.Word} dollar volume was ${m1(B.rso.volume)} against ${m1(A.rso.volume)}, and the median price per unit ${A.rso.ppu === B.rso.ppu ? `was ${yf.usd(B.rso.ppu!)}, unchanged from 2025` : `${pc(A.rso.ppu!, B.rso.ppu!) === 0 ? 'was about flat at' : pc(A.rso.ppu!, B.rso.ppu!) > 0 ? 'rose to' : 'fell to'} ${yf.usd(B.rso.ppu!)}, against ${yf.usd(A.rso.ppu!)}`}. The median cap rate was ${yf.capf(B.rso.cap!)} against ${yf.capf(A.rso.cap!)}.`,
				abEnough
					? `Buildings built in ${cut} or later are a small and mixed group, so we show sales, units and dollar volume but not a median price. They had ${B.ab.sales} sales for ${m1(B.ab.volume)} this year, against ${A.ab.sales} sales for ${m1(A.ab.volume)}.${newBuild(D.abNewBuild.now, B.ab.sales)} Our sales data records only the year a building was built, so buildings built in ${cut} or later count in this group either way.`
					: `Buildings built in ${cut} or later were too few to compare fairly: ${B.ab.sales === 0 ? 'none' : B.ab.sales} sold this year against ${A.ab.sales === 0 ? 'none' : A.ab.sales} in 2025. We show the count rather than a median price or cap rate, because one or two buildings would stand in for the whole group.${newBuild(D.abNewBuild.now, B.ab.sales)} Our sales data records only the year a building was built, so buildings built in ${cut} or later count in this group either way.`,
			],
		},
		{
			heading: 'Q3 2026 vs. Q3 2025',
			paragraphs: [
				`July through September was ${cmpWord(q3.last.all.sales, q3.now.all.sales, 'busier than', 'slower than', 'about as busy as')} the same months of 2025: ${q3.now.all.sales} sales against ${q3.last.all.sales}. Dollar volume was ${m1(q3.now.all.volume)} against ${m1(q3.last.all.volume)}, and the average building was ${q3.now.all.avgUnits! >= q3.last.all.avgUnits! ? 'larger' : 'smaller'}, ${q3.now.all.avgUnits!.toFixed(1)} units against ${q3.last.all.avgUnits!.toFixed(1)}. The median price per unit was ${yf.usd(q3.now.all.ppu!)} against ${yf.usd(q3.last.all.ppu!)}.`,
				`These are small samples. With ${q3.last.all.sales} sales in Q3 2025, one deal can move a median. ${q3.last.rso.sales >= 3 && q3.now.rso.sales >= 3 ? `For ${rl.word} buildings alone, the median was ${yf.usd(q3.now.rso.ppu!)} against ${yf.usd(q3.last.rso.ppu!)}.` : `${(q3.last.rso.sales < 3 ? q3.last.rso.sales : q3.now.rso.sales) === 0 ? 'None' : `Only ${q3.last.rso.sales < 3 ? q3.last.rso.sales : q3.now.rso.sales}`} of the Q3 ${q3.last.rso.sales < 3 ? 2025 : 2026} sales ${(q3.last.rso.sales < 3 ? q3.last.rso.sales : q3.now.rso.sales) === 1 ? 'was a' : 'were'} ${rl.word} building${(q3.last.rso.sales < 3 ? q3.last.rso.sales : q3.now.rso.sales) === 1 ? '' : 's'}, too few for a fair median, so read the change in the all-buildings median with care.`} ${q3.last.all.capN < 8 ? `Only ${q3.last.all.capN} Q3 2025 sales reported a cap rate, so read that change with care.` : ''}`.trim(),
			],
		},
		{
			heading: `${N} Sales by Quarter`,
			paragraphs: [
				`${N} ${cmpWord(H1.last, H1.now, 'ran ahead of last year', 'ran behind last year', 'tracked last year')} through the first half, with ${H1.now} sales from January through June against ${H1.last}. The third quarter had ${D.quarters[2].sales26} sales against ${D.quarters[2].sales25}, while October and November added ${D.quarters[3].sales26} against ${D.quarters[3].sales25} for the same two months of 2025. Late-reported sales may still change the fall.`,
			],
		},
		{
			heading: 'What About Buildings of 100 or More Units?',
			paragraphs: [largeText],
		},
		{
			heading: 'Why These Numbers Are Provisional',
			paragraphs: [
				`Sales keep getting added to CoStar’s records after they close, so the newest months look light at first. The 2026 counts, especially for the fall, are likely to rise. We updated this report on December 4, 2026, and will refresh it again as more sales are reported. For the countywide picture, see our [LA apartment market update for 2026 vs 2025](/insights/la-apartment-market-update-2026-vs-2025-ytd/), and for another market, our [${c.neighbor.label} report](/insights/${c.neighbor.slug}/).`,
			],
		},
		{
			heading: `What This Means If You Own ${/^[AEIOU]/.test(N) ? 'an' : 'a'} ${N} Building`,
			paragraphs: [
				`${meaning1} ${abEnough ? 'Newer buildings trade at a different level, so comparing your building with the right group matters.' : 'Newer buildings sell too rarely here to price from comparable sales alone, so they need a building-specific opinion.'} With about ${B.all.sales} sales a year in 5 to 99 units, a few deals can move any number here, so a building-specific opinion is worth more than a neighborhood median.`,
				'A free [Broker Opinion of Value](/contact/?intent=bov) shows where your building fits today, and our free [value calculator](/property-value/) gives a quick range. This article is general information, not legal, tax or appraisal advice.',
			],
		},
		{
			heading: 'About the Data',
			paragraphs: [
				`These figures come from CoStar sales data for apartment buildings of 5 to 99 units in ${R.source}, sold from January 1 through November 30 of each year, and for July 1 through September 30 in the Q3 comparison. We leave out sales whose price is marked approximate or allocated, and count repeated records once. Each building is counted as its own sale, including buildings that sold together in a portfolio. Medians are used for price and cap rate, and a cap rate is included only when CoStar reports one. This report is provisional: it covers sales dated through November 30, 2026 that CoStar had reported by December 4, 2026.`,
			],
		},
		{
			heading: 'Sources',
			paragraphs: [...SOURCES[kind], `CoStar sales data, ${R.source}, through November 30, 2026`],
		},
	];

	const alt = `Graphic: ${c.imageHook} ${N} apartment buildings of 5 to 99 units: ${B.all.sales} sales against ${A.all.sales}, a median of ${yf.usd(B.rso.ppu!)} per unit for ${rl.word} buildings against ${yf.usd(A.rso.ppu!)}, and a median cap rate of ${yf.capf(B.all.cap!)} against ${yf.capf(A.all.cap!)}. Provisional, January 1 to November 30, 2026.`;
	const title = `${N} Apartment Market: 2026 vs 2025 Through November 30`;
	const seoLong = `${N} Apartment Market 2026 vs 2025, Through Nov. 30`;
	const post: Post = {
		slug,
		author: 'troy-lucero',
		reportArea: c.area,
		highlights: reportHighlights(D, kind),
		title,
		seoTitle: seoLong.length <= 60 ? seoLong : `${N} Apartment Market 2026 vs 2025`,
		description: `${N} apartment sales, January 1 to November 30, 2026 vs 2025: ${B.all.sales} sales, ${rl.adj} price per unit ${yf.usd(B.rso.ppu!)}, cap rates, split by rent rules.`,
		date: '2026-12-01',
		updated: REPORTS_CHANGED_DEC7.includes(`/insights/${slug}/`) ? '2026-12-07' : '2026-12-04',
		toc: true,
		image: { src: `/images/insights/${slug}.webp`, alt, width: 1200, height: 900 },
		sections,
	};

	// ---- FAQ ----
	const rentQ =
		kind === 'la'
			? {
					q: `How many ${N} apartment buildings are rent-controlled?`,
					a: `${B.rso.sales / B.all.sales >= 0.9 ? 'Nearly all' : 'Most'} of the ones that sell. ${B.rso.sales} of ${B.all.sales} ${N} sales in 2026 were buildings built before 1978, which are generally covered by the City of Los Angeles Rent Stabilization Ordinance. The other ${B.ab.sales === 1 ? 'one was' : `${B.ab.sales} were`} built in 1978 or later${D.abNewBuild.now ? `, and ${D.abNewBuild.now} of those ${D.abNewBuild.now === 1 ? 'was' : 'were'} under 15 years old, so AB 1482 does not apply ${D.abNewBuild.now === 1 ? 'to it' : 'to them'}` : ''}. See our [RSO guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and [AB 1482 guide](/insights/ab-1482-rent-cap-2026/).`,
				}
			: kind === 'lb'
				? {
						q: 'Does rent control apply to apartment buildings in Long Beach?',
						a: `Not locally. Long Beach has no rent cap of its own, so the statewide AB 1482 limit applies to covered buildings (8.7% for increases effective on or after August 1, 2026 in the Los Angeles region), and buildings less than 15 years old are generally exempt. Long Beach does have its own just cause ordinance, Chapter 8.99, with set relocation payments for no-fault terminations. The City of Los Angeles rent control ordinance does not apply. ${B.rso.sales} of ${B.all.sales} Long Beach sales in 2026 were buildings built before 1978. We use that line only so the figures compare with our other reports, because it is not a legal line in Long Beach. See our [Long Beach page](/submarkets/long-beach/) and [AB 1482 guide](/insights/ab-1482-rent-cap-2026/).`,
					}
			: kind === 'sm'
				? {
						q: 'Does rent control apply to apartment buildings in Santa Monica?',
						a: `Yes, under Santa Monica’s own rent control law, not the City of Los Angeles rules. Buildings built before 1979 are covered, and the Rent Control Board sets a yearly General Adjustment (2.6% with a $70 limit from September 1, 2026). ${B.rso.sales} of ${B.all.sales} Santa Monica sales in 2026 were buildings built before 1979. The other ${B.ab.sales} were built in 1979 or later, outside the city’s rent limits, although the statewide AB 1482 cap generally applies once a building is 15 years old. Confirm your building’s status with the city. See our [Santa Monica page](/submarkets/santa-monica/).`,
					}
				: {
						q: 'Does rent control apply to apartment buildings in Pasadena?',
						a: `Yes, under Pasadena’s own rent stabilization law (Measure H, approved in December 2022), not the City of Los Angeles rules. It covers multi-unit rental buildings built before February 1, 1995, with a yearly cap of 2.50% for October 1, 2026 through September 30, 2027, and owners register covered units every year. ${B.rso.sales} of ${B.all.sales} Pasadena sales in 2026 were buildings built before 1995. Newer buildings generally fall under the statewide AB 1482 cap. See our [Pasadena page](/submarkets/pasadena/).`,
					};

	const faqs: PostFaq[] = [
		{
			q: `How much do apartment buildings sell for in ${N} in 2026?`,
			a: `Through November 30, the median price per unit for ${N} apartment buildings of 5 to 99 units was ${yf.usd(B.all.ppu!)}, against ${yf.usd(A.all.ppu!)} in the same months of 2025, according to CoStar. For ${rl.word} buildings it was ${yf.usd(B.rso.ppu!)}, ${pc(A.rso.ppu!, B.rso.ppu!) === 0 ? 'about flat' : `${pc(A.rso.ppu!, B.rso.ppu!) > 0 ? 'up' : 'down'} ${Math.abs(pc(A.rso.ppu!, B.rso.ppu!))}%`}. ${B.all.sales} buildings sold, against ${A.all.sales}. The figures are provisional because recent months are still being reported.`,
		},
		{
			q: `Are ${N} apartment prices going up or down?`,
			a: `It depends on the building. The median price per unit for all ${N} buildings of 5 to 99 units ${mv(A.all.ppu!, B.all.ppu!, 'was about flat')}, and for ${rl.word} buildings it ${mv(A.rso.ppu!, B.rso.ppu!, 'was about flat')}. Dollar volume ${mvTo(A.all.volume, B.all.volume, m1)}, with ${B.all.sales} sales against ${A.all.sales} and the average building ${B.all.avgUnits! >= A.all.avgUnits! ? 'larger' : 'smaller'} (${B.all.avgUnits!.toFixed(1)} units against ${A.all.avgUnits!.toFixed(1)}).`,
		},
		{
			q: `What is the cap rate for apartment buildings in ${N}?`,
			a: `The median cap rate for ${N} buildings of 5 to 99 units was ${yf.capf(B.all.cap!)} from January 1 through November 30, 2026, based on ${B.all.capN} sales that reported one, against ${yf.capf(A.all.cap!)} in the same months of 2025 (${A.all.capN} sales). For ${rl.word} buildings it was ${yf.capf(B.rso.cap!)} against ${yf.capf(A.rso.cap!)}. A cap rate is included only when CoStar reports it, and your building can sit above or below the median.`,
		},
		rentQ,
		{
			q: `How far below asking price do ${N} apartment buildings sell?`,
			a: `Among the ${B.all.askN} ${N} sales in 2026 with both an asking and a sale price, the median building sold for ${(B.all.ask! * 100).toFixed(1)}% of asking, against ${(A.all.ask! * 100).toFixed(1)}% in 2025 (${A.all.askN} sales). For ${rl.word} buildings it was ${(B.rso.ask! * 100).toFixed(1)}%. These are small samples, so use them as a rough guide rather than a rule.`,
		},
		{
			q: `How did ${N} apartment sales do in Q3 2026 compared with Q3 2025?`,
			a: `${cmpWord(q3.last.all.sales, q3.now.all.sales, 'There were more sales', 'There were fewer sales', 'About the same')}. ${N} had ${q3.now.all.sales} sales of 5 to 99 unit buildings from July through September 2026, against ${q3.last.all.sales} a year earlier, and dollar volume was ${m1(q3.now.all.volume)} against ${m1(q3.last.all.volume)}. The median price per unit was ${yf.usd(q3.now.all.ppu!)} against ${yf.usd(q3.last.all.ppu!)}. These are small samples, so one deal can move a median.`,
		},
		{
			q: `Does this ${N} report include buildings of 100 or more units?`,
			a: noLarge
				? `Not in the main numbers, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. In ${N} there were no sales of 100-plus unit buildings in either year through November, so nothing is left out. We are glad to value buildings of any size: request a free [Broker Opinion of Value](/contact/?intent=bov).`
				: `Not in the main numbers, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. ${N} had ${D.large.now.sales === 0 ? 'no' : D.large.now.sales} sale${D.large.now.sales === 1 ? '' : 's'} of 100-plus unit buildings this year through November${D.large.now.sales ? `, totaling ${m1(D.large.now.volume)}` : ''}, against ${D.large.last.sales === 0 ? 'none' : `${D.large.last.sales} totaling ${m1(D.large.last.volume)}`} a year earlier. We are glad to value buildings of any size: request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: `How much is my ${N} apartment building worth?`,
			a: `A quick starting point is our free [property value calculator](/property-value/), which gives an instant range from your building’s details and recent sales. For reference, ${N} buildings of 5 to 99 units sold at a median of ${yf.usd(B.all.ppu!)} per unit from January 1 through November 30, 2026, and ${rl.word} buildings at ${yf.usd(B.rso.ppu!)}. Your building can sit above or below that depending on its rents, condition and unit mix, so for a number tied to your own income and expenses, request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: `How current is this ${N} data, and when will it be updated?`,
			a: 'The sales run through November 30, 2026. The report was published December 1, 2026 and updated December 4, 2026 with the sales CoStar had added since. It is still provisional because sales keep being added to CoStar’s records after they close, so we will refresh it again as more are reported and show the date of the update.',
		},
	];

	return { post, faqs, related: [c.neighbor.slug, 'la-apartment-market-update-2026-vs-2025-ytd', ...c.related] };
}

// imageHook is the headline on each cover graphic; re-read it after the data is refreshed, because it states what the numbers did.
const built = [
	build({
		area: 'west-la',
		D: WEST_LA_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/west-la/',
		areaDef: 'West LA here means the City of Los Angeles ZIP codes 90024 (Westwood), 90025 and 90064 (West Los Angeles), 90034 (Palms) and 90066 (Mar Vista), the same area as our [West LA page](/submarkets/west-la/). Brentwood has its own page, and Santa Monica and Culver City are separate cities, so they are left out.',
		imageHook: 'West LA sales rose and rent-controlled prices per unit fell.',
		neighbor: { slug: 'santa-monica-apartment-market-report', label: 'Santa Monica' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'south-la',
		D: SOUTH_LA_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/south-la/',
		areaDef: 'South LA here means the CoStar South Central LA and Crenshaw submarkets inside the City of Los Angeles, the same area as our [South LA page](/submarkets/south-la/).',
		imageHook: 'South LA sales doubled and prices per unit fell.',
		neighbor: { slug: 'koreatown-apartment-market-report', label: 'Koreatown' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
		soldExtra: [
			'Two things help explain the jump in sales. Four of this year’s South LA sales were buildings (105 units, $13.6M) that sold on one day in November from one seller to one buyer, which looks like part of a single portfolio, and CoStar records each building as its own sale, so they add four to the count. Without them there were 54 sales, still well above last year’s 29, and the median price per unit was $146,354 against $143,499 with them. One other seller also sold eight buildings between January and June. The rise is real, but part of it comes from owners selling several buildings at once.',
		],
	}),
	build({
		area: 'north-hollywood',
		D: NORTH_HOLLYWOOD_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/north-hollywood/',
		areaDef: 'North Hollywood here means the CoStar North Hollywood submarket inside the City of Los Angeles, the same area as our [North Hollywood page](/submarkets/north-hollywood/).',
		imageHook: 'North Hollywood sold more older buildings at steady prices.',
		neighbor: { slug: 'van-nuys-apartment-market-report', label: 'Van Nuys' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'van-nuys',
		D: VAN_NUYS_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/van-nuys/',
		areaDef: 'Van Nuys here means the CoStar Van Nuys submarket inside the City of Los Angeles, the same area as our [Van Nuys page](/submarkets/van-nuys/).',
		imageHook: 'Van Nuys had fewer sales, higher prices per unit and two large deals.',
		neighbor: { slug: 'north-hollywood-apartment-market-report', label: 'North Hollywood' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'santa-monica',
		D: SANTA_MONICA_REPORT as unknown as ReportData,
		kind: 'sm',
		pageHref: '/submarkets/santa-monica/',
		areaDef: 'Santa Monica here means every sale CoStar lists in the city of Santa Monica, the same area as our [Santa Monica page](/submarkets/santa-monica/). It is a separate city with its own rent control law, so the split below follows Santa Monica’s rules, not the City of Los Angeles ordinance.',
		imageHook: 'Santa Monica sold about as many buildings, for more money.',
		neighbor: { slug: 'west-la-apartment-market-report', label: 'West LA' },
		related: ['ab-1482-rent-cap-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	}),
	build({
		area: 'pasadena',
		D: PASADENA_REPORT as unknown as ReportData,
		kind: 'pas',
		pageHref: '/submarkets/pasadena/',
		areaDef: 'Pasadena here means every sale CoStar lists in the city of Pasadena (South Pasadena and Altadena are not included), the same area as our [Pasadena page](/submarkets/pasadena/). It is a separate city with its own rent stabilization law, so the split below follows Pasadena’s rules, not the City of Los Angeles ordinance.',
		imageHook: 'Pasadena sold more buildings at lower prices per unit.',
		neighbor: { slug: 'hollywood-apartment-market-report', label: 'Hollywood' },
		related: ['ab-1482-rent-cap-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	}),
	build({
		area: 'east-hollywood',
		D: EAST_HOLLYWOOD_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/east-hollywood/',
		areaDef: "East Hollywood here means the CoStar East Hollywood, Little Armenia and Thai Town submarkets inside the City of Los Angeles, the same area as our [East Hollywood page](/submarkets/east-hollywood/).",
		imageHook: "East Hollywood sales rose 71% and rent-controlled prices fell 19%.",
		neighbor: { slug: 'hollywood-apartment-market-report', label: 'Hollywood' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'silver-lake',
		D: SILVER_LAKE_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/silver-lake/',
		areaDef: "Silver Lake here means the CoStar Silver Lake submarket inside the City of Los Angeles, the same area as our [Silver Lake page](/submarkets/silver-lake/).",
		imageHook: "Silver Lake sales rose 67% and rent-controlled prices rose 22%.",
		neighbor: { slug: 'east-hollywood-apartment-market-report', label: 'East Hollywood' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
		soldExtra: [
			"Silver Lake is a small market for buildings of 5 to 99 units, with 9 sales last year and 15 this year, so one or two deals can move a median. Treat the changes above as a sketch of where prices sit, not a trend, and use the price range for each sale to see where a particular building would fall.",
		],
	}),
	build({
		area: 'mid-wilshire',
		D: MID_WILSHIRE_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/mid-wilshire/',
		areaDef: "Mid-Wilshire here means the CoStar Miracle Mile submarket inside the City of Los Angeles, the same area as our [Mid-Wilshire page](/submarkets/mid-wilshire/).",
		imageHook: "Mid-Wilshire sales held steady and rent-controlled prices fell 17%.",
		neighbor: { slug: 'koreatown-apartment-market-report', label: 'Koreatown' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
		soldExtra: [
			"Mid-Wilshire is a small market for buildings of 5 to 99 units, with 9 sales in each year, so one or two deals can move a median. Treat the changes above as a sketch of where prices sit, not a trend, and use the price range for each sale to see where a particular building would fall.",
		],
	}),
	build({
		area: 'sherman-oaks',
		D: SHERMAN_OAKS_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/sherman-oaks/',
		areaDef: "Sherman Oaks here means the CoStar Sherman Oaks submarket inside the City of Los Angeles, the same area as our [Sherman Oaks page](/submarkets/sherman-oaks/).",
		imageHook: "Sherman Oaks sales fell 34% and rent-controlled prices rose 13%.",
		neighbor: { slug: 'van-nuys-apartment-market-report', label: 'Van Nuys' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'macarthur-park-pico-union',
		D: MACARTHUR_PARK_PICO_UNION_REPORT as unknown as ReportData,
		kind: 'la',
		pageHref: '/submarkets/westlake/',
		areaDef: 'MacArthur Park and Pico-Union here means the CoStar MacArthur Park, Westlake North and Pico-Union submarkets inside the City of Los Angeles, the area covered by our [Westlake (MacArthur Park) page](/submarkets/westlake/) and our [Pico-Union page](/submarkets/pico-union/). Pico-Union alone and MacArthur Park alone each had too few sales to report on their own, so we combine them.',
		imageHook: 'MacArthur Park and Pico-Union sales fell 19% and rent-controlled prices rose 3%.',
		neighbor: { slug: 'koreatown-apartment-market-report', label: 'Koreatown' },
		related: ['la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	}),
	build({
		area: 'long-beach',
		D: LONG_BEACH_REPORT as unknown as ReportData,
		kind: 'lb',
		pageHref: '/submarkets/long-beach/',
		areaDef: "Long Beach here means every sale CoStar lists in the city of Long Beach, the same area as our [Long Beach page](/submarkets/long-beach/). It is a separate city, so the City of Los Angeles rent control ordinance and Measure ULA do not apply.",
		imageHook: "Long Beach sales rose 2% and pre-1978 prices fell 6%.",
		neighbor: { slug: 'pasadena-apartment-market-report', label: 'Pasadena' },
		related: ['ab-1482-rent-cap-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	}),
];

export const submarketReportPosts: Post[] = built.map((b) => b.post);
export const submarketReportFaqs: Record<string, PostFaq[]> = Object.fromEntries(built.map((b) => [b.post.slug, b.faqs]));
export const submarketReportRelated: Record<string, string[]> = Object.fromEntries(built.map((b) => [b.post.slug, b.related]));
