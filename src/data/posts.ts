import { RENT_EMERGENCY_NOTE, RENT_EMERGENCY_SHORT } from './emergencyRentNote';
import type { ReportArea } from './submarketReportAreas';
import { newsPosts, newsRelated, newsFaqs } from './postsNews';
import { ulaPosts, ulaRelated } from './postsNewsUla';
import { vacancyPosts, vacancyRelated, vacancyFaqs } from './postsVacancy';
import { ownerGuidePosts, ownerGuideRelated, ownerGuideFaqs } from './postsOwnerGuides';
import { submarketReportPosts, submarketReportFaqs, submarketReportRelated, reportHighlights } from './submarketReportArticles';
// Insights / blog posts. Add entries here as content is written — src/pages/insights/[slug].astro
// renders each one automatically. Good remaining topics per the project brief: RSO updates,
// Measure ULA, long-tail submarket + process keywords.

// Numbers in the quarterly market update article come from src/data/marketUpdate.ts, which
// scripts/market-update.mjs generates from the CoStar export, so the text, tables, and FAQs stay in step.
import { MARKET_UPDATE as MU } from './marketUpdate';
// The monthly report (October 2026) reads src/data/marketReportOct2026.ts, generated the same way from the CoStar export, plus the
// Treasury and CoStar market-report figures in src/data/marketReportOct2026Context.ts.
import { MARKET_REPORT_OCT_2026 as OCT } from './marketReportOct2026';
import { TREASURY, COSTAR_OCT_2026, HOOD_PPU_OCT_2026 } from './marketReportOct2026Context';
import { SALES_STATS } from './valuationAssumptions';
import { listings } from './listings';
// The year-to-date market update (2026 vs 2025) reads src/data/marketYtd.ts, which scripts/market-ytd.mjs generates from the CoStar sales
// workbook, so its text, charts, and FAQs stay in step. Number formats are shared with its charts (src/lib/marketYtdFormat.ts).
import { MARKET_YTD as YTD } from './marketYtd';
import * as yf from '../lib/marketYtdFormat';
const muMoney = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const muPct = (n: number) => `${n.toFixed(2)}%`;
const muBillion = (millions: number) => `$${(Math.round(millions / 10) / 100).toFixed(2)} billion`;
// Gap between the median cap rate on older buildings and the 10-year Treasury's average yield, in percentage points, for month m (1 to 10).
const octSpread = (m: number) => (OCT.months[m - 1].olderCapRateMedian - TREASURY.monthlyAverage[m]).toFixed(1);
// Neighborhood figures quoted in several articles come from the sales data in valuationAssumptions.ts, so they follow each refresh.
const hoodRso = (slug: string) => SALES_STATS[slug].rso;
const hoodPpu = (slug: string) => muMoney(hoodRso(slug).pricePerUnit!.median);
const hoodPsf = (slug: string) => `$${hoodRso(slug).pricePerSf!.median}`;
const hoodCap = (slug: string) => `${(hoodRso(slug).capRate!.low * 100).toFixed(2)}% to ${(hoodRso(slug).capRate!.high * 100).toFixed(2)}%`;
// 3815 Don Tomaso Dr is quoted in the cap rate and GRM guide; read its price, GRM, and cap rate from the listing so the text follows price changes.
const donTomaso = listings.find((l) => l.slug === '3815-don-tomaso-dr-los-angeles-ca-90008')!;
const ytdA = YTD.last;
const ytdB = YTD.now;
const ytdSum = (key: 'sales25' | 'sales26', from: number, to: number) => YTD.monthly.filter((m) => m.month >= from && m.month <= to).reduce((s, m) => s + m[key], 0);
const ytdH1 = { last: ytdSum('sales25', 1, 6), now: ytdSum('sales26', 1, 6) };
const ytdH2 = { last: ytdSum('sales25', 7, 12), now: ytdSum('sales26', 7, 12) };
const ytdAllVol = { last: ytdA.all.volume + YTD.large.last.volume, now: ytdB.all.volume + YTD.large.now.volume };
const ytdLateGain = Math.round((YTD.late.after / YTD.late.before - 1) * 100);
// The Koreatown market report reads src/data/submarketReportKoreatown.ts (aggregates only), shown by src/components/KoreatownCharts.astro.
import { KOREATOWN_REPORT as KT } from './submarketReportKoreatown';
const ktA = KT.last, ktB = KT.now;
const ktm = (x: number) => '$' + (x / 1e6).toFixed(1) + 'M'; // one decimal, so the text matches the charts
const ktH1 = { last: KT.quarters[0].sales25 + KT.quarters[1].sales25, now: KT.quarters[0].sales26 + KT.quarters[1].sales26 };
const ktAllVol = { last: ktA.all.volume + KT.large.last.volume, now: ktB.all.volume + KT.large.now.volume };
// The Hollywood market report reads src/data/submarketReportHollywood.ts, built the same way.
import { HOLLYWOOD_REPORT as HW } from './submarketReportHollywood';
const hwA = HW.last, hwB = HW.now;
const hwm = (x: number) => '$' + (x / 1e6).toFixed(1) + 'M';
const hwH1 = { last: HW.quarters[0].sales25 + HW.quarters[1].sales25, now: HW.quarters[0].sales26 + HW.quarters[1].sales26 };
const hwAllVol = { last: hwA.all.volume + HW.large.last.volume, now: hwB.all.volume + HW.large.now.volume };
const hwCapPts = (x: number, y: number) => Math.abs(yf.capDiff(x, y)).toFixed(2);
const muDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export type Post = {
	slug: string;
	title: string;
	seoTitle?: string; // shorter <title> tag (aim for 60 chars or fewer); falls back to `title`
	description: string; // also used as the meta description, so keep it to ~155 characters
	date: string; // ISO date
updated?: string; // ISO date of the last substantive update; shown under the title and sent to Google as dateModified
	// Shows a linked "In this article" list under the header image.
	toc?: boolean;
	// "The Highlights" box at the top of the article: 3 to 4 short bullets that sum it up. Every new article gets one.
	highlights?: string[];
	takeBoxes?: boolean; // show "What We Think It Means" paragraphs as a shaded opinion box
	// Named byline under the title, also sent to Google as the article author.
	author?: 'troy-lucero';
	// Set on submarket market reports so the article shows that area's charts (see src/components/SubmarketReportCharts.astro).
	reportArea?: ReportArea;
	image?: { src: string; alt: string; width: number; height: number }; // optional graphic shown under the date and used for social sharing
	sections: { heading: string; paragraphs: string[]; visualsFirst?: boolean }[]; // visualsFirst puts the graphics above the text
};

const allPosts: Post[] = [
	...newsPosts,
	...vacancyPosts,
	...ulaPosts,
	...ownerGuidePosts,
	...submarketReportPosts, // West LA, South LA, North Hollywood, Van Nuys, Santa Monica, Pasadena market reports
	{
		slug: 'hollywood-apartment-market-report',
		author: 'troy-lucero',
		reportArea: 'hollywood',
		highlights: reportHighlights(HW, 'la'),
		updated: '2026-12-04',
		title: 'Hollywood Apartment Market: 2026 vs 2025 Through November 30',
		seoTitle: 'Hollywood Apartment Market 2026 vs 2025, Through Nov. 30',
		description: `Hollywood apartment sales, January 1 to November 30, 2026 vs 2025: ${hwB.all.sales} sales, rent-controlled price per unit ${yf.usd(hwB.rso.ppu!)}, cap rates, split by rent control and AB 1482.`,
		date: '2026-12-01',
		toc: true,
		image: {
			src: '/images/insights/hollywood-apartment-market-report.webp',
			alt: `Graphic: Hollywood sales slipped and rent-controlled prices rose. Hollywood apartment buildings of 5 to 99 units: ${hwB.all.sales} sales against ${hwA.all.sales}, a rent-controlled median of ${yf.usd(hwB.rso.ppu!)} per unit against ${yf.usd(hwA.rso.ppu!)}, and a median cap rate of ${yf.capf(hwB.all.cap!)} against ${yf.capf(hwA.all.cap!)}. Provisional, January 1 to November 30, 2026.`,
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					`As of November 30, 2026: from January 1 through that date, ${hwB.all.sales} apartment buildings of 5 to 99 units sold in Hollywood, against ${hwA.all.sales} in the same months of 2025 (${yf.pct(hwA.all.sales, hwB.all.sales)}). The median price per unit for all buildings was ${yf.usd(hwB.all.ppu!)}, about flat from ${yf.usd(hwA.all.ppu!)}.`,
					`Rent-controlled buildings, those built before 1978, did better: their median price per unit rose ${yf.pctAbs(hwA.rso.ppu!, hwB.rso.ppu!)}, to ${yf.usd(hwB.rso.ppu!)} from ${yf.usd(hwA.rso.ppu!)}. ${hwB.rso.sales} of this year’s ${hwB.all.sales} sales were rent-controlled buildings, which fall under the City of Los Angeles rent control ordinance.`,
					`Cap rates rose. The median cap rate was ${yf.capf(hwB.all.cap!)}, up ${hwCapPts(hwA.all.cap!, hwB.all.cap!)} points from ${yf.capf(hwA.all.cap!)}, and ${yf.capf(hwB.rso.cap!)} for rent-controlled buildings against ${yf.capf(hwA.rso.cap!)}. Fewer units changed hands (${yf.n0(hwB.all.units)} against ${yf.n0(hwA.all.units)}), but dollar volume rose ${yf.pctAbs(hwA.all.volume, hwB.all.volume)}, to ${hwm(hwB.all.volume)}, because of a few larger, newer buildings.`,
					`Third quarter sales were higher than a year earlier (${HW.q3Now.all.sales} against ${HW.q3Last.all.sales}), while October and November have been quieter so far. The newest months are still being reported, so treat this report as provisional.`,
					'Want to know where your building fits? Request a free [Broker Opinion of Value](/contact/?intent=bov).',
				],
			},
			{
				heading: 'Hollywood, Year to Date',
				paragraphs: [
					`Through the end of November, the Hollywood market for buildings of 5 to 99 units looks like this compared with the same eleven months of 2025. Hollywood here means the CoStar Hollywood submarket inside the City of Los Angeles, the same area as our [Hollywood page](/submarkets/hollywood/). We leave out the largest buildings, which we explain further down.`,
				],
			},
			{
				heading: 'Where Hollywood Buildings Sold',
				paragraphs: [
					`Medians hide the spread, so here is every sale. Rent-controlled buildings sold from ${yf.usd(hwA.rso.ppuMin!)} to ${yf.usd(hwA.rso.ppuMax!)} per unit in 2025 and from ${yf.usd(hwB.rso.ppuMin!)} to ${yf.usd(hwB.rso.ppuMax!)} in 2026. Their median rose from ${yf.usd(hwA.rso.ppu!)} to ${yf.usd(hwB.rso.ppu!)}.`,
					`For comparison, the median for rent-controlled buildings across the whole City of Los Angeles was ${yf.usd(HW.cityRsoMedianPpu.now)} this year, so Hollywood rent-controlled buildings sold for more per unit than the citywide median. Newer buildings sold at much higher prices per unit, which is why they sit at the right edge of the chart.`,
				],
			},
			{
				heading: 'Rent Control vs. AB 1482 in Hollywood',
				paragraphs: [
					'Which rent rules cover a building changes what it can earn, so we split sales by those rules. In the City of Los Angeles, buildings first built on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance (RSO). The Los Angeles Housing Department publishes a 3% yearly increase limit for July 1, 2026 through June 30, 2027. Newer buildings fall under the statewide AB 1482 cap, which is 8.7% in the Los Angeles area for increases effective on or after August 1, 2026. Our guides to the [2026 RSO rent increase](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) explain both.',
					`Most Hollywood sales are rent-controlled buildings: ${hwA.rso.sales} in 2025 and ${hwB.rso.sales} in 2026, against ${hwA.ab.sales} and ${hwB.ab.sales} built in 1978 or later. Rent-controlled dollar volume was ${hwm(hwB.rso.volume)} against ${hwm(hwA.rso.volume)}, and the median price per unit rose to ${yf.usd(hwB.rso.ppu!)} from ${yf.usd(hwA.rso.ppu!)}. The median cap rate was ${yf.capf(hwB.rso.cap!)} against ${yf.capf(hwA.rso.cap!)}.`,
					`Buildings built in 1978 or later are a small and mixed group, so we show sales, units and dollar volume but not a median price. They had ${hwB.ab.sales} sales for ${hwm(hwB.ab.volume)} this year, against ${hwA.ab.sales} sales for ${hwm(hwA.ab.volume)}. ${hwB.ab.sales === HW.abNewBuild.now ? 'All' : yf.numWord(HW.abNewBuild.now)} of this year’s ${hwB.ab.sales} were built in 2012 or later, so they are under 15 years old, and AB 1482 does not apply to buildings that new. Our sales data records only the year a building was built, so buildings built in 1978 or later count in this group either way.`,
				],
			},
			{
				heading: 'Q3 2026 vs. Q3 2025',
				paragraphs: [
					`July through September was busier than the same months of 2025: ${HW.q3Now.all.sales} sales against ${HW.q3Last.all.sales}. Dollar volume was ${hwm(HW.q3Now.all.volume)} against ${hwm(HW.q3Last.all.volume)}, but the average building was much smaller, ${HW.q3Now.all.avgUnits!.toFixed(1)} units against ${HW.q3Last.all.avgUnits!.toFixed(1)}. The median price per unit was ${yf.usd(HW.q3Now.all.ppu!)} against ${yf.usd(HW.q3Last.all.ppu!)}.`,
					`These are small samples. With ${HW.q3Last.all.sales} sales in Q3 2025, one deal can move a median, and ${HW.q3Now.ab.sales} of this year’s ${HW.q3Now.all.sales} were newer buildings of about five units that sold for ${yf.usd(HW.q3Now.ab.ppuMin!)} to ${yf.usd(HW.q3Now.ab.ppuMax!)} per unit, which lifts the all-buildings median. For rent-controlled buildings alone, the median was ${yf.usd(HW.q3Now.rso.ppu!)} against ${yf.usd(HW.q3Last.rso.ppu!)}. Only ${HW.q3Last.all.capN} Q3 2025 sales reported a cap rate, so read that change with care.`,
				],
			},
			{
				heading: 'Hollywood Sales by Quarter',
				paragraphs: [
					`Hollywood tracked last year through the first half, with ${hwH1.now} sales from January through June against ${hwH1.last}. The third quarter was stronger, ${HW.quarters[2].sales26} sales against ${HW.quarters[2].sales25}, while October and November added ${HW.quarters[3].sales26} against ${HW.quarters[3].sales25} for the same two months of 2025. Late-reported sales may still change the fall.`,
				],
			},
			{
				heading: 'What About Buildings of 100 or More Units?',
				paragraphs: [
					`We report buildings of 100 or more units separately from the numbers above, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. For context, Hollywood had ${HW.large.now.sales} sales of buildings with 100 or more units this year through November, totaling ${hwm(HW.large.now.volume)}, compared with ${HW.large.last.sales} sales totaling ${hwm(HW.large.last.volume)} a year earlier. Including them, total Hollywood apartment dollar volume was down about ${yf.pctAbs(hwAllVol.last, hwAllVol.now)}, from ${hwm(hwAllVol.last)} to ${hwm(hwAllVol.now)}.`,
				],
			},
			{
				heading: 'Why These Numbers Are Provisional',
				paragraphs: [
					'Sales keep getting added to CoStar’s records after they close, so the newest months look light at first. The 2026 counts, especially for the fall, are likely to rise. We updated this report on December 4, 2026, and will refresh it again as more sales are reported. For the countywide picture, see our [LA apartment market update for 2026 vs 2025](/insights/la-apartment-market-update-2026-vs-2025-ytd/), and for a neighboring market, our [Koreatown report](/insights/koreatown-apartment-market-report/).',
				],
			},
			{
				heading: 'What This Means If You Own a Hollywood Building',
				paragraphs: [
					`For older, rent-controlled Hollywood buildings, price per unit and cap rate both moved up this year, so a price based on last year’s cap rate may need to be checked against this year’s. Newer buildings trade at a different level altogether, so comparing your building with the right group matters. With about ${hwB.all.sales} sales a year in 5 to 99 units, a few deals can move any number here, so a building-specific opinion is worth more than a neighborhood median.`,
					'A free [Broker Opinion of Value](/contact/?intent=bov) shows where your building fits today, and our free [value calculator](/property-value/) gives a quick range. This article is general information, not legal, tax or appraisal advice.',
				],
			},
			{
				heading: 'About the Data',
				paragraphs: [
					`These figures come from CoStar sales data for apartment buildings of 5 to 99 units in the Hollywood submarket, inside the City of Los Angeles, sold from January 1 through November 30 of each year, and for July 1 through September 30 in the Q3 comparison. We leave out sales whose price is marked approximate or allocated, and count repeated records once. Medians are used for price and cap rate, and a cap rate is included only when CoStar reports one. This report is provisional: it covers sales dated through November 30, 2026 that CoStar had reported by December 4, 2026.`,
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'CoStar sales data, Hollywood submarket, Los Angeles, through November 30, 2026',
				],
			},
		],
	},
	{
		slug: 'koreatown-apartment-market-report',
		author: 'troy-lucero',
		reportArea: 'koreatown',
		highlights: reportHighlights(KT, 'la'),
		updated: '2026-12-04',
		title: 'Koreatown Apartment Market: 2026 vs 2025 Through November 30',
		seoTitle: 'Koreatown Apartment Market 2026 vs 2025, Through Nov. 30',
		description: `Koreatown apartment sales, January 1 to November 30, 2026 vs 2025: price per unit ${yf.usd(ktB.all.ppu!)}, ${ktB.all.sales} sales, smaller buildings, split by rent control and AB 1482.`,
		date: '2026-12-01',
		toc: true,
		image: {
			src: '/images/insights/koreatown-apartment-market-report.webp',
			alt: `Graphic: Koreatown prices held steady and buildings got smaller. Koreatown apartment buildings of 5 to 99 units: ${ktB.all.sales} sales against ${ktA.all.sales}, a median ${yf.usd(ktB.all.ppu!)} per unit against ${yf.usd(ktA.all.ppu!)}, and an average building of ${ktB.all.avgUnits!.toFixed(1)} units against ${ktA.all.avgUnits!.toFixed(1)}. Provisional, January 1 to November 30, 2026.`,
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					`As of November 30, 2026: from January 1 through that date, ${ktB.all.sales} apartment buildings of 5 to 99 units sold in Koreatown, against ${ktA.all.sales} in the same months of 2025. The median price per unit was ${yf.usd(ktB.all.ppu!)}, essentially flat from ${yf.usd(ktA.all.ppu!)} (${yf.pct(ktA.all.ppu!, ktB.all.ppu!)}).`,
					`The buildings that sold were smaller. The average sale had ${ktB.all.avgUnits!.toFixed(1)} units, down from ${ktA.all.avgUnits!.toFixed(1)}, so total units sold fell ${yf.pctAbs(ktA.all.units, ktB.all.units)} and dollar volume fell ${yf.pctAbs(ktA.all.volume, ktB.all.volume)}, to ${ktm(ktB.all.volume)} from ${ktm(ktA.all.volume)}. Price per unit did not fall with it.`,
					`The median cap rate rose to ${yf.capf(ktB.all.cap!)} from ${yf.capf(ktA.all.cap!)}. ${ktB.rso.sales} of this year’s ${ktB.all.sales} sales were buildings built before 1978, which are covered by the City of Los Angeles rent control ordinance. Only ${ktB.ab.sales} was built in 1978 or later (AB 1482), too few to report prices for.`,
					`The first half of the year was busier than 2025 (${ktH1.now} sales against ${ktH1.last} from January through June). Third quarter sales were lower: ${KT.q3Now.all.sales} against ${KT.q3Last.all.sales}. The newest months are still being reported, so treat this report as provisional.`,
					'Want to know where your building fits? Request a free [Broker Opinion of Value](/contact/?intent=bov).',
				],
			},
			{
				heading: 'Koreatown, Year to Date',
				paragraphs: [
					`Through the end of November, the Koreatown market for buildings of 5 to 99 units looks like this compared with the same eleven months of 2025. Koreatown here means the CoStar Koreatown submarket inside the City of Los Angeles, the same area as our [Koreatown page](/submarkets/koreatown/). We leave out the largest buildings, which we explain further down.`,
				],
			},
			{
				heading: 'Where Koreatown Buildings Sold',
				paragraphs: [
					`Medians hide the spread, so here is every sale. Rent-controlled buildings were priced in a wide band, from ${yf.usd(ktA.rso.ppuMin!)} to ${yf.usd(ktA.rso.ppuMax!)} per unit in 2025 and from ${yf.usd(ktB.rso.ppuMin!)} to ${yf.usd(ktB.rso.ppuMax!)} in 2026. The median for rent-controlled buildings barely moved: ${yf.usd(ktA.rso.ppu!)} in 2025 and ${yf.usd(ktB.rso.ppu!)} in 2026.`,
					`For comparison, the median for rent-controlled buildings across the whole City of Los Angeles was ${yf.usd(KT.cityRsoMedianPpu.now)} this year, so Koreatown buildings sold for less per unit than the citywide median.`,
				],
			},
			{
				heading: 'Rent Control vs. AB 1482 in Koreatown',
				paragraphs: [
					'Which rent rules cover a building changes what it can earn, so we split sales by those rules. In the City of Los Angeles, buildings first built on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance (RSO). The Los Angeles Housing Department publishes a 3% yearly increase limit for July 1, 2026 through June 30, 2027. Newer buildings fall under the statewide AB 1482 cap, which is 8.7% in the Los Angeles area for increases effective on or after August 1, 2026. Our guides to the [2026 RSO rent increase](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) explain both.',
					`Almost every Koreatown sale is a rent-controlled building. There were ${ktA.rso.sales} in 2025 and ${ktB.rso.sales} in 2026, against ${ktA.ab.sales} and ${ktB.ab.sales} built in 1978 or later. With so few newer buildings, a median would say more about one or two properties than about the market, so we show the count only. Our sales data records only the year a building was built, so buildings built before 1978 count as rent-controlled and buildings built in 1978 or later count under AB 1482. AB 1482 does not apply to buildings less than 15 years old.`,
					`Rent-controlled buildings had ${ktB.rso.sales} sales this year against ${ktA.rso.sales}. Dollar volume fell ${yf.pctAbs(ktA.rso.volume, ktB.rso.volume)}, to ${ktm(ktB.rso.volume)} from ${ktm(ktA.rso.volume)}, while the median price per unit held at ${yf.usd(ktB.rso.ppu!)} against ${yf.usd(ktA.rso.ppu!)}. The median cap rate was ${yf.capf(ktB.rso.cap!)}, against ${yf.capf(ktA.rso.cap!)}.`,
				],
			},
			{
				heading: 'Q3 2026 vs. Q3 2025',
				paragraphs: [
					`July through September was slower than the same months of 2025: ${KT.q3Now.all.sales} sales against ${KT.q3Last.all.sales}. Dollar volume fell from ${ktm(KT.q3Last.all.volume)} to ${ktm(KT.q3Now.all.volume)}, and the average building fell from ${KT.q3Last.all.avgUnits!.toFixed(1)} to ${KT.q3Now.all.avgUnits!.toFixed(1)} units. The median price per unit was ${yf.usd(KT.q3Now.all.ppu!)} against ${yf.usd(KT.q3Last.all.ppu!)}, a ${yf.pctAbs(KT.q3Last.all.ppu!, KT.q3Now.all.ppu!)} ${KT.q3Now.all.ppu! >= KT.q3Last.all.ppu! ? 'gain' : 'drop'}.`,
					`These are small samples. With ${KT.q3Now.all.sales} sales in Q3 2026, one deal can move a median, and only ${KT.q3Now.all.capN} of them reported a cap rate, so read the cap rate change with care. Q3 2025 included ${KT.q3Last.ab.sales} AB 1482 buildings; Q3 2026 had none.`,
				],
			},
			{
				heading: 'Koreatown Sales by Quarter',
				paragraphs: [
					`Koreatown started 2026 ahead of last year, with ${ktH1.now} sales from January through June against ${ktH1.last}. The third quarter reversed that, and October and November added ${KT.quarters[3].sales26} sales against ${KT.quarters[3].sales25} for the same two months of 2025. Late-reported sales may still change the fall.`,
				],
			},
			{
				heading: 'What About Buildings of 100 or More Units?',
				paragraphs: [
					`We report buildings of 100 or more units separately from the numbers above, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. For context, Koreatown had ${KT.large.now.sales} sales of buildings with 100 or more units this year through November, totaling ${ktm(KT.large.now.volume)}, compared with ${KT.large.last.sales} sales totaling ${ktm(KT.large.last.volume)} a year earlier. Including them, total Koreatown apartment dollar volume was down about ${yf.pctAbs(ktAllVol.last, ktAllVol.now)}, from ${ktm(ktAllVol.last)} to ${ktm(ktAllVol.now)}.`,
				],
			},
			{
				heading: 'Why These Numbers Are Provisional',
				paragraphs: [
					'Sales keep getting added to CoStar’s records after they close, so the newest months look light at first. The 2026 counts, especially for the fall, are likely to rise. We updated this report on December 4, 2026, and will refresh it again as more sales are reported. For the countywide picture, see our [LA apartment market update for 2026 vs 2025](/insights/la-apartment-market-update-2026-vs-2025-ytd/).',
				],
			},
			{
				heading: 'What This Means If You Own a Koreatown Building',
				paragraphs: [
					`For Koreatown buildings of 5 to 99 units, price per unit has held while the buildings that traded have been smaller, so a price based on last year’s larger deals may not fit this year’s. Rent control also matters: nearly every Koreatown building that sells is rent-controlled, and buyers price in the rents. With about ${ktB.all.sales} sales a year, a few deals can move any number here, so a building-specific opinion is worth more than a neighborhood median.`,
					'A free [Broker Opinion of Value](/contact/?intent=bov) shows where your building fits today, and our free [value calculator](/property-value/) gives a quick range. This article is general information, not legal, tax or appraisal advice.',
				],
			},
			{
				heading: 'About the Data',
				paragraphs: [
					`These figures come from CoStar sales data for apartment buildings of 5 to 99 units in the Koreatown submarket, inside the City of Los Angeles, sold from January 1 through November 30 of each year, and for July 1 through September 30 in the Q3 comparison. We leave out sales whose price is marked approximate or allocated, and count repeated records once. Medians are used for price and cap rate, and a cap rate is included only when CoStar reports one. This report is provisional: it covers sales dated through November 30, 2026 that CoStar had reported by December 4, 2026.`,
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'CoStar sales data, Koreatown submarket, Los Angeles, through November 30, 2026',
				],
			},
		],
	},
	{
		slug: 'la-apartment-market-update-2026-vs-2025-ytd',
		author: 'troy-lucero',
		title: 'LA Apartment Market Update: 2026 vs 2025 Through November',
		seoTitle: 'LA Apartment Market Update: 2026 vs 2025 Through November',
		updated: '2026-12-07',
		description: `LA apartment sales through November 2026 vs 2025: ${yf.n0(ytdB.all.sales)} sales, ${yf.bnWords(ytdB.all.volume)} in volume, price per unit down ${yf.pctAbs(ytdA.all.ppu, ytdB.all.ppu)}, split by rent control and AB 1482.`,
		date: '2026-12-01',
		toc: true,
		image: {
			src: '/images/insights/la-apartment-market-update-2026-vs-2025.webp',
			alt: `Graphic: more sales, lower price per unit. LA County apartment buildings of 5 to 99 units: ${yf.n0(ytdB.all.sales)} sales, up ${yf.pctAbs(ytdA.all.sales, ytdB.all.sales)}; ${yf.bnWords(ytdB.all.volume)} in dollar volume, up ${yf.pctAbs(ytdA.all.volume, ytdB.all.volume)}; a median ${yf.k(ytdB.all.ppu)} per unit, down ${yf.pctAbs(ytdA.all.ppu, ytdB.all.ppu)}. Provisional, January 1 to November 30, 2026.`,
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					`From January 1 through November 30, ${yf.n0(ytdB.all.sales)} LA County apartment buildings of 5 to 99 units sold in 2026, up ${yf.pctAbs(ytdA.all.sales, ytdB.all.sales)} from ${yf.n0(ytdA.all.sales)} in the same months of 2025. Dollar volume was ${yf.bnWords(ytdB.all.volume)}, up ${yf.pctAbs(ytdA.all.volume, ytdB.all.volume)}.`,
					`The median price per unit fell ${yf.pctAbs(ytdA.all.ppu, ytdB.all.ppu)}, to ${yf.usd(ytdB.all.ppu)} from ${yf.usd(ytdA.all.ppu)}, and the median cap rate rose to ${yf.capf(ytdB.all.cap!)} from ${yf.capf(ytdA.all.cap!)}. Buyers are paying less for each dollar of income.`,
					`In the City of Los Angeles, buildings built before 1978 (rent-controlled) had ${yf.pctAbs(ytdA.rc.sales, ytdB.rc.sales)} more sales but ${yf.pctAbs(ytdA.rc.volume, ytdB.rc.volume)} less dollar volume. Buildings built in 1978 or later (AB 1482) had ${yf.pctAbs(ytdA.ab.sales, ytdB.ab.sales)} more sales and ${yf.pctAbs(ytdA.ab.volume, ytdB.ab.volume)} more volume, led by a handful of 70-to-97-unit buildings.`,
					`The year started strong and slowed: sales were up ${yf.pctAbs(ytdH1.last, ytdH1.now)} from January through June and down ${yf.pctAbs(ytdH2.last, ytdH2.now)} from July through November. The newest months are still being reported, so treat this update as provisional.`,
					'Want to know where your building fits? Request a free [Broker Opinion of Value](/contact/?intent=bov).',
				],
			},
			{
				heading: 'The Year So Far',
				paragraphs: [
					'Through the end of November, the LA County apartment market for buildings of 5 to 99 units looks like this compared with the same eleven months of 2025. We leave out the largest buildings, which we explain further down.',
				],
			},
			{
				heading: 'Month by Month',
				paragraphs: [
					`Sales started 2026 ahead of last year, with ${yf.n0(ytdH1.now)} sales from January through June against ${yf.n0(ytdH1.last)}. Starting in July, the pace fell behind 2025: ${yf.n0(ytdH2.now)} sales against ${yf.n0(ytdH2.last)}.`,
				],
			},
			{
				heading: 'Why This Update Is Provisional',
				paragraphs: [
					`Sales keep getting added to CoStar's records after they close, so the newest months look light at first. Between our December 1 version and this December 4 update, CoStar added ${YTD.late.added} sales dated September 22 through November 30 that were not in our earlier data, about ${ytdLateGain}% more for that stretch. The 2026 counts, especially for the fall, are likely to rise, and the slowdown may be smaller than it looks today.`,
					'We will refresh this update as more sales are reported. For the longer view, see our [October market report](/insights/la-apartment-market-report-october-2026/) and our [Q3 market update](/insights/la-apartment-market-update-q3-2026/).',
				],
			},
			{
				heading: 'Rent-Controlled vs. AB 1482 Buildings',
				paragraphs: [
					'Which rent rules cover a building changes what it can earn, so we split the market by those rules. In the City of Los Angeles, buildings first built on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance (RSO), which limits yearly increases. Newer buildings fall under the statewide AB 1482 cap, which is higher. Our guides to the [2026 RSO rent increase](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) explain both.',
					'Our sales data records only the year a building was built, so we count buildings built before 1978 as rent-controlled and buildings built in 1978 or later under AB 1482. Outside the City of Los Angeles, each city has its own rules, so we show those sales as one group.',
				],
			},
			{
				heading: 'What the Numbers Show for Each Group',
				paragraphs: [
					`Rent-controlled buildings had more sales than last year, but each sale was smaller on average, so dollar volume fell. They also priced at a higher cap rate, ${yf.capf(ytdB.rc.cap!)} against ${yf.capf(ytdA.rc.cap!)}, which means buyers paid less for each dollar of income.`,
					`AB 1482 buildings had the biggest gain in dollar volume, but much of it came from larger buildings. ${yf.numWord(YTD.abBig70.now.sales)} sales of buildings with 70 to 97 units added up to ${yf.mmWords(YTD.abBig70.now.volume)} this year, against ${YTD.abBig70.last.sales === 1 ? 'one such sale' : yf.numWord(YTD.abBig70.last.sales).toLowerCase() + ' such sales'} (${yf.mmWords(YTD.abBig70.last.volume)}) last year.`,
					`A few notes on how we grouped the sales. A year built cannot tell us which 1978 buildings were first built on or before October 1, so the ${yf.n0(YTD.built1978.now)} sales of 1978 buildings in 2026 are counted with AB 1482. AB 1482 does not apply to buildings less than 15 years old. Cities such as Santa Monica, West Hollywood and Pasadena have their own rent rules, which is why they sit in the third group.`,
				],
			},
			{
				heading: 'What About Buildings of 100 or More Units?',
				paragraphs: [
					`We report buildings of 100 or more units separately from the numbers above, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. For context, there were ${yf.n0(YTD.large.now.sales)} sales of buildings with 100 or more units this year through November, totaling ${yf.bnWords(YTD.large.now.volume)}, compared with ${yf.n0(YTD.large.last.sales)} sales totaling ${yf.bnWords(YTD.large.last.volume)} a year earlier, down ${yf.pctAbs(YTD.large.last.volume, YTD.large.now.volume)} in dollars. Including them, total apartment dollar volume is down about ${yf.pctAbs(ytdAllVol.last, ytdAllVol.now)}, from ${yf.bnWords(ytdAllVol.last, 1)} to ${yf.bnWords(ytdAllVol.now, 1)}, which is why the market looks weaker in dollars than it does for smaller buildings.`,
				],
			},
			{
				heading: 'What This Means If You Own a Smaller Apartment Building',
				paragraphs: [
					'For buildings of 5 to 99 units, the number of sales has held up, while the median price per unit has moved lower and cap rates have moved higher. A price based on last year\u2019s sales may need to be tested against this year\u2019s. The rent rules that cover your building also matter, because buyers price rent-controlled and AB 1482 buildings differently.',
					'A free [Broker Opinion of Value](/contact/?intent=bov) shows where your building fits today, and our free [value calculator](/property-value/) gives a quick range. This article is general information, not legal, tax or appraisal advice.',
				],
			},
			{
				heading: 'About the Data',
				paragraphs: [
					`These figures come from CoStar sales data for Los Angeles County apartment buildings of 5 to 99 units sold from January 1 through November 30 of each year. We leave out sales whose price is marked approximate or allocated, and count repeated records once. Medians are used for price and cap rate, and a cap rate is included only when CoStar reports one. We treat a sale as inside the City of Los Angeles using CoStar's city and neighborhood names, so a few sales near the city line may be grouped differently than the City would. This update is provisional: it covers sales dated through November 30, 2026 that CoStar had reported by December 4, 2026.`,
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'CoStar sales data, Los Angeles County, through November 30, 2026',
				],
			},
		],
	},
	{
		slug: 'la-apartment-market-report-october-2026',
		author: 'troy-lucero',
		title: 'LA Apartment Market Report, October 2026: Prices, Cap Rates, and the 10-Year Treasury',
		seoTitle: 'LA Apartment Market Report, October 2026',
		description:
			'October 2026 LA apartment market report: where the 10-year Treasury ended the month, what sold, cap rates, and our read of CoStar’s latest market data.',
		date: '2026-10-30',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/la-apartment-market-report-october-2026.webp',
			alt: 'Graphic: the 10-year Treasury eased and LA apartment prices held. The 10-year closed October at 4.94%, the median price per unit for older buildings was $220,417, and the median cap rate was 5.96%.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					`The 10-year Treasury yield ended October at ${TREASURY.close}%, down from ${TREASURY.septemberClose}% on September 30. It peaked at ${TREASURY.octoberHigh}% on October 5, so the month was a retreat of about ${Math.round((TREASURY.septemberClose - TREASURY.close) * 100)} basis points from the end of September.`,
					`Prices held. From January 2 through October 30, older LA County apartment buildings (built before 1978) sold for a median of ${muMoney(OCT.headline.older.pricePerUnit)} per unit, essentially where they started the year.`,
					`Cap rates did not follow Treasury yields up. The median cap rate on older buildings stayed near ${OCT.headline.older.capRateMedian.toFixed(1)}% while the 10-year climbed more than a full point from its February low, so buyers are earning a thinner premium over the Treasury than they were in January.`,
					`CoStar’s October market report describes a split market. New, higher-priced buildings carry most of the vacancy, while demand for older, lower-priced units has held up. Overall vacancy is ${COSTAR_OCT_2026.vacancy}% and asking rents are up just ${COSTAR_OCT_2026.askingRentGrowth12Mo}% over twelve months.`,
					'In our view, October gave owners and buyers some relief on interest rates, but not a reason to expect a rebound in prices. The owners who do best this year are the ones who price from income and comparable sales.',
				],
			},
			{
				heading: 'Where the 10-Year Treasury Ended October',
				paragraphs: [
					`The 10-year Treasury closed at ${TREASURY.close}% on Friday, October 30, the last trading day of the month. It opened October at ${TREASURY.octoberFirstClose}% and reached ${TREASURY.octoberHigh}% on October 5. A sharp drop on October 22 took it to 4.96%, it hovered around 5% for the rest of the month, and it finished at its low for the month. The monthly average was ${TREASURY.monthlyAverage[10].toFixed(2)}%, up from ${TREASURY.monthlyAverage[9].toFixed(2)}% in September.`,
					`The bigger picture is the climb. The 10-year hit its low for the year, ${TREASURY.februaryLow}%, at the end of February, and averaged ${TREASURY.monthlyAverage[1].toFixed(2)}% in January. By the end of September it had risen to ${TREASURY.septemberClose}%. October’s decline took back about a quarter of that rise.`,
					'Why this matters to an apartment owner: lenders generally price multifamily loans as a spread over Treasury yields of a similar term. When the 10-year rises, the cost of a new loan tends to rise with it, which lowers what a buyer can pay for a given amount of income. We do not try to explain individual days in the bond market, and a one-month move can reverse. What we watch is whether the yield settles below 5%.',
				],
			},
			{
				heading: 'Cap Rates Have Not Moved With Treasury Yields',
				paragraphs: [
					`Here is what stands out in our sales data. The median cap rate on older LA County buildings was ${muPct(OCT.months[0].olderCapRateMedian)} in January and ${muPct(OCT.months[8].olderCapRateMedian)} in September. Over the same months, the average 10-year yield went from ${TREASURY.monthlyAverage[1].toFixed(2)}% to ${TREASURY.monthlyAverage[9].toFixed(2)}%.`,
					`That means the gap between the cap rate buyers accepted and the Treasury yield narrowed from about ${octSpread(1)} percentage points in January to about ${octSpread(9)} in September. Measured against October’s closing yield, the median cap rate for the year so far is about ${(OCT.headline.older.capRateMedian - TREASURY.close).toFixed(1)} points above the 10-year.`,
					'A thin gap like this has to resolve one of three ways: cap rates drift up, Treasury yields come down, or rents grow enough to lift income. October’s move helped with the second. The CoStar section below explains why we would not count on the third. We are also careful with the word “spread” here. A building’s cap rate is based on income before debt, and a buyer’s loan costs more than the Treasury yield, so this is a gauge of the market’s mood, not a measure of any one buyer’s returns.',
				],
			},
			{
				heading: 'What Sold Through October 30',
				paragraphs: [
					`Our sales analysis now runs from January 2 through October 30, 2026. It covers ${OCT.headline.all.sales.toLocaleString('en-US')} sales of LA County apartment buildings with 5 to 99 units, worth about ${muBillion(OCT.headline.all.volumeMillions)}, taken from CoStar sales data. We leave out sales whose price CoStar marks as approximate or allocated, portfolio sales of 100 or more units, and repeated records.`,
					`Older buildings sold for a median of ${muMoney(OCT.headline.older.pricePerUnit)} per unit and ${muMoney(OCT.headline.older.pricePerSf)} per square foot, with a median cap rate of ${muPct(OCT.headline.older.capRateMedian)}. Buildings built in 1978 or later sold for a median of ${muMoney(OCT.headline.newer.pricePerUnit)} per unit at a ${muPct(OCT.headline.newer.capRateMedian)} median cap rate.`,
					`By quarter, the median price per unit for older buildings was ${muMoney(OCT.quarters[0].olderPricePerUnit)} in the first quarter, ${muMoney(OCT.quarters[1].olderPricePerUnit)} in the second, and ${muMoney(OCT.quarters[2].olderPricePerUnit)} in the third. The first weeks of the fourth quarter show ${muMoney(OCT.months[9].olderPricePerUnit)}, but treat that as a preview. October’s sales are still being recorded (${OCT.months[9].sales} so far, against ${OCT.months[8].sales} in September), and the ${OCT.months[9].olderCapRateCount} cap rates reported for older buildings are too few to say that cap rates moved.`,
					`Size still matters. Older buildings of 5 to 9 units sold for a median of ${muMoney(OCT.sizes[0].olderPricePerUnit)} per unit, compared with ${muMoney(OCT.sizes[1].olderPricePerUnit)} for 10 to 19 units and ${muMoney(OCT.sizes[2].olderPricePerUnit)} for 20 to 49 units.`,
					`Sellers still gave ground on price. Among sales with a recorded asking price, the median sale was ${OCT.asking.medianPct}% of asking, about ${muMoney(OCT.asking.medianDollarsBelow)} below it. Only ${Math.round(OCT.asking.atOrAbovePct)}% sold at or above asking, and ${Math.round(OCT.asking.over10Pct)}% sold for more than 10% less.`,
				],
			},
			{
				heading: 'What CoStar’s October Market Report Shows',
				paragraphs: [
					`CoStar’s Los Angeles multifamily report, dated ${COSTAR_OCT_2026.reportDate}, puts overall vacancy at ${COSTAR_OCT_2026.vacancy}%, below the national average of ${COSTAR_OCT_2026.nationalVacancy}% but high for California. The split is by quality. Vacancy in the newest, highest-priced buildings (4 and 5 Star) is ${COSTAR_OCT_2026.vacancyFourFiveStar}%, against ${COSTAR_OCT_2026.vacancyThreeStar}% for 3 Star and ${COSTAR_OCT_2026.vacancyOneTwoStar}% for 1 and 2 Star buildings, which include many older apartments.`,
					`Rents are flat. Asking rents rose ${COSTAR_OCT_2026.askingRentGrowth12Mo}% over the past twelve months, and CoStar notes that rent growth has stayed at or below 1% for several years. In the higher-priced buildings, landlords are offering one to two months of free rent, and more in the weakest submarkets. Renters absorbed about ${COSTAR_OCT_2026.absorbedUnits12Mo.toLocaleString('en-US')} net units over the year, against about ${COSTAR_OCT_2026.deliveredUnits12Mo.toLocaleString('en-US')} new units delivered.`,
					`The demand side is soft. CoStar points to population loss, slower job growth, and the loss of roughly 60,000 jobs in the information sector (tech and entertainment) since 2023, which has shrunk the pool of renters who can afford new, higher-priced apartments.`,
					`On supply, about ${COSTAR_OCT_2026.underConstructionUnits.toLocaleString('en-US')} units are under construction, which CoStar describes as the lowest level since 2015, after several years of falling construction starts. CoStar’s forecast has vacancy beginning to compress around mid-2027 and rent growth recovering after that, reaching about 1.5% by mid-2028.`,
					`On sales, CoStar estimates that LA multifamily volume over the past twelve months was about $${COSTAR_OCT_2026.salesVolume12MoBillions.toFixed(1)} billion, close to the prior twelve months and in line with the ten-year average. It puts the market-wide price at roughly ${muMoney(COSTAR_OCT_2026.pricePerUnit)} per unit, more than 20% below the 2021 peak of about ${muMoney(COSTAR_OCT_2026.pricePerUnitPeak2021)}. That figure covers every size and age of building, including new construction, so it runs well above what older buildings sold for in our data. CoStar’s outlook is that prices have probably reached their low and that the rise in cap rates over the past two years has leveled off, but that getting back to earlier price levels will take years.`,
					`Institutional investors are less active. CoStar reports that institutions made up ${COSTAR_OCT_2026.institutionalSellerSharePct}% of sellers and ${COSTAR_OCT_2026.institutionalBuyerSharePct}% of buyers in 2026, down from ${COSTAR_OCT_2026.institutionalSellerShareBeforeUlaPct}% and ${COSTAR_OCT_2026.institutionalBuyerShareBeforeUlaPct}% before Measure ULA took effect. In our own data, about ${OCT.parties.privateBuyersPct}% of buyers were private, and institutions were about ${OCT.parties.institutionalBuyersPct}%.`,
				],
			},
			{
				heading: 'Neighborhood Notes',
				paragraphs: [
					`Santa Monica. CoStar lists Santa Monica among the weakest submarkets for vacancy at ${COSTAR_OCT_2026.vacancySantaMonica}%, behind a wave of new buildings, with landlords offering extra months of free rent. Older buildings in our sales data are a different story. They sold for a median of ${muMoney(HOOD_PPU_OCT_2026.santaMonica)} per unit, among the highest in our neighborhood data. See our [Santa Monica market page](/submarkets/santa-monica/).`,
					`Koreatown. CoStar ranks Koreatown second in the county for units under construction, so competition from new buildings is a factor there. Older Koreatown buildings sold for a median of ${muMoney(HOOD_PPU_OCT_2026.koreatown)} per unit in our data. See our [Koreatown market page](/submarkets/koreatown/).`,
					`South LA. CoStar shows the tightest vacancy in the county in South Los Angeles (${COSTAR_OCT_2026.vacancySouthLa}%) and Southeast Los Angeles (${COSTAR_OCT_2026.vacancySoutheastLa}%), where there is little new construction. Older South LA buildings sold for a median of ${muMoney(HOOD_PPU_OCT_2026.southLa)} per unit. See our [South LA market page](/submarkets/south-la/).`,
					'For every neighborhood, see our guide to [LA apartment cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/).',
				],
			},
			{
				heading: 'Our Read: What This Means for Owners',
				paragraphs: [
					'The market is split by building type, and older buildings sit on the steadier side. CoStar’s numbers show demand holding up for lower-priced units while new buildings fight for renters. That helps explain why older-building prices have been so stable this year. It does not mean rents will jump. With rent growth near zero, the income side of a valuation is not going to carry prices higher on its own.',
					'Rates matter more than rents right now. If the 10-year stays below 5%, the financing math improves for buyers and gives cap rates room to hold. If it climbs back, we would expect buyers to push harder on price, since the gap over the Treasury is already thin. Either way, a seller should be ready for buyers to negotiate.',
					`Price from income, not hope. With the median sale closing at ${OCT.asking.medianPct}% of asking, an asking price that your rents and recent sales do not support usually comes down, and the weeks lost cost more than a realistic starting price would. Use our [free property value calculator](/property-value/), which we update as new sales close, and ask for a [Broker Opinion of Value](/contact/?intent=bov) for a number built on your own rent roll.`,
					`Know where the tax lines fall. About ${Math.round(OCT.bands[2].sharePct + OCT.bands[3].sharePct + OCT.bands[4].sharePct)}% of sales this year closed above $5.4 million, the point where the City of Los Angeles’s Measure ULA transfer tax begins. CoStar notes that efforts to revise the measure did not make the November ballot. If your building is near a threshold, read our guide to [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) before you set a price.`,
					'Think about year-end early. If you want to close in 2026 for tax reasons, a sale that starts in November is already tight. See our guides to [selling before year-end](/insights/selling-la-apartment-building-before-year-end/) and [1031 exchanges](/1031-exchanges/).',
				],
			},
			{
				heading: 'What We Are Watching in November',
				paragraphs: [
					'The 10-year Treasury. A close back above 5% would put pressure on buyers again, and a move lower would help.',
					'Whether the cap rate keeps its distance from the Treasury. If it narrows further, we expect more price negotiation, not less.',
					'The rest of October’s sales. As CoStar records them, we will see whether the early look at fourth-quarter pricing holds.',
					'Supply. CoStar expects fewer new apartments from 2027, which is the main reason it forecasts vacancy to improve.',
					'We plan to publish this report each month, with a longer update each quarter. See our [third-quarter update](/insights/la-apartment-market-update-q3-2026/) for the numbers through September 22.',
				],
			},
			{
				heading: 'About the Data',
				paragraphs: [
					'Treasury yields are the U.S. Department of the Treasury’s daily par yield curve rates for the 10-year maturity. Market statistics in the CoStar section come from CoStar’s Los Angeles Multi-Family Market Report dated October 30, 2026, and are paraphrased. The sales analysis, neighborhood figures, and opinions are Highlight Multifamily Group’s, based on CoStar sales data through October 30, 2026. Cap rates come from the sales that reported one, and we use medians throughout.',
					'Recent sales are recorded with a delay, so the latest weeks will look different as more are added. This article is general information, not legal, tax, or investment advice, and not an appraisal.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'To see how this market applies to your building, start with our [free property value calculator](/property-value/), then request a free [Broker Opinion of Value](/contact/?intent=bov). We will build it from your rents, expenses, and condition.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[U.S. Department of the Treasury: Daily Treasury Par Yield Curve Rates, October 2026](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202610)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
	{
		slug: 'how-to-choose-a-multifamily-broker-in-los-angeles',
		author: 'troy-lucero',
		title: 'How to Choose the Best Multifamily Broker in Los Angeles',
		seoTitle: 'How to Choose the Best Multifamily Broker in Los Angeles',
		description:
			'Hiring a broker to sell your LA apartment building? Seven things to check, the questions to ask, and the red flags to watch for before you sign.',
		date: '2026-10-16',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/how-to-choose-multifamily-broker.webp',
			alt: 'Graphic: seven things to check before you hire a multifamily broker. Verify the track record, ask for recent local sales, and call references.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'The broker you hire affects your sale price, your tax outcome, and how smooth the process feels. It is worth interviewing more than one.',
					'Look for a specialist in apartment buildings, with closed sales you can verify, recent experience in your neighborhood, and a clear plan for finding buyers.',
					'Be careful with the broker who offers the highest price. A pricing opinion is only useful if it is backed by comparable sales and a realistic net-proceeds estimate.',
					'Ask for references and check the broker’s license before you sign anything.',
					'Own a rent-stabilized building? See what to ask a [broker to sell a rent-controlled apartment building](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
				],
			},
			{
				heading: 'Why Apartment Buildings Need a Specialist',
				paragraphs: [
					'Selling an apartment building is a different job from selling a house or a retail center. The buyer is an investor, so the price rests on income, expenses, and risk. In Los Angeles, rent control, building age, and local taxes can move the number by hundreds of thousands of dollars. A broker who works mostly in other property types will be learning those rules on your sale.',
					'It also affects who sees your building. Apartment buyers work with brokers they already know, and the best offers often come from investors who track the market closely.',
				],
			},
			{
				heading: '1. A Track Record You Can Verify',
				paragraphs: [
					'Ask for a list of recent apartment sales, with addresses, unit counts, and prices, and focus on buildings similar to yours in size, age, and neighborhood. Then check it. Sale prices of recorded transactions are public, and a broker who is proud of a track record will welcome the check.',
					'Pay attention to how the broker was involved. Some brokers may count deals they only assisted with, or deals from a previous firm. It is fair to ask which ones they represented directly and when.',
					'As an example of what a verifiable record looks like, our [closed sales](/closed-sales/) page lists every sale with its address, unit count, size, and price, and more than 1,370 units and $350 million in closed sales are behind it.',
				],
			},
			{
				heading: '2. Knowledge of Your Neighborhood',
				paragraphs: [
					'Los Angeles is a collection of very different markets. A building in Koreatown trades on different numbers from one in Santa Monica or North Hollywood, and the right comparable sales are in your own area, not across the county. Ask the broker for the three most relevant recent sales near your building and why they apply.',
					'A broker who knows the area can also tell you what local buyers care about, from walkability and transit to the condition of the neighborhood’s building stock. We publish real sales figures for each of our [neighborhoods](/submarkets/), including median price per unit and typical cap rates, so you can see what a local broker should already know.',
				],
			},
			{
				heading: '3. An Honest Pricing Opinion',
				paragraphs: [
					'Some brokers win listings by promising a high price. That can leave you with a building that sits on the market, then sells for less after a price cut, having lost weeks and credibility with buyers.',
					'A trustworthy opinion of value shows its work. It should include comparable sales, the cap rate and gross rent multiplier it assumes, your income and expenses, and an estimate of what you would net after taxes and costs. If a broker cannot explain how they arrived at the number, treat it as a sales pitch. Our guide to [how apartment buildings are valued](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains what to look for, and our [free property value calculator](/property-value/) gives you a quick range to compare against.',
				],
			},
			{
				heading: '4. A Plan for Reaching Buyers',
				paragraphs: [
					'Ask the broker how they will find buyers, not only whether they will list the building. A good answer covers a database of active investors, relationships with other brokers, an accurate offering memorandum, an open house, and in some cases an off-market approach.',
					'Two examples from our own work show how different plans fit different buildings. At 1513 Arlington Ave, an open house for brokers and buyers drew offers from 12 buyers, as we describe in the [case study](/case-studies/1513-arlington-ave-arlington-heights-apartments/). At 236 S Bonnie Brae St, a confidential off-market sale to a proven repeat buyer worked better for a large, quietly marketed building, as described in that [case study](/case-studies/236-s-bonnie-brae-st-westlake-apartments/).',
				],
			},
			{
				heading: '5. Knowledge of the Rules and the Tax Side',
				paragraphs: [
					'In Los Angeles, a good broker has to understand more than the real estate. Rent stabilization and statewide rent caps shape your income and how buyers underwrite your building, as we explain in our guides to the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) and to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/). The City’s Measure ULA transfer tax can change what you net on a larger sale, as covered in our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/).',
					'If you plan to defer your tax with a 1031 exchange, ask whether the broker can help you find replacement property and work with your exchange advisor. If you are selling a building from an estate or trust, ask about their experience with that process, which has its own timing and paperwork. Brokers are not tax advisors, so a good one will also work with your CPA. See our guides to [1031 exchanges](/1031-exchanges/), [trust and estate sales](/trust-and-estate-sales/), and [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/).',
				],
			},
			{
				heading: '6. Who Will Actually Do the Work',
				paragraphs: [
					'In some firms, the person who pitches you is not the person who handles your sale. Ask who will prepare the offering memorandum, return your calls, and negotiate with buyers, and how often you can expect an update. Ask how many buildings the broker is handling at once.',
					'At Highlight Multifamily Group, the two co-founders, Josh Kaplan and Troy Lucero, work every listing themselves. They make the calls to investors and other brokers directly, negotiate directly with buyers, and are the main contacts on every deal. They follow up persistently, collect buyer feedback, and relay it to the selling client. You can read more about them on our [team page](/about/).',
				],
			},
			{
				heading: '7. References and Reviews',
				paragraphs: [
					'Ask for the names of past sellers you can call, preferably owners of buildings like yours. Online reviews are a useful start, but a phone call tells you how the broker handled the hard moments, such as an offer that fell through or a tenant issue. You can read what our clients have said on our [testimonials](/testimonials/) page.',
				],
			},
			{
				heading: 'Questions to Ask Every Broker You Interview',
				paragraphs: [
					'Which recent apartment sales have you personally closed, and can I see the addresses and prices?',
					'What are the three best comparable sales for my building, and how did you choose them?',
					'What price do you recommend, and what would I net after taxes and costs?',
					'How will you market the building, and who is likely to buy it?',
					'Who will handle my sale day to day, and how often will I hear from you?',
					'What are your listing terms, including the commission, the length of the agreement, and any fees?',
					'Can I speak with two or three owners you have represented?',
				],
			},
			{
				heading: 'Red Flags',
				paragraphs: [
					'Watch for a price far above every other opinion, with no comparable sales to support it. Be careful with pressure to sign quickly, vague answers about the broker’s own track record, a long listing agreement with no way out, and a reluctance to provide references.',
					'You can also check that a broker is licensed through the [California Department of Real Estate license lookup](https://www2.dre.ca.gov/PublicASP/pplinfo.asp).',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'We would be glad to be one of the brokers you interview. Start with a quick range from our [free property value calculator](/property-value/), then request a free [Broker Opinion of Value](/contact/?intent=bov) and we will walk you through our approach, our recent sales, and your options. If you are still deciding whether to sell, read our [seven questions to ask first](/insights/should-i-sell-my-la-apartment-building/).',
					'This article is general information, not legal or financial advice.',
				],
			},
		],
	},
	{
		slug: 'how-to-value-an-apartment-building-in-los-angeles',
		author: 'troy-lucero',
		title: 'How to Value an Apartment Building in Los Angeles',
		seoTitle: 'How to Value an LA Apartment Building: 10 Factors Buyers Use',
		description:
			'How LA apartment buildings are valued: NOI, cap rate, GRM, price per unit, rent control, and condition, with real 2026 sales figures by neighborhood.',
		date: '2026-10-16',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/how-to-value-apartment-building.webp',
			alt: "Graphic: income drives the value of an apartment building. Net operating income, cap rate, and real comparable sales.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Buyers value an apartment building mainly on its income, not its looks or its asking price. The core measure is net operating income (NOI) divided by a market cap rate, checked against recent comparable sales.',
					'In Los Angeles, rent control and building age change the math. Buildings built before 1978 (rent stabilized) trade differently from newer ones, so comparable sales have to match.',
					'Condition, deferred maintenance, and in-place rents versus market rents move the price as much as the headline numbers do.',
					'A calculator or a rule of thumb gives you a range. A Broker Opinion of Value built on your actual rent roll and expenses gives you a number you can plan around.',
				],
			},
			{
				heading: '1. Net Operating Income: The Core of Value',
				paragraphs: [
					'Net operating income is the building’s collected rent and other income, minus the cost of operating it. It does not include your mortgage payment, depreciation, or income taxes. Because a buyer is paying for that income stream, NOI drives price more than any other number.',
					'Two things trip owners up. First, buyers use realistic expenses, not just what you happen to pay today. They will re-underwrite property taxes, because California reassesses a building when it sells, and our offering memorandums typically assume about 1.2% of the sale price. Second, hidden expense problems come out in due diligence, which is why we recommend owners watch their bills, as we explain in our article on [tracking utility bills](/insights/utility-bill-diligence-la-apartment-owners/).',
				],
			},
			{
				heading: '2. Capitalization Rate (Cap Rate)',
				paragraphs: [
					'The cap rate is NOI divided by price. Flip it around and you get a quick estimate of value: NOI divided by the cap rate. For example, a building with $100,000 of NOI that buyers are pricing at a 5.5% cap rate is worth about $1.8 million. A lower cap rate means buyers are paying more for each dollar of income.',
					`Cap rates are not one number across Los Angeles. In 2026 sales through November, rent-stabilized buildings (built before 1978) with a recorded cap rate traded at a typical range of ${hoodCap('koreatown')} in Koreatown, ${hoodCap('north-hollywood')} in North Hollywood, and ${hoodCap('santa-monica')} in Santa Monica. We publish these ranges, with the number of sales behind each, on our [neighborhood pages](/submarkets/).`,
				],
			},
			{
				heading: '3. Gross Rent Multiplier (GRM)',
				paragraphs: [
					'The gross rent multiplier is price divided by annual gross rent. It is a fast screen, and buyers and brokers use it to compare buildings at a glance, but it ignores expenses, so two buildings with the same GRM can have very different NOI.',
					`A real example: a six-unit building we listed at 3815 Don Tomaso Dr was last priced at ${muMoney(donTomaso.askingPrice!)}, which was a ${donTomaso.grm} GRM and a ${donTomaso.capRate}% cap rate on in-place rents. The two numbers tell different parts of the story, which is why we look at both.`,
				],
			},
			{
				heading: '4. Price Per Unit and Price Per Square Foot',
				paragraphs: [
					'Price per unit and price per square foot are the quickest ways to compare a building with recent sales. They are sanity checks, not valuations, because they ignore income, condition, and rent levels.',
					`They also vary widely by neighborhood. Among rent-stabilized buildings sold so far in 2026, the median price per unit was ${hoodPpu('koreatown')} in Koreatown, ${hoodPpu('north-hollywood')} in North Hollywood, and ${hoodPpu('santa-monica')} in Santa Monica, and the median price per square foot was ${hoodPsf('koreatown')}, ${hoodPsf('north-hollywood')}, and ${hoodPsf('santa-monica')}. A figure from the wrong neighborhood can be off by hundreds of thousands of dollars.`,
				],
			},
			{
				heading: 'The Four Numbers, Side by Side',
				paragraphs: [
					'Here are all four measures on one building, so you can see how they connect. The numbers are made up to keep the math simple. They are not market figures. A 10-unit building with 8,000 square feet is priced at $2,400,000 and collects $240,000 of rent a year, with no other income. Operating expenses, including a vacancy allowance, are 40% of rent, or $96,000, so the NOI is $144,000.',
					'The cap rate is $144,000 divided by $2,400,000, or 6.0%. The GRM is $2,400,000 divided by $240,000, or 10.0. The price per unit is $2,400,000 divided by 10, or $240,000. The price per square foot is $2,400,000 divided by 8,000, or $300.',
					'To estimate what your own building is worth, run each measure the other way, using figures from similar sales: divide your NOI by their cap rate, multiply your yearly rent by their GRM, multiply your number of units by their price per unit, and multiply your square footage by their price per square foot. Our [neighborhood pages](/submarkets/) show recent cap rates, price per unit and price per square foot, with the number of sales behind them.',
					'With real sales, the four estimates will rarely match. Do not just average them. Find out why they differ. If the GRM gives a higher value than the cap rate, your expenses may take a bigger share of rent than at the buildings you are comparing with. If price per unit gives a higher value than price per square foot, your units may be smaller than theirs. Give the most weight to the cap rate approach, built on accurate expenses and truly similar sales, and use the other three as checks.',
				],
			},
			{
				heading: '5. In-Place Income Versus Pro Forma',
				paragraphs: [
					'Buyers look at two sets of numbers: what the building earns today (in-place) and what it could earn at market rents (pro forma). The gap between them is called loss to lease, and it is where much of the negotiation happens.',
					'At 3815 Don Tomaso, in-place rents sat about 47% below market, a loss to lease of $4,904 per month. Reaching market rents through normal turnover would lift NOI from $79,148 to $129,826 and the cap rate from 6.33% to 10.39%. Buyers will pay for that upside, but only partly, because under rent control they cannot capture it until units turn over. We explain how in our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
				],
			},
			{
				heading: '6. Comparable Sales and Market Evidence',
				paragraphs: [
					'The strongest evidence of value is what similar buildings actually sold for. A good comparable is recent, in the same neighborhood, close to your size and age, and has the same rent-control status. Sales of buildings built before 1978 and after 1978 should not be mixed, because the price per unit gap is large: across LA County in 2026 the median was about $220,000 per unit for pre-1978 buildings and about $331,000 for newer ones.',
					'You can see how we have priced and sold buildings across Los Angeles on our [closed sales](/closed-sales/) page.',
				],
			},
			{
				heading: '7. Physical Condition and Capital Expenses',
				paragraphs: [
					'Buyers subtract what they expect to spend. Roofs, plumbing, electrical systems, and required inspections all come off the price. At 1513 Arlington Ave, for example, the building had Federal Pacific electrical sub-panels that insurers increasingly require owners to replace, plus a state-mandated balcony inspection under [SB 721](/insights/sb-721-balcony-inspection-los-angeles-apartment-owners/). Our seller did not want to pay for either before closing, so we structured the sale for the buyer to take them on, as described in the [case study](/case-studies/1513-arlington-ave-arlington-heights-apartments/).',
					'In general, we advise sellers against spending money on the property before a sale, because they rarely get it back from buyers. Experienced investors have their own plans and cost-effective ways to bring a building up to market.',
				],
			},
			{
				heading: '8. Rent Rules and Regulation',
				paragraphs: [
					'Rent control limits how fast income can grow, so it directly affects value. Buildings built on or before October 1, 1978 are generally covered by the City’s Rent Stabilization Ordinance, and newer buildings fall under the statewide cap explained in our article on the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/).',
					'Taxes on the sale itself matter too. In the City of Los Angeles, a building sold above about $5.4 million is hit by Measure ULA, which can change your net proceeds sharply. Read our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) before pricing a building near that line.',
				],
			},
			{
				heading: '9. Financing and the Buyer Pool',
				paragraphs: [
					'Interest rates and lending standards decide what buyers can pay. When financing is expensive, cap rates rise and values fall, and when it loosens, the reverse happens. A building also sells for more when it reaches the widest pool of qualified buyers, including investors who are exchanging out of another property.',
				],
			},
			{
				heading: '10. How the Building Is Positioned for Sale',
				paragraphs: [
					'The same building can sell for different prices depending on how it is marketed. An accurate offering memorandum, an open house for brokers and buyers, and a clear story about upside all help. At 1513 Arlington Ave, an open house for brokers and buyers drew offers from 12 buyers.',
				],
			},
			{
				heading: 'What Is Your Building Worth?',
				paragraphs: [
					'For a quick range, try our [free property value calculator](/property-value/), which uses real 2026 sales in your neighborhood and splits rent-stabilized buildings from newer ones. For a number you can plan around, request a free [Broker Opinion of Value](/contact/?intent=bov) and we will build it from your actual rent roll, expenses, and condition. If you are still deciding whether to sell, start with our [seven questions to ask first](/insights/should-i-sell-my-la-apartment-building/).',
					'Sales figures are medians or ranges from closed LA County multifamily transactions in 2026 through November, and only appear where enough sales reported the figure. This article is general information, not an appraisal or investment advice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California State Board of Equalization: Change in ownership FAQ](https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm)',
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[California Health and Safety Code section 17973 (SB 721 balcony inspections)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17973)',
				],
			},
		],
	},
	{
		slug: 'should-i-sell-my-la-apartment-building',
		author: 'troy-lucero',
		title: 'Should I Sell My Apartment Building? 7 Questions to Ask First',
		seoTitle: 'Should I Sell My LA Apartment Building? 7 Questions to Ask',
		description:
			'Thinking about selling your LA apartment building? Seven questions about goals, value, taxes, costs, and timing to answer before you decide.',
		date: '2026-10-15',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/should-i-sell-7-questions.webp',
			alt: "Graphic: 7 questions to ask before you decide to sell your apartment building, from your goals to your timeline.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'There Is No Single Right Answer',
				paragraphs: [
					'Whether to sell an apartment building is one of the biggest financial decisions an owner makes, and the right answer depends on your goals as much as on the market. Some owners are better off holding. Others are better off selling now, or selling into a 1031 exchange. The seven questions below are the ones we walk through with owners before anyone lists a property.',
				],
			},
			{
				heading: '1. What Do You Want the Building to Do for You?',
				paragraphs: [
					'Start with the goal, not the price. Do you want steady income, less work, a simpler estate for your family, cash for another venture, or a way out of managing tenants altogether? A building that fits your goals ten years ago may not fit them today.',
				],
			},
			{
				heading: '2. What Is It Worth Today?',
				paragraphs: [
					'You cannot weigh selling against holding without a realistic number. Our [free property value calculator](/property-value/) gives you a quick range based on real, recent LA County sales, and a free [Broker Opinion of Value](/contact/?intent=bov) goes further by looking at your actual rents, condition, and unit mix.',
				],
			},
			{
				heading: '3. What Would You Actually Net After Taxes and Costs?',
				paragraphs: [
					'The sale price is not what lands in your account. Federal and California capital gains tax, depreciation recapture, commissions, and closing costs all come out first, and for buildings near the top of the market the City of Los Angeles transfer tax can matter a great deal. Read our guides to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) and to [Measure ULA price thresholds](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) before you decide, and ask your CPA to estimate your tax on a sale.',
				],
			},
			{
				heading: '4. What Is the Building Going to Cost You Over the Next Five Years?',
				paragraphs: [
					'Look ahead as well as back. Aging roofs, plumbing, and electrical systems, rising insurance premiums, and the cost of keeping up with new rules all affect what the building will really earn. A water leak that goes unnoticed can quietly cost an owner tens of thousands of dollars in value, which we explain in our article on [tracking utility bills](/insights/utility-bill-diligence-la-apartment-owners/).',
					'Deferred maintenance also tends to show up in the sale price, because buyers deduct for it. Fixing the right things before you list, or choosing not to, is a decision worth making deliberately.',
				],
			},
			{
				heading: '5. Where Are Your Rents Compared With the Market?',
				paragraphs: [
					'In Los Angeles, rent rules shape what a building can earn and what a buyer will pay. Buildings built on or before October 1, 1978 are covered by the City’s Rent Stabilization Ordinance, and newer buildings generally fall under the statewide cap explained in our article on the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/). If your tenants have been in place a long time at below-market rents, a buyer will price in that gap. Our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/) explains how.',
				],
			},
			{
				heading: '6. What Are Your Options Besides Selling Outright?',
				paragraphs: [
					'Selling is not all or nothing. Depending on your situation, you could keep the building and bring in better management, refinance, or sell and defer your capital gains tax with a [1031 exchange](/1031-exchanges/). Owners who want to stop managing property but keep the income often look at [triple-net (NNN) and DST investments](/triple-net-dst/), which we cover in our article on [exchanging into triple-net properties](/insights/1031-exchange-into-triple-net-properties/). If you are handling a building after the death of an owner, our [trust and estate sales](/trust-and-estate-sales/) page explains that process.',
				],
			},
			{
				heading: '7. What Is Your Timeline?',
				paragraphs: [
					'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing, though every deal is different. If you want a sale to land in a particular tax year, or you are working against a 1031 exchange deadline, the calendar matters. Our article on [timing a sale before year-end](/insights/selling-la-apartment-building-before-year-end/) walks through how.',
				],
			},
			{
				heading: 'Talk It Through With Us',
				paragraphs: [
					'If you are weighing a sale, we are glad to talk it through with no obligation. You can see [how we sell apartment buildings](/sell-apartment-building-los-angeles/) and how we have helped other owners in our [case studies](/case-studies/) and [closed sales](/closed-sales/), or reach out to Josh Kaplan or Troy Lucero at Highlight Multifamily Group for a free, confidential conversation.',
					'This article is general information, not tax, legal, or financial advice. Please talk with your CPA, attorney, and financial advisor about your own situation.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[IRS: Topic 409, capital gains and losses (including unrecaptured section 1250 gain)](https://www.irs.gov/taxtopics/tc409)',
					'[California Franchise Tax Board: Capital gains and losses](https://www.ftb.ca.gov/file/personal/income-types/capital-gains-and-losses.html)',
					'[IRS: Instructions for Form 8824 (like-kind exchange deadlines)](https://www.irs.gov/instructions/i8824)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
				],
			},
		],
	},
	{
		slug: 'selling-la-apartment-building-with-tenants-rent-control',
		title: 'Selling a Rent-Controlled Apartment Building in Los Angeles: Brokers, Price and Tenants',
		seoTitle: 'Broker to Sell Your Rent-Controlled Apartment Building in LA',
		description:
			'Selling a rent-controlled apartment building in LA? How to choose a broker, how buyers price below-market rents, and the tenant rules to follow.',
		date: '2026-10-15',
		updated: '2026-12-01',
		toc: true,
		author: 'troy-lucero',
		image: {
			src: '/images/insights/selling-with-rent-controlled-tenants.webp',
			alt: "Graphic: yes, you can sell an apartment building with rent-controlled tenants. Leases carry over, rent control still applies, and buyers price in the rent gap.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'You can sell a rent-controlled apartment building in Los Angeles with your tenants in place. A sale does not by itself end anyone’s tenancy, and the new owner steps into your position.',
					'For units covered by the City’s Rent Stabilization Ordinance (RSO), the Los Angeles Housing Department says a landlord cannot evict a tenant in order to sell the property, unless the property is owned by the federal government.',
					'Buyers price the building mainly on the rents in place. Below-market rents count as upside, but only partly, because no one knows when a unit will turn over. When one does, the rent can usually go back to market, with some exceptions.' + ' ' + RENT_EMERGENCY_SHORT,
					'Choose a broker who can show recent work with rent-stabilized buildings, explain your rent roll to buyers, and plan tenant access the right way.',
					'Want a price for your building? Request a free [Broker Opinion of Value](/contact/?intent=bov).',
				],
			},
			{
				heading: 'How to Choose a Broker to Sell Your Rent-Controlled Apartment Building',
				paragraphs: [
					'A rent-controlled building is priced on details a general agent may not work with often: each unit’s rent, how far it sits below market, how long each tenant has lived there, and what the City’s rules allow next.',
					'Ask for addresses, not just a pitch. A broker should be able to point to buildings they have actually sold, explain who bought them, and say what made those deals harder or easier. You can look through our [closed sales](/closed-sales/) and [case studies](/case-studies/).',
					'Be careful with the highest suggested price. A price that assumes market rents on occupied, rent-stabilized units can sit on the market, and buyers will recalculate it from the rent roll anyway.',
					'Our team, [Josh Kaplan](/josh-kaplan/) and [Troy Lucero](/troy-lucero/), represents apartment owners across Los Angeles, including owners of occupied, rent-stabilized buildings. To keep tenants undisturbed before a property is under contract, we generally have buyers tour after an offer is accepted, or show a vacant unit when there is one. A free [Broker Opinion of Value](/contact/?intent=bov) shows how we would price and market your building. Our guide on [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) lists more to check before you sign.',
					'Before you sign a listing agreement, ask every broker you interview these questions and compare the answers.',
				],
			},
			{
				heading: 'How Buyers Price a Rent-Controlled Building',
				paragraphs: [
					'Buyers start with the net operating income (NOI), which is the rent you actually collect minus operating expenses. They divide it by the cap rate they want to earn. Our guide to [how to value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) walks through the math.',
					'Then they look at the loss to lease, the gap between your current rents and what vacant units would rent for today. They give some credit for that upside, but not all of it, because they cannot count on when a unit will turn over. They also build in the City’s yearly limit on increases, covered in our [2026 RSO rent increase guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/).',
					'The mix of tenants matters too. At 453 S Gramercy Pl, most tenants were long-term occupants paying well below market, and we found an off-market buyer experienced with exactly that kind of property, as our [case study](/case-studies/453-s-gramercy-pl-koreatown-apartments/) describes. At 1513 Arlington Ave, vacant units gave buyers a clear way to see the opportunity, which we cover in that [case study](/case-studies/1513-arlington-ave-arlington-heights-apartments/).',
					'Here is how large the gap can be on one of our recent listings. At 3815 Don Tomaso Dr, a six-unit building, in-place rents sat roughly 47% below market, a loss to lease of $4,904 a month. On the income in place, NOI was $79,148 and the cap rate was 6.33%. If the units reached market rents through turnover, NOI would be $129,826 and the cap rate 10.39% at the same price. Those market figures are a projection that depends on turnover, not income a buyer receives on day one, and each buyer must verify them.',
				],
			},
			{
				heading: 'Which Rent Rules Apply to Your Building',
				paragraphs: [
					'The Los Angeles Housing Department (LAHD) says the RSO generally covers rental properties first built on or before October 1, 1978. That includes apartments, condominiums, townhomes, duplexes, accessory dwelling units, and two or more single-family homes on the same parcel. Some newer units that replaced demolished RSO units are covered too.',
					'Most newer buildings are not covered by the RSO. Those that are at least 15 years old generally fall under the statewide [AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/), and the City’s Just Cause Ordinance adds eviction protections for many units outside the RSO.',
					'You can check an address on the City’s ZIMAS map under the Housing tab. Buildings in Santa Monica, West Hollywood, Pasadena, unincorporated Los Angeles County and other cities follow their own rules. We confirm which rules apply before we put a price on a building.',
				],
			},
			{
				heading: 'Can You Evict Tenants Before You Sell?',
				paragraphs: [
					'Not in order to sell. On its page about no-fault evictions for RSO units, LAHD states that a landlord cannot evict a tenant in order to sell the property, unless the property is owned by the federal government.',
					'The RSO does allow some no-fault evictions for other reasons, such as owner or family occupancy or removing units from the rental market. They require filings with LAHD and relocation assistance, and they can limit what a unit may rent for later. Do not start one to prepare for a sale without advice from a landlord-tenant attorney.',
				],
			},
			{
				heading: 'Vacant Units: What Rent Can the Next Owner Charge?',
				paragraphs: [
					...RENT_EMERGENCY_NOTE,
					'Usually, yes. In an RSO building, LAHD’s rent increase bulletin says the rent for the next tenant may be raised to any amount if the last tenant left voluntarily, was evicted for not paying the legal rent or for an uncured violation of the rental agreement, or signed the City’s disclosure notice and then a cash-for-keys agreement. That is why vacant units are attractive to buyers.',
					'There are exceptions. After a vacancy for other reasons, LAHD says the rent must stay the same. Its examples include an eviction so the landlord, a family member or a resident manager could move in, even if that person later moves out. State law also lets cities limit rents on units withdrawn under the Ellis Act and rented again within five years, and it limits resets in some other cases, such as certain uncorrected code violations.',
					'Keep a record of why each vacant unit became vacant, with dates and documents. A buyer will ask. In buildings covered only by AB 1482, state law generally lets the owner set the starting rent for a new tenancy when no tenant from the prior tenancy remains.',
				],
			},
			{
				heading: 'Cash for Keys Before a Sale',
				paragraphs: [
					'A tenant buyout, often called cash for keys, is a written agreement in which a landlord pays a tenant to move out voluntarily. In RSO units it is regulated by the City’s Tenant Buyout Notification Program. A tenant does not have to accept an offer.',
					'A buyout is not automatically worth its cost. Compare what you would pay with what a buyer would actually add to the price for that unit delivered vacant, and talk to a landlord-tenant attorney before you offer or sign anything.',
					'LAHD says the steps below apply. If they are not followed, the tenant may cancel the agreement at any time.',
				],
			},
			{
				heading: 'Showings, Inspections and Estoppels With Tenants in Place',
				paragraphs: [
					'California law lets a landlord enter to show a unit to prospective or actual buyers, but only with proper notice. You generally must give written notice with the date, approximate time and purpose, and 24 hours is presumed reasonable. Unless the tenant agrees otherwise at the time, entry is during normal business hours.',
					'For buyer showings only, notice may be given by phone or in person if you or your agent told the tenant in writing, within the previous 120 days, that the property is for sale and that you may contact them orally. Leave written evidence of the entry inside the unit. A landlord may not abuse the right of access or use it to harass a tenant, and the City’s Tenant Anti-Harassment Ordinance applies to all residential units in Los Angeles.',
					'To avoid disturbing tenants before a property is under contract, we generally have buyers tour after their offer is accepted. When a building has a vacant unit, we can show that one before then. Ask any broker you interview how they will schedule showings. Buyers also commonly ask tenants to sign estoppels, short statements confirming their rent, deposit and lease dates. Check what each lease says about signing one.',
				],
			},
			{
				heading: 'Security Deposits and the New-Owner Notice',
				paragraphs: [
					'Before a voluntary sale, California law requires the seller to give the buyer a written statement showing the security deposits remaining, any lawful deductions, and whether each deposit is being transferred or returned.',
					'If a deposit is transferred, the tenant must be told in writing, by personal delivery or first-class mail, including the amount, any claims against it, and the new owner’s name, address and phone number. If the transfer rules are not followed, the buyer can be jointly liable with the seller, which is why buyers check this closely.',
					'The new owner or manager also has 15 days to give tenants the updated owner and manager information required by Civil Code section 1962. For RSO units, LAHD says rent cannot legally be collected unless the annual registration is current, so the registration should be in order before closing.',
				],
			},
			{
				heading: 'What to Gather Before You List',
				paragraphs: [
					'Clean files protect your price. Buyers will compare every number with a document, and gaps lead to lower offers or delays in escrow.',
				],
			},
			{
				heading: 'Talking With Your Tenants',
				paragraphs: [
					'Tell tenants about a sale honestly, and do not promise anything on a buyer’s behalf. Most tenants want to know that their lease and their rent stay the same, and in a sale of an occupied building they generally do. A short note about what to expect, and later who to pay and who to call for repairs, prevents most problems.',
				],
			},
			{
				heading: 'Measure ULA and Other Costs of Selling',
				paragraphs: [
					'Rent rules are only part of the picture. For buildings priced near $5.4 million or $10.9 million inside the City of Los Angeles, the Measure ULA transfer tax can change what you net, as we explain in our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/). If you are still deciding whether to sell, start with [seven questions to ask first](/insights/should-i-sell-my-la-apartment-building/), and see our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) for how the process runs from pricing to closing.',
				],
			},
			{
				heading: 'Start With a Number',
				paragraphs: [
					'We help owners [sell occupied, rent-controlled apartment buildings](/sell-apartment-building-los-angeles/) across Los Angeles every year. Start with our [free property value calculator](/property-value/), then request a free [Broker Opinion of Value](/contact/?intent=bov) and we will walk you through how your rent roll, your tenants, and your timeline affect your price.',
					'This article is general information, not legal advice. Rent control and tenant laws are detailed and change, so please confirm how they apply to your building with a landlord-tenant attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: RSO Units, No-Fault Evictions](https://housing.lacity.gov/rental-property-owners/rso-units-no-fault-evictions)',
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
					'[LAHD: Tenant Buyout Notification Program](https://housing.lacity.gov/rental-property-owners/tenant-buyout-notification-program)',
					'[LAHD: Owning a Rent Stabilized Property](https://housing.lacity.gov/rental-property-owners/owning-a-rent-stabilized-property)',
					'[LAHD: Renter Protections](https://housing.lacity.gov/renter-protections-2)',
					'[California Civil Code section 1954 (entry and showings)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954)',
					'[California Civil Code section 1950.5 (security deposits)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5)',
					'[California Civil Code section 1962 (owner information)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1962)',
					'[California Civil Code section 1947.12 (AB 1482 rent limits)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[California Civil Code section 1954.53 (initial rent after a vacancy)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.53)',
					'[California Government Code section 7060.2 (rents after an Ellis Act withdrawal)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=7060.2)',
				],
			},
		],
	},
	{
		slug: 'capital-gains-depreciation-recapture-selling-la-apartment-building',
		author: 'troy-lucero',
		title: 'Capital Gains and Depreciation Recapture When You Sell an LA Apartment Building',
		seoTitle: 'Capital Gains & Depreciation Recapture: LA Apartment Sale',
		description:
			'Selling an LA apartment building? How federal and California capital gains tax and depreciation recapture work, and how a 1031 exchange can defer both.',
		date: '2026-10-15',
		image: {
			src: '/images/insights/capital-gains-depreciation-recapture.webp',
			alt: "Graphic: federal capital gains rates of 0%, 15%, or 20%, depreciation recapture of up to 25%, and California taxing gains as ordinary income.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Why the Tax Bill Surprises Many Owners',
				paragraphs: [
					'For many apartment owners, the biggest cost of selling is not the commission. It is the tax. Owners who bought years ago, and who have been taking depreciation deductions every year since, are often surprised by how much of the sale price is taxable. Understanding the pieces before you list lets you plan around them instead of discovering them at closing.',
				],
			},
			{
				heading: 'How Your Gain Is Figured',
				paragraphs: [
					'Your taxable gain is generally the amount you realize from the sale, after selling costs, minus your adjusted basis. Your adjusted basis starts with what you paid for the property, adds the cost of capital improvements, and subtracts the depreciation you took or were allowed to take. Because depreciation lowers your basis every year, a building that has been depreciated for decades can have a basis far below what you paid.',
				],
			},
			{
				heading: 'Federal Capital Gains Tax',
				paragraphs: [
					'If you owned the property for more than a year, the gain is generally a long-term capital gain, taxed at 0%, 15%, or 20% federally depending on your taxable income. According to the IRS, the 20% rate applies once income is above the threshold for the 15% rate, and those thresholds are adjusted every year. Sellers with a large gain often land in the 15% or 20% bracket, because the gain itself counts toward taxable income.',
					'High-income sellers may also owe the 3.8% net investment income tax, which applies to net gains from selling real estate when income is above certain levels, for example $200,000 for a single filer and $250,000 for a married couple filing jointly.',
				],
			},
			{
				heading: 'Depreciation Recapture',
				paragraphs: [
					'Residential rental property is generally depreciated over 27.5 years, which gives owners a deduction every year they hold it. When you sell, the part of your gain that comes from that depreciation is not taxed at the regular capital gains rates. The IRS treats it as unrecaptured section 1250 gain, taxed at a maximum federal rate of 25%. The IRS generally measures this by the depreciation you were allowed to take, whether or not you claimed it, so it is not something an owner can avoid by skipping the deductions.',
					'In plain terms: the depreciation deductions lowered your taxes while you owned the building, and when you sell, the IRS takes some of that benefit back. The amount of depreciation you took becomes the first slice of your gain and is taxed at up to 25%; any growth in price beyond that is taxed at the regular capital gains rates. The example below walks through the numbers.',
				],
			},
			{
				heading: 'California Taxes the Gain Too',
				paragraphs: [
					'California does not have a lower rate for capital gains. According to the Franchise Tax Board, all capital gains are taxed as ordinary income. For a seller with a large gain, that means the state tax can be substantial on top of the federal tax.',
				],
			},
			{
				heading: 'Ways Owners Manage the Tax',
				paragraphs: [
					'There are legitimate ways to reduce, defer, or time the tax, and the right one depends on your situation. A few of the most common are below.',
					'A 1031 exchange. If you reinvest the proceeds into like-kind investment property, you can defer both the capital gains tax and the depreciation recapture. The rules are strict, including 45 days to identify a replacement property and 180 days to close. Read our [1031 exchange guide](/1031-exchanges/) and our article on [exchanging into triple-net properties](/insights/1031-exchange-into-triple-net-properties/).',
					'Timing the sale. Closing in December or January puts the gain in a different tax year, which can matter for your overall income. See our article on [timing a sale before year-end](/insights/selling-la-apartment-building-before-year-end/).',
					'Estate planning. Property inherited at death generally receives a new, stepped-up basis, which can eliminate much of the gain for heirs. If you are handling a building after an owner’s death, see our [trust and estate sales](/trust-and-estate-sales/) page.',
					'Records. Keep documentation of capital improvements you have made over the years, since they add to your basis and reduce your gain.',
				],
			},
			{
				heading: 'Do Not Forget the Other Costs of Selling',
				paragraphs: [
					'Income tax is only part of what comes out of a sale. If your building is priced near $5.4 million or $10.9 million inside the City of Los Angeles, the Measure ULA transfer tax can matter just as much, as we explain in our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/). And if you are still deciding whether selling makes sense, our [seven questions to ask first](/insights/should-i-sell-my-la-apartment-building/) is a good place to start.',
				],
			},
			{
				heading: 'Plan Before You List',
				paragraphs: [
					'The best time to talk about taxes is before you list, not after you are under contract. Bring your CPA into the conversation early, and we will help with the real estate side: what your building is likely to sell for, what a buyer will pay, and how timing and structure affect your options. Start with our [free property value calculator](/property-value/) or request a free [Broker Opinion of Value](/contact/?intent=bov).',
					'This article is general information, not tax or legal advice. Tax rules and income thresholds change, so please confirm everything with your CPA or tax attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[IRS Topic No. 409: Capital gains and losses](https://www.irs.gov/taxtopics/tc409)',
					'[IRS Topic No. 559: Net investment income tax](https://www.irs.gov/taxtopics/tc559)',
					'[IRS Publication 527: Residential Rental Property](https://www.irs.gov/publications/p527)',
					'[IRS Publication 544: Sales and Other Dispositions of Assets](https://www.irs.gov/publications/p544)',
					'[California Franchise Tax Board: Capital gains and losses](https://www.ftb.ca.gov/file/personal/income-types/capital-gains-and-losses.html)',
				],
			},
		],
	},
	{
		slug: 'measure-ula-2026-thresholds-selling-la-apartment-building',
		author: 'troy-lucero',
		title: 'Selling Near a Measure ULA Threshold? Why Price and Timing Matter',
		seoTitle: 'Measure ULA 2026 Thresholds: What LA Apartment Sellers Owe',
		description:
			'Measure ULA thresholds rose to $5.4M and $10.9M. See how a price just over the line can cut your net proceeds, and what LA apartment sellers can do.',
		date: '2026-10-15',
		updated: '2026-12-07',
		image: {
			src: '/images/insights/measure-ula-thresholds.webp',
			alt: "Graphic: a building sold for $5,400,000 owes no Measure ULA tax, but at $5,400,001 the 4% tax applies to the full price, about $216,000.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'What Changed on July 1, 2026',
				paragraphs: [
					'Measure ULA is the City of Los Angeles transfer tax, often called the mansion tax, on property sales above a set price. Its price thresholds are adjusted for inflation every year, and the latest adjustment applies to sales closing after June 30, 2026. The thresholds are now $5.4 million and $10.9 million, up from $5.3 million and $10.6 million a year earlier.',
					'Sales above $5.4 million but below $10.9 million pay a 4% ULA tax. Sales at $10.9 million or more pay 5.5%. The tax applies only to property inside the City of Los Angeles, and it is in addition to the City\u2019s regular transfer tax of 0.45%.',
				],
			},
			{
				heading: 'Why a Price Just Over the Line Costs So Much',
				paragraphs: [
					'The key detail is that the tax is not marginal. The ULA tax applies to the entire sale price, not only the portion above the threshold. A building that sells for $5,400,000 owes no ULA tax. A building that sells for $5,400,001 owes 4% of the full price, about $216,000.',
				],
			},
			{
				heading: 'The Dead Zone Above Each Threshold',
				paragraphs: [
					'That creates a stretch of prices where a higher number puts less money in your pocket. At $5.5 million, a seller keeps $120,000 less after ULA than at $5.4 million, and it takes a price of about $5.625 million to net the same. The pattern repeats at the upper line: a sale at $10.9 million leaves about $67,500 less than a sale at $10.8 million, and the price has to reach roughly $10.97 million to catch up.',
					'The figures above are before commissions, the regular transfer tax, and other closing costs, so your actual numbers will differ, but the shape of the problem does not. Also keep in mind that the tax is calculated on the gross value of the sale, including any loan the buyer assumes, so assuming debt does not lower the taxable amount.',
				],
			},
			{
				heading: 'What Sellers Near a Threshold Can Do',
				paragraphs: [
					'If your building is priced near either number, a few things are worth weighing before you list.',
					'Price with the threshold in mind. Sometimes a modest price adjustment leaves you with more money than a higher price that crosses the line. We model your net proceeds at several price points before you list, not after you are under contract.',
					'Watch the calendar. The thresholds are adjusted each year for inflation, so a building priced just above a line today may fall under it after the next adjustment. If you are close, ask us how your closing date interacts with the adjustment.',
					'Do not count on a 1031 exchange to reduce the tax. A 1031 exchange can defer your capital gains tax, but it does not exempt a sale from Measure ULA, and exchanges are not among the exemptions the City lists. The tax is calculated on the sale of your building either way. An exchange is still a powerful tool for the gain, and you can read more in our guide to [1031 exchanges](/1031-exchanges/), but it solves a different problem.',
					'Know who the buyer is. In narrow cases the buyer matters. Sales to certain qualified affordable housing nonprofits and to government agencies are exempt from ULA, and the exemption for qualified affordable housing organizations has to be requested through the Los Angeles Housing Department. For most private sales it will not apply, but it is worth asking. A new, narrow exemption for residential property damaged or destroyed in the January 2025 Palisades Fire also exists if the sale qualifies, as the Where Things Stand section below explains.',
				],
			},
			{
				heading: 'Own a Building in West Hollywood or Santa Monica?',
				paragraphs: [
					'Measure ULA stops at the City of Los Angeles line. West Hollywood is a separate city, so ULA does not apply there, and West Hollywood has no city transfer tax of its own. See our [West Hollywood multifamily page](/submarkets/west-hollywood/) for a side-by-side example. ULA does not apply in Santa Monica either, but that city has its own version, Measure GS, which takes 5.6% of the full price at $8 million and up. Our [Santa Monica page](/submarkets/santa-monica/) shows how that line works.',
				],
			},
			{
				heading: 'Where Things Stand Today',
				paragraphs: [
					'There has been a lot of talk about changing Measure ULA, but the rates and thresholds above are still the current rules. In July 2026, the Los Angeles City Council shelved a proposal to put an exemption for new multifamily construction on the November ballot, so that measure did not go before voters.',
						'One narrow change did go to voters. On November 3, 2026, City of Los Angeles voters considered Measure TE (shown on the ballot as Proposition TE), a one-time exemption from the ULA tax for residential property damaged or destroyed in the January 2025 Palisades Fire. Unofficial results showed it passing with a clear majority. As the City\u2019s voter pamphlet describes it, the exemption applies only if the damage is verified by the Department of Building and Safety, the seller owned the property on January 7, 2025, and the sale closes between January 7, 2025 and January 6, 2030. Sales that already paid the tax can apply for a refund. It does not change the 4% and 5.5% rates or the $5.4 million and $10.9 million lines for any other sale, so for a building outside that group nothing above changes.',
						'Rules like this can change, so we confirm the current thresholds and exemptions with the City\u2019s Office of Finance before we price any building near a line.',
				],
			},
			{
				heading: 'Run the Numbers Before You List',
				paragraphs: [
					'If your building could land near $5.4 million or $10.9 million, the time to look at the math is before you set a price. Try our [Measure ULA calculator](/measure-ula-calculator/) to see your transfer taxes and net proceeds at any price, start with our [free property value calculator](/property-value/) for a quick range, then request a [free Broker Opinion of Value](/contact/?intent=bov) and we will show you what you would net at different prices and closing dates. If you are deciding whether to sell at all, read our guide to [holding or selling under Measure ULA](/insights/measure-ula-hold-or-sell-la-apartment-building/).',
					'Planning around year-end? Our article on [timing a sale before December 31](/insights/selling-la-apartment-building-before-year-end/) covers how closing dates affect your taxes.',
					'This article is general information, not tax or legal advice. Please confirm how Measure ULA applies to your sale with your CPA or tax attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[City of Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[Apartment Association of Greater Los Angeles: Measure ULA update on the July 2025 thresholds](https://members.aagla.org/news/city-of-la-measure-ula-update--increased-thresholds-eff-july-1st-)',
					'[Bisnow: LA City Council kills ballot measure for ULA multifamily exemption](https://www.bisnow.com/los-angeles/news/construction-development/ballot-measure-to-exempt-new-housing-construction-from-ula-dead-after-council-vote-135271)',
						'[City of Los Angeles Clerk: Proposition TE, November 2026 voter information pamphlet](https://cityclerk.lacity.org/election/Measure_TE.pdf)',
				],
			},
		],
	},
	{
		slug: 'el-nino-2026-la-apartment-owners-checklist',
		author: 'troy-lucero',
		title: 'El Niño Emergency Declared: What LA Apartment Owners Should Know',
		seoTitle: 'El Niño 2026: What LA Apartment Owners Should Do Now',
		description:
			'California and LA County have declared El Niño emergencies. What it means for rent increases, insurance, and your building, plus a prep checklist.',
		date: '2026-09-28',
		updated: '2026-11-30',
		image: {
			src: '/images/insights/el-nino-owner-alert.webp',
			alt: 'Illustration of a Spanish-style apartment building in heavy rain, with an El Niño owner checklist: buy flood coverage now, photograph roofs and ceilings, book your roofer and plumber, give tenants one number to report leaks, and fix leaks fast.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'What Was Declared',
				paragraphs: [
					'On September 21, 2026, Governor Newsom proclaimed a statewide state of emergency ahead of what forecasters expect to be a very strong El Niño this winter. The proclamation cites a better than 90% chance of a very strong event, and it directs state agencies to pre-position flood-fighting supplies, equipment, and personnel before the storms arrive.',
					'Local governments have followed. The City of Long Beach proclaimed a local emergency the same day, and Los Angeles County Supervisor Hilda Solis issued a county proclamation on September 23. These declarations are mostly about preparedness and coordination, but for apartment owners they also raise a practical question about rent increases.',
				],
			},
			{
				heading: 'What It Means for Rent Increases',
				paragraphs: [
					'When a governor declares an emergency, California’s price gouging law (Penal Code section 396) ordinarily kicks in automatically. Among other things, it generally prohibits landlords from raising rents more than 10% above pre-emergency levels. According to the California Apartment Association, the governor’s El Niño proclamation expressly suspends those restrictions “at this time,” so the statewide declaration does not currently impose the 10% cap. The governor could change that later.',
					'Local emergency declarations are a separate question. The California Apartment Association notes that a local declaration can trigger its own price gouging protections independent of the state proclamation. The news coverage we reviewed of the LA County and Long Beach proclamations did not address rent limits either way, so an owner planning an increase above 10% should confirm the rules for their city with an attorney or apartment association before sending the notice.',
					'Update, November 30, 2026: the Mayor of Los Angeles [declared a local emergency](https://mayor.lacity.gov/news/mayor-bass-signs-local-emergency-declaration-urges-angelenos-work-home-tuesday-due-dangerous) ahead of a winter storm. The announcement does not mention rent. However, the [California Attorney General](https://oag.ca.gov/consumers/pricegougingduringdisasters) says state price gouging protections apply immediately after a city’s executive officer declares an emergency, generally for 30 days, and officials can extend them. They cover rental housing and generally bar raising the rent by more than 10% above what was previously charged or advertised, for current and prospective tenants. Before raising any City of Los Angeles rent by more than 10%, including on a vacant unit, talk to an attorney.',
					'Your normal limits still apply regardless. If your building is covered by the LA Rent Stabilization Ordinance or by AB 1482, those caps are unaffected. For the current AB 1482 numbers, see our article on the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/).',
				],
			},
			{
				heading: 'Why Older LA Buildings Are the Most Exposed',
				paragraphs: [
					'Los Angeles apartment buildings are often older, and older buildings tend to have the features that struggle in a heavy, sustained rain: flat roofs that pond water, parapets and roof flashing that have aged, and drains and downspouts that have not been cleaned or tested in years. Subterranean and driveway-level parking can take on water fast when drainage backs up. A small amount of maintenance now is far cheaper than a five-figure repair in January.',
				],
			},
			{
				heading: 'What Mom-and-Pop Owners Should Do Before the Rains',
				paragraphs: [
					'Check rent increases first. Before sending any increase above 10%, confirm whether a local emergency order applies to your city, as described above.',
					'Clear and test your drainage. Clear roofs, gutters, and downspouts, and test drains and sump pumps in driveways and subterranean parking.',
					'Treat leaks as a habitability issue. California law requires rental housing to be kept habitable, which includes weather protection and working drainage. A slow response to a leak can turn into mold complaints, withheld rent, or a code enforcement case. Fix leaks quickly and keep a record of each repair.',
					'Review your insurance now. Standard property insurance policies generally exclude flood damage. Flood policies through the National Flood Insurance Program usually do not take effect until 30 days after purchase, so waiting for the first storm is too late. While you are at it, check your deductible and whether you carry loss-of-rents coverage.',
					'Take photos and video today. A record of your roof, ceilings, and parking areas before the rain makes an insurance claim much easier to prove.',
					'Line up contractors early. Roofers, plumbers, and water damage cleanup companies get booked solid once the storms start, so have their numbers ready before you need them.',
					'Tell your tenants the plan. Give them one number or email address to report leaks, and show them where the water shutoff is. Non-emergency inspections still generally require 24 hours’ written notice before entering a unit.',
					'If you own on a hillside or near a recent burn area, take extra care. Buildings below slopes or near the Palisades and Eaton burn areas face added risk from mudflows and debris flows, so check drainage and retaining walls first. Los Angeles County Public Works offers property-specific preparedness guidance at 800-933-0930, and more information is at ready.lacounty.gov.',
				],
			},
			{
				heading: 'Deferred Maintenance and Your Building’s Value',
				paragraphs: [
					'A wet winter has a way of exposing deferred maintenance, and buyers price it in. If you are thinking about selling, or just want to know where your building stands, we are glad to take a look. Start with a [free Broker Opinion of Value](/contact/?intent=bov), or try our [free property value calculator](/property-value/).',
					'This article is general information, not legal, insurance, or tax advice. Rules can change as emergency declarations are updated, so please confirm the details for your property with a qualified professional.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[Governor’s El Niño emergency proclamation, September 21, 2026](https://www.gov.ca.gov/2026/09/21/governor-newsom-proclaims-state-of-emergency-to-bolster-statewide-el-nino-preparedness-protect-california/)',
					'[California Apartment Association: Newsom proclaims statewide El Niño emergency but suspends price gouging restrictions](https://caanet.org/newsom-proclaims-statewide-el-nino-emergency-but-suspends-price-gouging-restrictions/)',
					'[MyNewsLA: Solis issues LA County emergency proclamation ahead of El Niño](https://mynewsla.com/weather/2026/09/24/solis-issues-la-county-emergency-proclamation-ahead-of-el-nino-2/)',
					'[NBC Los Angeles: Long Beach declares local emergency over possibly strong El Niño season](https://www.nbclosangeles.com/news/local/long-beach-local-emergency-el-nino/3945449/)',
				],
			},
		],
	},
	{
		slug: 'selling-la-apartment-building-before-year-end',
		author: 'troy-lucero',
		title: 'Thinking About Selling? The Year-End Clock Starts Now',
		seoTitle: 'Selling an LA Apartment Building Before Year-End: Timeline',
		description:
			'An LA apartment sale often takes 2 to 3½ months. Here is how to time a December or January close, and what it means for a 1031 exchange.',
		date: '2026-09-25',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/year-end-sale-timeline.webp',
			alt: 'Timeline graphic for closing this year: list by mid-September, go through offers and escrow from September to December, and close by December 31. A planning guide, not a guarantee.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Decide on Your Tax Year Early',
				paragraphs: [
					'If you are thinking about selling your apartment building, decide early which tax year you want the sale to land in. In general, a sale is reported for the year it closes, not the year you list it or sign the contract, so the calendar matters more than most owners expect.',
				],
			},
			{
				heading: 'How Long an LA Apartment Sale Typically Takes',
				paragraphs: [
					'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing: a few weeks of marketing to get under contract, then about 60 to 75 days from the opening of escrow to closing. Due diligence usually takes the first 10 to 14 days of escrow. Every deal is different, and pricing, buyer financing, and due diligence can all move the date, but that range is a useful planning number.',
					'Work backward from that and the year-end picture gets clear. To give yourself a realistic chance of closing by December 31, plan to be on the market by mid-September. An October listing can still make it if marketing and escrow move quickly, but there is little room for delay. List in November or later and you are likely to close in the following year.',
				],
			},
			{
				heading: 'December Close vs. January Close',
				paragraphs: [
					'Neither is automatically better. A December close puts the gain on your 2026 return. A January close pushes that tax bill out a full year. Which one works for you depends on your income this year and next, your other deductions and plans, and where you want the proceeds to go, which is a conversation to have with your CPA before you list, not after you are under contract.',
				],
			},
			{
				heading: 'If You Are Planning a 1031 Exchange, the Calendar Matters Even More',
				paragraphs: [
					'A 1031 exchange gives you 45 days from closing to identify a replacement property and 180 days to close on it. There is a catch for year-end sales: the 180 days ends early if your tax return for the year of the sale is due first, unless you file an extension. With a December sale, the 180 days would run past the April tax deadline, so ask your CPA about filing an extension to keep the full window.',
					'For a closer look at how exchanges work, see our guide to [1031 exchanges](/1031-exchanges/) and our article on [why LA apartment owners are exchanging into triple-net properties](/insights/1031-exchange-into-triple-net-properties/).',
				],
			},
			{
				heading: 'Start With Your Goals, Then Build the Timeline',
				paragraphs: [
					'The right timeline starts with what you want the sale to accomplish: a particular tax year, a particular price, or a smooth handoff into a 1031 exchange. From there, the first step is knowing what your building is worth. You can get a quick range from our [free property value calculator](/property-value/), and a free Broker Opinion of Value gives you a number grounded in your building’s actual rents, condition, and unit mix.',
					'If you want a sale timeline built around your goals, we would be glad to map it out with you. Reach out to Josh Kaplan or Troy Lucero at Highlight Multifamily Group.',
					'This article is general information, not tax or legal advice. Please talk with your CPA or tax attorney about how the timing of a sale affects you.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[IRS: Instructions for Form 8824 (like-kind exchange deadlines)](https://www.irs.gov/instructions/i8824)',
					'[IRS: Like-kind exchanges, real estate tax tips](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
				],
			},
		],
	},
	{
		slug: 'ab-1482-rent-cap-2026',
		author: 'troy-lucero',
		title: "AB 1482's 8.7% Rent Cap: What It Means for Post-1978 LA Apartment Buildings",
		seoTitle: 'AB 1482 Rent Cap 2026: What LA Apartment Owners Need to Know',
		description:
			'The AB 1482 rent cap reset on August 1, 2026. See the new 8.7% LA maximum, which buildings it covers, and why it matters when you buy or sell.',
		date: '2026-09-15',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/ab-1482-rent-cap.webp',
			alt: "Graphic: the AB 1482 rent cap is the CPI change of 3.7% plus 5%, a maximum annual increase of 8.7%.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'What AB 1482 Actually Caps',
				paragraphs: [
					"Assembly Bill 1482, California's statewide Tenant Protection Act, has capped most residential rent increases since 2020 at whichever is lower: 10%, or 5% plus the percentage change in the regional Consumer Price Index (CPI) over the prior year. That CPI figure is not fixed. It is recalculated each year, region by region, which means the actual dollar ceiling on a rent increase moves annually even though the law itself has not changed.",
					'To see what an annual increase adds to your building’s income, value and refinance proceeds, try our [rent increase calculator](/rent-increase-calculator/).',
				],
			},
			{
				heading: 'Why This Matters Specifically for Post-1978 LA Buildings',
				paragraphs: [
					"Los Angeles' own Rent Stabilization Ordinance (RSO) covers apartment buildings with a certificate of occupancy issued on or before October 1, 1978, and sets its own, generally lower annual increase limit. Buildings built after that date typically fall outside the local RSO entirely.",
					"For those non-RSO buildings, once they age past AB 1482's own 15-year exemption for new construction, the statewide AB 1482 formula, not the city's ordinance, is what actually limits how much you can raise rent each year. For a large share of LA's post-1978 apartment stock, this CPI-based number is the real ceiling owners are working within.",
				],
			},
			{
				heading: 'The New Maximum, Effective August 1, 2026',
				paragraphs: [
					'For increases effective on or after August 1, 2026, the Los Angeles-Long Beach-Anaheim region’s CPI change came in at 3.7%, putting the maximum allowable increase at 8.7%, the CPI change plus 5%. That is up from the prior year’s cap of 8.0% (3.0% CPI plus 5%).',
				],
			},
			{
				heading: 'Which Number Applies, and When',
				paragraphs: [
					'Under Civil Code section 1947.12, the CPI figure that applies depends on the increase’s effective date. An increase effective before August 1, 2026 uses the prior year’s CPI change (3.0% for the LA-Long Beach-Anaheim region, an 8.0% maximum). An increase effective on or after August 1, 2026 uses the new figure (3.7%, an 8.7% maximum). All percentages are rounded to the nearest tenth of a point.',
					'These figures come from the Apartment Association of Greater Los Angeles (AAGLA), citing the U.S. Bureau of Labor Statistics and the California Department of Industrial Relations, and they are updated on this same cycle every year.',
				],
			},
			{
				heading: 'Why This Matters When You Are Buying or Selling',
				paragraphs: [
					'For a buyer underwriting a non-RSO, value-add deal, the AB 1482 cap is a real, legal ceiling on how quickly in-place rents can be brought to market, and it is worth confirming against the actual current figure rather than a remembered number from a prior year.',
					"For an owner deciding whether and when to push a rent increase, knowing the precise, current cap avoids both leaving money on the table and inadvertently exceeding a limit that moves every year on the same August 1 cycle.",
					'This is general market information, not legal advice. Confirm the applicable cap and its exact application to your property with your attorney or property manager before implementing any increase.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[California Attorney General: Limits on rent increases (current caps by region)](https://oag.ca.gov/rentcaps)',
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
				],
			},
		],
	},
	{
		slug: 'utility-bill-diligence-la-apartment-owners',
		author: 'troy-lucero',
		title: 'Why Diligent LA Apartment Owners Track Their Utility Bills Every Month',
		seoTitle: 'Why LA Apartment Owners Should Track Utility Bills',
		description:
			'A quiet water leak can cost an owner $100K+ in property value. Two real LA examples, the cap rate math, and the monthly habit that catches it early.',
		date: '2026-09-14',
		image: {
			src: '/images/insights/utility-bill-leak-value.webp',
			alt: "Graphic: an undetected leak costing $8,000 a year can suppress property value by about $114,000 at a 7% cap rate.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'An Expense Owners Often Overlook',
				paragraphs: [
					'Rent collection gets constant attention. Every owner knows exactly who paid, who is late, and what is owed. Utility bills rarely get the same scrutiny. They get paid on autopilot, whether by the owner directly or by a property management company, and the assumption is usually that the number is just what it is that month.',
					'That assumption is the problem. A water, sewer, or gas bill is not a fixed cost. It moves for real reasons, and one of the most common reasons is one nobody wants: a leak that started running and never got noticed.',
				],
			},
			{
				heading: 'The Real Risk: A Leak That Runs for Months',
				paragraphs: [
					'In our experience, the biggest risk is not a one-time billing error. It is usually a plumbing leak that starts quietly, does not get caught, and keeps running for months, sometimes closer to a year, before anyone connects it to the bill.',
					'A leak like that does not announce itself. It just shows up as a slightly higher number every month, easy to miss if nobody is actually comparing bills month over month.',
				],
			},
			{
				heading: 'What We See When We Take On a New Listing',
				paragraphs: [
					'When we first put together a Broker Opinion of Value, we work from normalized expenses, a reasonable estimate of what the property should be running. It is not until we actually sign the listing and pull the real bills, water, sewer, trash, insurance, that we get a true picture of how the property has actually been operating.',
					'This has happened to us more than once. In the last 12 months alone, it happened twice.',
					'On one property, a 10-unit building in Pico-Union managed by a professional property management company, we noticed a large jump in the water bill that had started roughly a year earlier and never came back down. We recommended bringing in a plumber to check the property for leaks. They found one. Once it was fixed, the water bill normalized almost immediately. That undetected leak cost the owner about $8,000 in extra water expense that could have been avoided if it had been caught when it started.',
					'On another property, a 7-unit building in Koreatown, the same pattern played out on a smaller scale. We caught the jump, recommended a plumber, and a leak was found and fixed. Catching that one saved the owner roughly $4,000.',
				],
			},
			{
				heading: 'Translating an $8,000 Water Bill Into $114,000 of Lost Value',
				paragraphs: [
					'$8,000 or $4,000 a year does not sound like a lot of money on its own. But an apartment building is not valued on its expenses in isolation, it is valued on its net operating income, capitalized at a market cap rate. Using a rough 7% cap rate, that extra $8,000 a year in water expense translates to roughly $114,000 in suppressed property value. The $4,000 overspend translates to roughly $57,000.',
					'That is the part that catches most owners off guard. A leak that seems like a maintenance headache is actually a value problem, and at the cap rates apartment buildings trade at, a fairly small monthly overspend has an outsized effect on what the property is ultimately worth.',
				],
			},
			{
				heading: 'The Best Way to Catch It: Track Your Expenses as a Percentage',
				paragraphs: [
					'Our advice to owners is simple: do not just track whether a utility bill was paid, track what percentage of your total monthly expenses that bill represents, in a spreadsheet, updated every month.',
					'Watch that percentage over time. If your water bill jumps from making up roughly 35% of your monthly expenses one month to 45% the next, that kind of jump is a red flag on its own, regardless of the dollar amount, and it is reason enough to get a plumber out to check for leaks before it runs for another month, let alone another year.',
				],
			},
			{
				heading: 'Proactive Diligence Pays Off, Whether or Not You Are Selling',
				paragraphs: [
					'Even if you have no plans to sell right now, catching a leak early instead of a year later is real, ongoing savings straight to your bottom line. And if you are getting ready to bring a property to market, cleaning up an expense like this before you list is one of the more direct ways to protect, or improve, what you can ask for it.',
					'If you are not sure whether your property’s expenses are running the way they should be, we are glad to take a look.',
				],
			},
		],
	},
	{
		slug: '1031-exchange-into-triple-net-properties',
		author: 'troy-lucero',
		title: 'Why LA Apartment Owners Are 1031 Exchanging Into Triple-Net Properties',
		seoTitle: '1031 Exchange Into Triple-Net (NNN) Properties for LA Owners',
		description:
			'How LA apartment owners use a 1031 exchange to move into passive triple-net (NNN) investments, with a real example: a 24-unit sale into two NNN properties.',
		date: '2026-08-28',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/1031-exchange-triple-net.webp',
			alt: "Graphic: a 1031 exchange from apartments into triple-net properties, with 45 days to identify and 180 days to close.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'What Is a 1031 Exchange?',
				paragraphs: [
					'A 1031 exchange, named for Section 1031 of the Internal Revenue Code, lets you sell an investment property and defer the capital gains tax you would otherwise owe, as long as you reinvest the proceeds into another investment property of equal or greater value. The tax isn’t eliminated; it’s deferred until you eventually sell without exchanging again.',
					'The catch is that you can never touch the sale proceeds directly. A Qualified Intermediary (QI) holds the funds from your sale and uses them to purchase your replacement property on your behalf, and the entire process runs against two strict IRS deadlines, shown below, that determine whether the exchange holds up.',
				],
			},
			{
				heading: 'When Active Management Stops Making Sense',
				paragraphs: [
					'Owning an apartment building in Los Angeles has gotten harder, not easier, over the last several years. Statewide rent control under AB 1482, local rent stabilization ordinances, rising insurance costs, and the day-to-day reality of tenant turnover and deferred maintenance have pushed a growing number of long-term owners to ask the same question: does this still make sense for me?',
					'For owners nearing retirement, managing a portfolio from out of state, or simply tired of the 2 a.m. phone calls, the answer is often no. But selling outright means a large capital gains tax bill. That is where a 1031 exchange into a triple-net (NNN) property comes in.',
				],
			},
			{
				heading: 'How a 1031 Exchange Makes the Move Tax-Deferred',
				paragraphs: [
					'Multifamily and commercial real estate both qualify as "like-kind" to each other under current tax code, which is what makes an apartment-to-NNN exchange possible in the first place. Once your relinquished property closes escrow, the clock starts on the two deadlines below. Both are hard cutoffs set by the IRS, not guidelines. We start sourcing replacement options before your sale even closes, specifically to protect that window rather than scramble against it.',
				],
			},
			{
				heading: 'Why Triple-Net (NNN) Properties Specifically',
				paragraphs: [
					'In a triple-net lease, the tenant, not the owner, is responsible for property taxes, insurance, and maintenance. For an owner used to fielding maintenance calls and coordinating repairs on an apartment building, that structure is the whole appeal: rent arrives, and there is no roof to fix.',
					'NNN properties are also typically leased to a single commercial tenant on a long-term lease, which means the day-to-day tenant management that comes with dozens of residential units simply goes away. And because NNN opportunities exist all over the country, an exchange out of an LA apartment building is also a natural way to diversify geographically and step outside California-specific rent control exposure entirely.',
				],
			},
			{
				heading: 'A Recent Example: One LA Building, Two NNN Properties',
				paragraphs: [
					'We recently guided a client through exactly this kind of exchange: she sold her 24-unit apartment building here in Los Angeles ([1136 S Alvarado St](/closed-sales/1136-s-alvarado-st-los-angeles-ca-90006/)) and exchanged the proceeds into two separate triple-net properties, one in Florida and one in Georgia. Splitting the exchange across two assets in two different states let her diversify both her tenant risk and her geographic exposure in a single transaction, while fully deferring the capital gains tax on the sale.',
					'As with any multi-property, multi-state exchange, the work was in the coordination: keeping both replacement acquisitions moving in parallel against the same 45- and 180-day clock, and working with NNN specialists in each market to get her comfortable with the tenant, lease terms, and location before committing.',
				],
			},
			{
				heading: 'Is an NNN Exchange Right for Your Building?',
				paragraphs: [
					'Not every owner should exchange into a triple-net property, and not every apartment building is the right one to sell right now. The first conversation is always about your goals: are you trying to stop managing property altogether, reduce your workload without fully exiting real estate, or move capital out of California? The right answer changes the strategy.',
					'If you are considering a sale and want to understand what a 1031 exchange into a passive NNN investment could look like for your specific building, we would be glad to walk through it with you.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[IRS: Instructions for Form 8824 (like-kind exchange deadlines)](https://www.irs.gov/instructions/i8824)',
					'[IRS: Like-kind exchanges, real estate tax tips](https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
				],
			},
		],
	},
	{
		slug: 'la-apartment-cap-rates-and-prices-by-neighborhood-2026',
		author: 'troy-lucero',
		updated: '2026-12-07',
		title: 'LA Apartment Cap Rates and Prices Per Unit by Neighborhood, 2026',
		seoTitle: 'LA Apartment Cap Rates and Price Per Unit by Neighborhood',
		description:
			'What LA apartment buildings sold for in 2026: median price per unit, price per SF, and cap rate ranges for our neighborhoods, from real sales.',
		date: '2026-10-21',
		image: {
			src: '/images/insights/la-apartment-cap-rates-by-neighborhood.webp',
			alt: 'Graphic: what LA apartment buildings really sold for. Median price per unit and cap rate ranges by neighborhood, from real 2026 sales.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'What a Cap Rate Tells You',
				paragraphs: [
					'A capitalization rate, or cap rate, is a building’s net operating income (NOI) divided by its price. If a building earns $100,000 in NOI after operating expenses and sells for $1,600,000, its cap rate is 6.25%. Buyers use it to compare buildings quickly: the lower the cap rate, the more the buyer is paying for each dollar of income.',
					'Cap rates are not the same everywhere. They move with the neighborhood, the age of the building, how much rent control limits future rent growth, the building’s condition, and interest rates. That is why one citywide or countywide number is not very useful, and why we show the neighborhoods one at a time below.',
				],
			},
			{
				heading: 'Where This Data Comes From',
				paragraphs: [
					'The figures below come from sold multifamily properties in Los Angeles County in 2026, taken from CoStar sales data and analyzed by Highlight Multifamily Group. We split the sales by building age, because older buildings generally fall under rent stabilization while buildings built in 1978 or later fall under the statewide AB 1482 cap, and the two groups trade differently. Santa Monica, West Hollywood, and Beverly Hills have their own rent control rules, separate from the City of Los Angeles.',
					'We only show a number when enough sales stand behind it. If a neighborhood did not have enough sales or reported cap rates, the table says so, rather than guessing.',
				],
			},
			{
				heading: 'Pre-1978 (RSO) Buildings by Neighborhood',
				paragraphs: [
					'Older buildings make up most of the sales, so this is the table most owners will care about. Neighborhoods are listed from the highest median price per unit to the lowest.',
				],
			},
			{
				heading: 'Newer Buildings (1978 and Later)',
				paragraphs: [
					'Buildings built in 1978 or later are less common, so only neighborhoods with at least three sales appear here. Where both groups have enough sales, newer buildings generally trade at higher prices per unit than older buildings in the same neighborhood, partly because their rents are less restricted.',
				],
			},
			{
				heading: 'How to Read These Numbers',
				paragraphs: [
					'Price per unit is the quickest way to compare buildings of different sizes, but it ignores how big the units are. Price per square foot adjusts for that. A building of large two-bedroom units and a building of small studios can have the same price per unit and very different values.',
					'Notice how far apart the neighborhoods are. Westside markets such as Santa Monica and Brentwood trade at far higher prices per unit than Koreatown, Westlake, or Pico-Union, and Santa Monica’s cap rates run lower than most of the others. Buyers accept a lower income yield where they expect stronger long-term demand and rent growth.',
					'Cap rates also vary inside a single neighborhood, which is why we show a range, not one number. The range is the middle half of the sales that reported a cap rate, so a few unusually high or low sales do not distort it.',
				],
			},
			{
				heading: 'Why Your Building May Sell Above or Below the Range',
				paragraphs: [
					'A neighborhood range is a starting point, not a price for your building. Several things move a building toward the high or low end.',
					'Rents compared with the market. Buildings with rents well below market are valued on the rents in place, with some credit for the upside, which is why we cover the loss to lease in our article on [selling with rent-controlled tenants](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
					'Condition and deferred maintenance. Roofs, plumbing, electrical, and required retrofits affect what a buyer will pay.',
					'Unit mix, parking, and lot size. Larger units, on-site parking, and extra land can all add value, and a lot that could support new construction can change the math entirely.',
					'The buyer and the timing. A 1031 exchange buyer on a deadline, a change in interest rates, or a competitive bidding process can all shift the price.',
				],
			},
			{
				heading: 'Turn the Range Into a Number for Your Building',
				paragraphs: [
					'For an estimate built on your own rents and expenses, use our [free property value calculator](/property-value/), which draws on the same sales data. For a number you can plan around, request a free [Broker Opinion of Value](/contact/?intent=bov). Our article on [how buyers value an LA apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) walks through the math step by step, and each neighborhood page, including [Koreatown](/submarkets/koreatown/), [Silver Lake](/submarkets/silver-lake/), and [Santa Monica](/submarkets/santa-monica/), has the full local breakdown. You can see them all on our [submarkets](/submarkets/) page.',
				],
			},
			{
				heading: 'About This Data',
				paragraphs: [
					'Sales data goes stale, so we refresh it every quarter or two as new sales close. Cap rates in public and commercial databases are sometimes incomplete or estimated, so treat the ranges as a guide, not a guarantee. This article is general information, not an appraisal or investment advice.',
				],
			},
		],
	},
	{
		slug: 'how-to-sell-an-apartment-building-in-los-angeles-step-by-step',
		author: 'troy-lucero',
		title: 'How to Sell an Apartment Building in Los Angeles: The Step-by-Step Process',
		seoTitle: 'How to Sell an LA Apartment Building: Step by Step',
		description:
			'The steps to sell an LA apartment building, from pricing and paperwork to offers, escrow, and closing, plus how long each stage typically takes.',
		date: '2026-10-21',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/how-to-sell-apartment-building-la.webp',
			alt: 'Graphic: eight steps from decision to closing. Prepare with goals, value, broker, and documents. Market and review offers. Close through escrow and due diligence.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'How Long Does It Take?',
				paragraphs: [
					'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing: a few weeks of marketing to get under contract, then about 60 to 75 days from the opening of escrow to closing. Due diligence usually takes the first 10 to 14 days of escrow. The preparation before you list comes on top of that, and it is time well spent. Every deal is different, but the steps below are the same on almost every sale.',
				],
			},
			{
				heading: 'Step 1: Decide What You Want From the Sale',
				paragraphs: [
					'Start with your goal: the highest price, a certain closing date, a smooth 1031 exchange, a quiet sale, or a clean exit. Your goal shapes the pricing, the marketing, and the timeline. If you are still deciding whether to sell at all, our [seven questions to ask first](/insights/should-i-sell-my-la-apartment-building/) is a good place to start.',
				],
			},
			{
				heading: 'Step 2: Find Out What the Building Is Worth',
				paragraphs: [
					'Get a realistic number before you commit to anything. Start with our [free property value calculator](/property-value/) for a quick range, then ask for a Broker Opinion of Value, which looks at your actual rents, condition, and comparable sales. We explain how it differs from a formal appraisal in our article on [Broker Opinion of Value vs. appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/). A price that matches the market draws more and better offers than one that is too high and has to be cut later.',
				],
			},
			{
				heading: 'Step 3: Choose a Broker and Sign a Listing Agreement',
				paragraphs: [
					'The broker you hire runs the process, so choose carefully. Our guide on [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) covers what to check. The listing agreement sets how long the listing lasts, the commission, and what happens if the building sells to a buyer you already know. Read it closely, and negotiate the terms before you sign.',
				],
			},
			{
				heading: 'Step 4: Gather Your Documents',
				paragraphs: [
					'Buyers ask for the same items on day one, and having them ready keeps momentum. Typically that means a current rent roll, the leases, and the last two to three years of income and expenses, along with your utility bills, property tax bill, insurance, permits, inspection reports, and records of major repairs. In Los Angeles, have your Rent Stabilization Ordinance registration and fee records ready as well.',
					'Accurate numbers matter more than polished ones, because buyers check everything against your records and the leases. Utility bills deserve special attention, as we explain in our article on [why diligent owners track them every month](/insights/utility-bill-diligence-la-apartment-owners/).',
				],
			},
			{
				heading: 'Step 5: Market the Building',
				paragraphs: [
					'Your broker prepares an offering memorandum that presents the building’s income, expenses, rent roll, unit mix, photos, and the case for buying it, and then gets it in front of buyers. Good marketing means calling investors and other brokers directly, not just posting a listing and waiting. It also includes professional photos, often a property video, and clear answers to the questions buyers always ask.',
				],
			},
			{
				heading: 'Step 6: Review Offers and Negotiate',
				paragraphs: [
					'Offers usually arrive over a few weeks. Price matters, but so do the buyer’s financing, the length of the due diligence period, the size of the deposit, and how likely the buyer is to close. The highest offer is not always the best one. Your broker should help you compare offers on net proceeds and certainty, and negotiate the terms of the purchase agreement before you accept.',
				],
			},
			{
				heading: 'Step 7: Open Escrow and Go Through Due Diligence',
				paragraphs: [
					'After you accept an offer, escrow opens and the buyer begins due diligence: reviewing the leases, the financials, and the physical condition, often with inspections and tenant estoppels. This is the stage where price reductions are most often requested, so the accurate documents from Step 4 pay off. The buyer’s lender will usually order an appraisal during this period, which is one more reason to price the building on real comparable sales.',
				],
			},
			{
				heading: 'Step 8: Close',
				paragraphs: [
					'In the final weeks, the buyer removes contingencies and funds the purchase, and escrow records the deed and sends you your net proceeds. Plan for the costs of selling, including the broker’s commission, transfer taxes, and, for buildings in the City of Los Angeles priced above $5.4 million, [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/). If you are doing a 1031 exchange, remember the clock: you have [45 days to identify and 180 days to close](/1031-exchanges/) on your replacement property (less if your tax return is due first and you do not extend it), so line up that plan before you list. The calendar can also affect your taxes, as we explain in our article on [selling before year-end](/insights/selling-la-apartment-building-before-year-end/).',
				],
			},
			{
				heading: 'Where Sales Go Wrong',
				paragraphs: [
					'Three problems come up again and again: pricing too high at the start, rent roll or expense numbers that do not hold up in due diligence, and a buyer whose financing falls through. All three are easier to prevent than to fix, which is why the early steps matter most.',
				],
			},
			{
				heading: 'Ready to Start?',
				paragraphs: [
					'We guide LA apartment owners through each of these steps. See [how we sell apartment buildings in Los Angeles](/sell-apartment-building-los-angeles/). To see where your building stands, request a free [Broker Opinion of Value](/contact/?intent=bov) or start with the [calculator](/property-value/). This article is general information, not legal or tax advice. Please talk with your attorney and CPA about your situation.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Just Cause Ordinance, including annual rental registration](https://housing.lacity.gov/residents/just-cause-for-eviction-ordinance-jco)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[IRS: Instructions for Form 8824 (like-kind exchange deadlines)](https://www.irs.gov/instructions/i8824)',
					'[California Franchise Tax Board: Real estate withholding](https://www.ftb.ca.gov/pay/withholding/real-estate-withholding.html)',
				],
			},
		],
	},
	{
		slug: 'broker-opinion-of-value-vs-appraisal-apartment-building',
		author: 'troy-lucero',
		title: 'Broker Opinion of Value vs. Appraisal: Which Do You Need to Sell?',
		seoTitle: 'Broker Opinion of Value vs. Appraisal: Apartment Buildings',
		description:
			'A Broker Opinion of Value and an appraisal answer different questions. What each is, what it costs, and which one an LA apartment seller needs first.',
		date: '2026-10-21',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/bov-vs-appraisal.webp',
			alt: 'Graphic: two valuations, two purposes. A Broker Opinion of Value sets your price. An appraisal supports the buyer’s loan. Start with a BOV.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'A Broker Opinion of Value (BOV) is a broker’s estimate of what your building would likely sell for. An appraisal is a formal valuation by a licensed appraiser, usually ordered by a lender. They serve different purposes.',
					'A BOV helps you decide whether and when to sell and what to list for. An appraisal comes up later, when a buyer’s lender needs one to approve a loan.',
					'Most sellers need a BOV first, and they usually do not need to order an appraisal at all.',
				],
			},
			{
				heading: 'What a Broker Opinion of Value Is',
				paragraphs: [
					'A BOV is prepared by a real estate broker who works in your market. It looks at your building’s actual rents and expenses, its condition and unit mix, and recent comparable sales, and arrives at a likely sale price or price range. It also reflects things a formal report may not, such as which buyers are active right now and how they are pricing buildings like yours.',
					'A BOV is not a formal appraisal, and it is not a guarantee of what a buyer will pay. It is a professional opinion, grounded in the market, about where your building is likely to sell.',
				],
			},
			{
				heading: 'What an Appraisal Is',
				paragraphs: [
					'An appraisal is a formal, written opinion of a property’s market value prepared by a licensed or certified appraiser who follows professional standards. Lenders require one before they make a loan, so the buyer’s lender will order an appraisal of your building during escrow. The appraiser works for the lender, not for you.',
					'Owners also use appraisals in situations that call for a formal valuation, such as an estate, a partnership buyout, or a dispute.',
				],
			},
			{
				heading: 'The Main Differences',
				paragraphs: [
					'Who prepares it. A broker prepares a BOV. A licensed appraiser prepares an appraisal.',
					'Why it exists. A BOV helps you price and market a sale. An appraisal supports a loan or another formal need.',
					'What it costs. Brokers typically provide a BOV at no charge when you are considering a sale, while an appraisal is paid for, usually by whoever needs it.',
					'How it is used. A BOV is a planning and pricing tool with no formal standing. An appraisal is the document lenders and other institutions rely on.',
				],
			},
			{
				heading: 'Which One Do You Need Before Selling?',
				paragraphs: [
					'If you are deciding whether to sell or setting your asking price, you want a BOV. It is faster, it costs you nothing from a broker, and it is built around how buyers are actually pricing buildings right now. You do not need an appraisal to list a building.',
					'If you need a formal valuation for a reason other than a typical sale, such as an estate or a legal dispute, ask your attorney or CPA whether an appraisal is required.',
				],
			},
			{
				heading: 'Why the Buyer’s Appraisal Still Matters to Your Sale',
				paragraphs: [
					'Even though you do not order it, the buyer’s lender will. If the appraiser values the building below the agreed price, the buyer may have to bring more cash, ask for a lower price, or walk away if their agreement allows it. That is why a well-supported price at the start matters: a price backed by real comparable sales is more likely to hold up when the appraiser checks it.',
					'A BOV that uses recent sales and your actual rent roll helps you set that price. We use the same kind of neighborhood sales data that appears in our article on [LA apartment cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/).',
				],
			},
			{
				heading: 'What to Expect From Our BOV',
				paragraphs: [
					'Our Broker Opinion of Value is free and confidential, and it is grounded in your building’s actual rents, condition, and unit mix. We will walk you through how your rents, tenants, and timeline affect the price, so you understand the number and not just the total. To see how buyers think about value, read our guide on [how to value an LA apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/).',
					'You can start with the [free property value calculator](/property-value/) for a quick range, then request a [Broker Opinion of Value](/contact/?intent=bov) when you want a number you can plan around. This article is general information, not legal, tax, or appraisal advice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Business and Professions Code section 11302 (definition of an appraisal)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=11302)',
					'[California Bureau of Real Estate Appraisers](https://www.brea.ca.gov/)',
					'[12 CFR 323.3: when federally regulated lenders need an appraisal](https://www.ecfr.gov/current/title-12/chapter-III/subchapter-B/part-323/subpart-A/section-323.3)',
				],
			},
		],
	},
	{
		slug: 'selling-a-fourplex-or-small-apartment-building-in-los-angeles',
		author: 'troy-lucero',
		title: 'Selling a Fourplex or Small Apartment Building in Los Angeles',
		seoTitle: 'Selling a Fourplex or Small Apartment Building in LA',
		description:
			'Selling a fourplex or small apartment building in Los Angeles? How buyers, financing, rent control, and pricing differ from larger buildings.',
		date: '2026-10-21',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/selling-fourplex-small-building.webp',
			alt: 'Graphic: a fourplex sells differently. Two kinds of buyers, owner-occupants and investors. Buildings of one to four units often use residential loans. Price with local comparable sales.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Buildings with two to four units sell differently from larger apartment buildings. The buyers, the financing, and the way the price is set are all different.',
					'Many small-building buyers are owner-occupants or smaller investors who finance with a residential loan, while buildings with five or more units are financed with commercial loans and valued mostly on income.',
					'Accurate rents, organized records, and a clear picture of the building’s condition matter just as much in a small sale as in a large one.',
				],
			},
			{
				heading: 'Who Buys a Fourplex',
				paragraphs: [
					'Fourplexes and other two-to-four-unit buildings attract two main kinds of buyers. Owner-occupants live in one unit and rent out the rest, which can let them put less money down than an investor would. Smaller investors, including owners exchanging out of other property, buy for the income and the long-term appreciation.',
					'Because the buyer pool includes people who want the property as a place to live, small buildings can sometimes sell for more than their income alone would support.',
				],
			},
			{
				heading: 'How Financing Differs',
				paragraphs: [
					'In general, buildings with up to four units can be financed with residential mortgages, while buildings with five or more units need commercial loans. A residential loan leans heavily on the buyer’s income and credit, and the property’s own income plays a smaller role. A commercial loan looks hard at the building’s net operating income and cap rate.',
					'That difference changes who can buy your building and how a lender’s appraisal will treat it, so it is worth knowing which side of the line your building falls on.',
				],
			},
			{
				heading: 'How the Price Is Set',
				paragraphs: [
					'Small buildings are usually priced by comparing recent sales of similar buildings nearby, using price per unit, price per square foot, and the gross rent multiplier, which is the price divided by the yearly rent. Larger buildings lean more on net operating income and cap rate.',
					'For a fourplex, the most useful comparables are other small buildings in the same neighborhood, not large apartment complexes. A [Broker Opinion of Value](/contact/?intent=bov) built on those comparables and your own rents is the most reliable way to set a price, and our article on [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains the main measures.',
				],
			},
			{
				heading: 'Rent Control Still Applies',
				paragraphs: [
					'Being small does not take a building out of the rent rules. In the City of Los Angeles, the Rent Stabilization Ordinance generally covers multi-unit buildings with a certificate of occupancy issued on or before October 1, 1978, including smaller ones, and newer buildings typically fall under the statewide AB 1482 cap unless they are exempt. Our articles on [selling with rent-controlled tenants](/insights/selling-la-apartment-building-with-tenants-rent-control/) and the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) explain how those rules affect price.',
				],
			},
			{
				heading: 'Preparing a Small Building for Sale',
				paragraphs: [
					'With only a few units, each one matters. A single vacant unit, or one tenant paying far below market, can change the numbers noticeably. Buyers will look closely at the unit mix, the condition of the roof, plumbing, and electrical, and the age of the major systems.',
					'Fixing small issues first, confirming your rents and lease terms, and organizing your leases and expense records keep the sale moving. The same steps apply as in a larger sale, which we lay out in our guide to the [step-by-step process of selling an LA apartment building](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
				],
			},
			{
				heading: 'An Example From Our Closed Sales',
				paragraphs: [
					'We have sold small buildings across Los Angeles. At [14654 Gault St in Van Nuys](/closed-sales/14654-gault-st-van-nuys-ca-91405/), a four-unit building, our selling client used a [1031 exchange](/1031-exchanges/) to move into a newer fourplex in North Hollywood. You can see the rest of our sales on the [closed sales](/closed-sales/) page.',
				],
			},
			{
				heading: 'Next Steps',
				paragraphs: [
					'If you want to [sell your apartment building](/sell-apartment-building-los-angeles/), or just want to know what it would sell for, request a free, confidential [Broker Opinion of Value](/contact/?intent=bov). This article is general information, not legal or tax advice. Please talk with your attorney and CPA about your situation.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[Consumer Financial Protection Bureau: Regulation Z definitions (a “dwelling” has one to four units)](https://www.consumerfinance.gov/rules-policy/regulations/1026/2/)',
					'[Fannie Mae: Small Mortgage Loan Program term sheet (properties with 5 or more units)](https://multifamily.fanniemae.com/financing-options/small-loans/small-mortgage-loan-program-term-sheet)',
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
				],
			},
		],
	},
	{
		slug: 'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles',
		author: 'troy-lucero',
		title: 'Off-Market or Listed? How to Sell an LA Apartment Building',
		seoTitle: 'Off-Market or Listed? How to Sell an LA Apartment Building',
		description:
			'Should you sell your LA apartment building off-market or list it openly? The tradeoffs in price, privacy, speed, and tenant disruption.',
		date: '2026-10-21',
		image: {
			src: '/images/insights/off-market-vs-listed.webp',
			alt: 'Graphic: off-market or listed? Off-market is private with fewer buyers. A public listing creates competition. A targeted sale to a curated buyer list is the middle path.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Selling off-market means offering your building to a limited group of buyers instead of marketing it publicly. Selling with a public listing means marketing it widely to as many qualified buyers as possible.',
					'Off-market can offer privacy and less disruption. A wide listing usually offers the best chance at the highest price. The right choice depends on what matters most to you.',
					'There is a middle path: targeted marketing to a curated list of proven buyers.',
				],
			},
			{
				heading: 'What an Off-Market Sale Is',
				paragraphs: [
					'An off-market sale, sometimes called a quiet or private sale, happens without a public listing. The broker contacts a small group of qualified buyers directly, often investors who have bought similar buildings before. Tenants and neighbors may never know the building is for sale.',
				],
			},
			{
				heading: 'What a Listed Sale Looks Like',
				paragraphs: [
					'In a listed sale, the broker markets the building to the whole buyer pool: investors, other brokers, and 1031 exchange buyers, using an offering memorandum, photos, video, and direct outreach. The goal is competition, because several interested buyers tend to push the price and the terms in the seller’s favor.',
				],
			},
			{
				heading: 'The Case for Selling Off-Market',
				paragraphs: [
					'Privacy. Some owners do not want tenants, employees, or neighbors to know a sale is possible, and families handling an inheritance often prefer discretion, as we describe in our guide to [trust and estate sales](/trust-and-estate-sales/).',
					'Less disruption. With fewer buyers touring, there are fewer showings and fewer visits to tenants’ units.',
					'Speed and simplicity. When a motivated buyer already knows the building type and neighborhood, the process can move quickly.',
				],
			},
			{
				heading: 'The Case for Listing Openly',
				paragraphs: [
					'More buyers means more competition, and competition is the surest way to find out what the market will actually pay. A public process also gives you a clear view of the true price, which matters if you are not certain of your building’s value. And buyers who are on a deadline, such as 1031 exchange buyers, are often in the market and ready to compete.',
				],
			},
			{
				heading: 'The Tradeoff',
				paragraphs: [
					'The main risk of an off-market sale is that you never learn what you left on the table. If only a few buyers see the building, the best offer may be lower than a wider market would have produced. The main risk of a listed sale is exposure: more people know, tenants may hear about it, and a building that sits on the market can start to look stale.',
				],
			},
			{
				heading: 'A Middle Path: Targeted Marketing',
				paragraphs: [
					'Many owners choose something in between. The broker contacts a curated list of buyers who are active in your neighborhood and your building type, without a public listing. This keeps the sale confidential while still creating some competition.',
					'At 453 S Gramercy Pl in Koreatown, for example, we found an off-market buyer who was experienced with long-term, below-market tenancies, as we describe in the [case study](/case-studies/453-s-gramercy-pl-koreatown-apartments/).',
				],
			},
			{
				heading: 'How to Decide',
				paragraphs: [
					'Ask yourself how important privacy is, how sure you are of your building’s value, how soon you need to close, and whether you are exchanging into other property on a deadline.',
					'Then ask your broker how many qualified buyers they would contact, and how they know those buyers will pay a market price. A good answer includes names, recent purchases, and a plan for what happens if the first round does not produce a strong offer. Our guide on [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) lists more questions to ask, and our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) shows where marketing fits in the process.',
				],
			},
			{
				heading: 'Start the Conversation',
				paragraphs: [
					'We can walk through the options for [selling your building](/sell-apartment-building-los-angeles/) and your goals. Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov), or see what you might expect with the [free calculator](/property-value/). This article is general information, not legal or tax advice. Please talk with your attorney and CPA about your situation.',
				],
			},
		],
	},
	{
		slug: 'la-apartment-market-update-q3-2026',
		author: 'troy-lucero',
		title: 'LA Apartment Market Update, Q3 2026: Prices, Cap Rates, and How Far Below Asking Buildings Sold',
		seoTitle: 'LA Apartment Market Update Q3 2026: Prices and Cap Rates',
		description:
			'LA County apartment sales through September 2026: median price per unit, cap rates, quarter-by-quarter trends, and how far below asking buildings sold.',
		date: '2026-10-22',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/la-apartment-market-update-q3-2026.png',
			alt: 'Graphic: LA apartment prices held steady in 2026. Median price per unit of $220,000 for older buildings, a median sale price of 94% of asking, and 1,180 LA County sales from January 1 to September 22.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					`Prices were steady. From January 1 to September 22, 2026, older LA County apartment buildings (built before 1978) sold for a median of ${muMoney(MU.headline.older.pricePerUnit)} per unit. Each quarter stayed close to that: ${muMoney(MU.quarters[0].olderPricePerUnit)}, ${muMoney(MU.quarters[1].olderPricePerUnit)}, and ${muMoney(MU.quarters[2].olderPricePerUnit)}.`,
					`Cap rates barely moved. The median cap rate on older buildings was ${muPct(MU.quarters[0].olderCapRateMedian)}, ${muPct(MU.quarters[1].olderCapRateMedian)}, and ${muPct(MU.quarters[2].olderCapRateMedian)} across the three quarters.`,
					`Smaller buildings sold for more per unit. Older buildings of 5 to 9 units sold for a median of ${muMoney(MU.sizes[0].olderPricePerUnit)} per unit, compared with ${muMoney(MU.sizes[2].olderPricePerUnit)} for 20 to 49 units.`,
					`Sellers rarely got their asking price. Of the sales with a recorded asking price, about ${Math.round(100 - MU.asking.atOrAbovePct)}% closed below it, and the median sale was ${MU.asking.medianPct}% of asking.`,
				],
			},
			{
				heading: 'What We Measured',
				paragraphs: [
					`This update covers ${MU.headline.all.sales.toLocaleString('en-US')} sales of apartment buildings with 5 to 99 units in Los Angeles County, from January 1 to September 22, 2026, taken from CoStar sales data and analyzed by Highlight Multifamily Group. We left out sales whose price CoStar marks as approximate or allocated, portfolio sales of 100 or more units, and repeated records. Older buildings are those built before 1978, which in the City of Los Angeles are generally rent-controlled.`,
					'This update covers 2026 only, so it does not say how this year compares with last year. The third quarter runs through September 22, so it is not a full quarter. Cap rates come from the sales that reported one, and we use medians throughout so that a few very large or very small sales do not distort the picture.',
				],
			},
			{
				heading: 'The Headline Numbers',
				paragraphs: [
					`Older buildings made up ${Math.round((MU.headline.older.sales / MU.headline.all.sales) * 100)}% of sales but ${Math.round((MU.headline.older.volumeMillions / MU.headline.all.volumeMillions) * 100)}% of the dollars. Newer buildings, built in 1978 or later, were ${Math.round((MU.headline.newer.sales / MU.headline.all.sales) * 100)}% of sales and ${Math.round((MU.headline.newer.volumeMillions / MU.headline.all.volumeMillions) * 100)}% of the dollars. They sold for a median of ${muMoney(MU.headline.newer.pricePerUnit)} per unit, about ${Math.round((MU.headline.newer.pricePerUnit / MU.headline.older.pricePerUnit - 1) * 100)}% more than the ${muMoney(MU.headline.older.pricePerUnit)} for older buildings.`,
					'In the City of Los Angeles, older buildings are generally rent-stabilized and newer ones are not, which is one reason the two can trade differently. Our guide to [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains the math behind price per unit and cap rate.',
				],
			},
			{
				heading: 'Quarter by Quarter',
				paragraphs: [
					`Sales volume peaked in the second quarter, with ${MU.quarters[1].sales} sales worth ${muBillion(MU.quarters[1].volumeMillions)}. The third quarter had ${MU.quarters[2].sales} sales through September 22, which is not a full quarter.`,
					`Prices did not move much. Older buildings sold for a median of ${muMoney(MU.quarters[0].olderPricePerUnit)} per unit in the first quarter, ${muMoney(MU.quarters[1].olderPricePerUnit)} in the second, and ${muMoney(MU.quarters[2].olderPricePerUnit)} in the third so far, a spread of about ${Math.round(((Math.max(...MU.quarters.map((q) => q.olderPricePerUnit)) - Math.min(...MU.quarters.map((q) => q.olderPricePerUnit))) / Math.min(...MU.quarters.map((q) => q.olderPricePerUnit))) * 100)}% from lowest to highest.`,
					`The median cap rate on older buildings stayed between ${muPct(Math.min(...MU.quarters.map((q) => q.olderCapRateMedian)))} and ${muPct(Math.max(...MU.quarters.map((q) => q.olderCapRateMedian)))}. Nothing in these numbers shows prices rising or falling sharply this year, and the share of the asking price that buyers paid was steady too.`,
				],
			},
			{
				heading: 'Bigger Buildings Sell for Less Per Unit',
				paragraphs: [
					`Buyers pay less per unit as buildings get bigger, and they accept a higher cap rate. Older buildings of 5 to 9 units sold for a median of ${muMoney(MU.sizes[0].olderPricePerUnit)} per unit, about ${Math.round((MU.sizes[0].olderPricePerUnit / MU.sizes[2].olderPricePerUnit - 1) * 100)}% more than the ${muMoney(MU.sizes[2].olderPricePerUnit)} paid for 20 to 49 units. Median cap rates rose from ${muPct(MU.sizes[0].olderCapRateMedian)} for 5 to 9 units to ${muPct(MU.sizes[2].olderCapRateMedian)} for 20 to 49 units.`,
					`Buildings of 50 to 99 units had only ${MU.sizes[3].olderSales} older-building sales, so treat that group as a rough guide. Our data starts at 5 units, so it does not cover duplexes, triplexes, or fourplexes; our article on [selling a small building](/insights/selling-a-fourplex-or-small-apartment-building-in-los-angeles/) explains how those are priced.`,
					'If you own a smaller building, the per-unit price you see for your neighborhood as a whole may understate what a building of your size can fetch, and the reverse can be true for a larger one. That is why we price from your own building and the sales closest to it in size and age.',
				],
			},
			{
				heading: 'How Far Below Asking Did Buildings Sell?',
				paragraphs: [
					`CoStar recorded an asking price for ${MU.asking.sales} of the ${MU.headline.all.sales.toLocaleString('en-US')} sales. In those, the median sale price was ${MU.asking.medianPct}% of the asking price, about ${muMoney(MU.asking.medianDollarsBelow)} below it. Only ${Math.round(MU.asking.atOrAbovePct)}% sold at or above asking, and ${Math.round(MU.asking.over10Pct)}% sold for more than 10% less.`,
					`The gap was wider for bigger buildings. The median sale price was ${MU.sizes[0].askingMedianPct}% of asking for 5 to 9 units, ${MU.sizes[1].askingMedianPct}% for 10 to 19 units, ${MU.sizes[2].askingMedianPct}% for 20 to 49 units, and ${MU.sizes[3].askingMedianPct}% for 50 to 99 units (${MU.sizes[3].askingSales} sales, a small group). The gap was steady from quarter to quarter.`,
					'In our view, this is the clearest reason to price a building from its income and comparable sales, not from what you hope to get. A price that starts too high costs weeks, and buyers tend to find the gap anyway. Our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) shows where pricing fits in the process.',
				],
			},
			{
				heading: 'Who Bought and Sold',
				paragraphs: [
					`Private owners drove the market. About ${MU.parties.privateBuyersPct}% of the sales had a private buyer and ${MU.parties.privateSellersPct}% had a private seller, and institutions were about ${MU.parties.institutionalBuyersPct}% of buyers. About ${MU.parties.localBuyersPct}% of buyers were based locally and ${MU.parties.nationalBuyersPct}% were based elsewhere in the United States.`,
				],
			},
			{
				heading: 'Sales by Price Range',
				paragraphs: [
					`About ${Math.round(MU.bands[0].sharePct + MU.bands[1].sharePct)}% of sales closed below $5.4 million. The other ${MU.bands[2].sales + MU.bands[3].sales + MU.bands[4].sales} sales (${Math.round(MU.bands[2].sharePct + MU.bands[3].sharePct + MU.bands[4].sharePct)}%) were above it, and ${MU.bands[3].sales + MU.bands[4].sales} were $8 million or more.`,
					'Those lines matter. In the City of Los Angeles, the Measure ULA transfer tax starts above $5.4 million, and in Santa Monica, Measure GS starts at $8 million. Whether either applied to a given sale depended on where the building was. Our guide to [Measure ULA thresholds](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) explains why a price just over the line can cost a seller money.',
				],
			},
			{
				heading: 'Neighborhood Detail',
				paragraphs: [
					'For prices and cap rates by neighborhood, see our article on [LA apartment cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/), or find your area on our [submarkets](/submarkets/) page. For numbers through October 30 and the 10-year Treasury, see our [October 2026 market report](/insights/la-apartment-market-report-october-2026/).',
				],
			},
			{
				heading: 'What This Means If You Own an Apartment Building',
				paragraphs: [
					`Price from income and comparable sales. With the typical sale closing about ${Math.round(100 - MU.asking.medianPct)}% below asking, an asking price that is not backed by your rents and recent sales tends to come down.`,
					'Know your size bracket. Buyers pay different prices per unit for a 7-unit building and a 30-unit building, so the comparable sales that matter most are the ones near yours in size and age.',
					'Have your paperwork ready. Buyers ask for the rent roll, leases, registration, and expense records on day one, and a complete set keeps your price intact in escrow.',
					'Look at what you keep, not just the price. Capital gains tax and depreciation recapture can take a large share of the proceeds, so run the numbers early with your CPA. Our guide to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) explains the pieces.',
					'Use the current rules. In the City of Los Angeles, the allowable rent increase for rent-controlled units is 3% through June 2027, and the AB 1482 cap has been 8.7% since August 1, 2026. [Measure ULA thresholds](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) adjust every July 1. See our guides to the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) and [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'To see how these numbers apply to your building, start with our [free property value calculator](/property-value/), then request a free [Broker Opinion of Value](/contact/?intent=bov) and we will build it from your rents, expenses, and condition. We refresh this analysis every quarter.',
					`This article is general information, not an appraisal, investment advice, or a forecast. Figures are medians from CoStar sales data through ${muDate(MU.lastSale)} and will change as more sales close and records are updated.`,
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
					'[California Attorney General: Limits on rent increases (current caps by region)](https://oag.ca.gov/rentcaps)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[City of Santa Monica: Measure GS](https://www.santamonica.gov/elections/2022-11-07/measures/measure-gs)',
					'[IRS: Topic 409, capital gains and losses (including unrecaptured section 1250 gain)](https://www.irs.gov/taxtopics/tc409)',
					'[California Franchise Tax Board: Capital gains and losses](https://www.ftb.ca.gov/file/personal/income-types/capital-gains-and-losses.html)',
				],
			},
		],
	},
	{
		slug: 'inherited-apartment-building-los-angeles-what-to-do',
		author: 'troy-lucero',
		title: 'Inherited an Apartment Building in Los Angeles? What to Do First',
		seoTitle: 'Inherited an Apartment Building in Los Angeles? Next Steps',
		description:
			'Inherited an LA apartment building? What to do first, how a trust or probate affects a sale, the stepped-up basis and Prop 19 tax issues, and your options.',
		date: '2026-10-22',
		updated: '2026-11-30',
		image: {
			src: '/images/insights/inherited-apartment-building-la.png',
			alt: 'Graphic: inherited an apartment building? In the first 30 days, insure it, collect rents, tell tenants, and call your attorney. The tax basis steps up to the value at death. A trust or probate decides who can sell.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Inheriting an apartment building comes with decisions that cannot wait: the tenants, the rents, the insurance, and the bills do not pause. Take care of those first, then give yourself time to decide whether to keep or sell.',
					'Who can sell depends on how title was held. A successor trustee can usually act under the trust’s terms. If the building was not in a trust, it generally goes through probate, and the court process shapes the sale.',
					'The tax picture is often kinder than heirs expect on a sale, because an heir’s tax basis generally resets to the building’s value at the date of death. Keeping the building is different: California reassesses property tax at market value, and Proposition 19 does not protect an inherited rental property.',
					'Bring in a probate or trust attorney and a CPA early. We work alongside them, and we can give you a free, confidential opinion of what the building is worth.',
				],
			},
			{
				heading: 'Your First 30 Days',
				paragraphs: [
					'The building keeps running while the paperwork catches up. Rent is due, repairs come up, and the bills and taxes continue. These steps protect the building, the tenants, and the family.',
					'Confirm the insurance. Check that the building’s insurance is in force, and tell the insurer about the owner’s death. A gap in coverage on an occupied building is a risk nobody wants.',
					'Keep the money separate. Rents belong to the estate or trust, so they should go into an account set up for it, not a personal account. Your attorney will tell you how.',
					'Tell the tenants who to pay and who to call. Tenants mostly want to know that their lease and their rent stay the same, and in a sale of an occupied building they generally do. Our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/) explains how leases carry over.',
					'Gather the documents. You will need the death certificate, the trust or will, the leases, the current rent roll, the building’s Rent Stabilization Ordinance registration if it is in the City of Los Angeles, insurance and property tax bills, and the last two years of income and expenses.',
					'Call an attorney and a CPA. A probate or trust attorney confirms who has the authority to act, and a CPA looks at the tax side. Both should be involved before anyone lists the building.',
				],
			},
			{
				heading: 'Trust or Probate: Who Can Sell?',
				paragraphs: [
					'If the building was held in a living trust, the successor trustee generally has the authority to sell, following the trust’s terms. A trust sale usually does not need a court’s approval.',
					'Some kinds of title, such as joint tenancy with a surviving co-owner, can also pass without probate. If the owner held the building in their own name, it generally goes through probate. An apartment building is worth many times California’s small-estate limit, which is about $200,000, so the simplified process for small estates will not apply. The court appoints an executor or administrator, and that person, not the heirs directly, handles the sale.',
					'How much the court is involved depends on the authority it grants. With full authority under California’s Independent Administration of Estates Act, an executor can generally sell after giving the heirs notice of the proposed sale, and the court steps in only if someone objects. With limited authority, the sale usually goes to the court for confirmation, and at that hearing other buyers can offer more than the accepted price. Your probate attorney will tell you which applies.',
					'That is why the legal question comes before the pricing question. A buyer wants to know the seller can deliver clear title and a closing date, and a broker who understands the process can build the timeline around it. Our page on [trust and estate sales](/trust-and-estate-sales/) explains how we work with trustees and executors.',
				],
			},
			{
				heading: 'What Tax Will You Owe if You Sell?',
				paragraphs: [
					'Most heirs worry about capital gains tax. The usual answer is better than they fear. Under IRS rules, the basis of inherited property is generally its fair market value on the date of the owner’s death, or on an alternate valuation date if the executor chooses one. That resets the starting point for figuring gain, so a building sold soon after the death typically produces little or no taxable gain, and the previous owner’s depreciation history generally does not carry over. Our guide to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) explains the pieces.',
					'That makes the date-of-death value important. A formal appraisal is the usual way to support it, and a Broker Opinion of Value is not an appraisal. We explain the difference in our article on [Broker Opinion of Value vs. appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/).',
					'Federal estate tax is a separate tax on the estate, not on the heir, and it applies only to large estates. For people who die in 2026, the federal exemption is $15 million per person. California does not have its own estate or inheritance tax.',
					'If the estate sells the building, the usual transfer taxes apply to the sale, including Measure ULA above $5.4 million inside the City of Los Angeles. Ask the escrow officer whether any exemption applies to your situation, and see our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) for how the thresholds work.',
				],
			},
			{
				heading: 'If You Keep It: Property Tax',
				paragraphs: [
					'Keeping an inherited building has its own tax effect. In California, a change in ownership triggers a reassessment, so the building’s assessed value resets to market value. For a building owned for decades, that can raise the yearly property tax bill sharply.',
					'Proposition 19 limits the old parent-child exclusion to a family home that was the parent’s principal residence and becomes the child’s principal residence, and to family farms. The Board of Equalization says a transfer of a rental property between parents and children does not qualify for the exclusion. So an inherited apartment building is generally reassessed. Our [Prop 19 guide for rental property](/insights/prop-19-inherited-rental-property-apartment-building/) shows what that does to the tax bill and the one-unit exception.',
					'The county assessor must also be told about the death. A change in ownership statement for the death of a property owner (form BOE-502-D) is due within 150 days of the date of death, and late filing can bring penalties. The executor or trustee normally files it, with the attorney’s help.',
				],
			},
			{
				heading: 'Keep It or Sell It?',
				paragraphs: [
					'There is no right answer, only the one that fits your family. A few questions help. Does anyone want to manage the building, and do they know what it takes? Can the heirs agree on a plan? What would the property tax bill be after reassessment? What repairs are coming? And what would the sale proceeds do for the family compared with the building’s income?',
					'Our guide to [whether to sell an apartment building](/insights/should-i-sell-my-la-apartment-building/) walks through seven questions worth answering first. If the heirs want to sell, they can list the building openly or sell it quietly to a limited group of buyers. Our article on [selling off-market vs. listing openly](/insights/selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles/) explains the tradeoffs, including why privacy matters to many families.',
				],
			},
			{
				heading: 'How We Sell Inherited Buildings',
				paragraphs: [
					'Buildings that come through an estate are often older, with deferred maintenance and rents that have not moved in years. That is common, and it is not a barrier to a sale. We price these buildings honestly, from the rent roll and comparable sales, and we bring them to buyers who know what they are taking on, so the family is not asked to fix decades of deferred decisions first.',
					'We work with the trustee or executor, the attorney, and the CPA so the sale fits the legal timeline. A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing, and a sale that needs court confirmation adds a step. Our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) shows each stage.',
				],
			},
			{
				heading: 'Mistakes We Would Help You Avoid',
				paragraphs: [
					'Waiting without a plan. Insurance, taxes, and repairs continue every month, whether or not anyone has decided what to do.',
					'Pricing from sentiment. A building’s value is set by its income and by what buyers are paying, not by what it meant to the family.',
					'Skipping the date-of-death value. A formal appraisal supports the tax basis. Ask your CPA whether you need one.',
					'Assuming Proposition 19 will keep the property tax low. For a rental building, it generally will not.',
					'Leaving tenants in the dark. A short, honest note about who to pay and who to call prevents most problems.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'We guide families, trustees, and executors through these sales at their pace. Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov), or read more on our [trust and estate sales](/trust-and-estate-sales/) page.',
					'This article is general information, not legal or tax advice. Probate and tax rules are detailed and change, so please confirm the details with a California probate or trust attorney and a CPA.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[IRS Publication 551: Basis of Assets](https://www.irs.gov/publications/p551)',
					'[California Board of Equalization: Proposition 19](https://www.boe.ca.gov/prop19/)',
					'[IRS: What’s New, Estate and Gift Tax](https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax)',
					'[California Board of Equalization: BOE-502-D, Change in Ownership Statement, Death of Real Property Owner (sample form)](https://www.boe.ca.gov/proptaxes/pdf/sample-boe502d.pdf)',
				],
			},
		],
	},
	{
		slug: 'adu-laws-california-apartment-building-owners-2027',
		author: 'troy-lucero',
		title: 'ADUs on an Apartment Lot in California: What the Law Allows and What Changes in 2027',
		seoTitle: 'ADUs on an Apartment Lot in California: 2027 Rules',
		description:
			'How many ADUs can an apartment lot add? Conversions up to 25% of units, up to eight detached, the 2027 fee change (SB 1117), and LA rent control.',
		date: '2026-11-24',
		image: {
			src: '/images/insights/adu-laws-california-apartment-building-owners-2027.webp',
			alt: 'Graphic: you may be able to add units to your apartment lot. A city must allow ADUs converted from space that is not livable, up to 25 percent of existing units, and up to eight detached ADUs, never more than the units already on the lot. SB 1117, expected to take effect in 2027, lowers impact fees on some ADUs.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'California law makes it easier to add units to an existing apartment building than many owners realize. A city has to approve the main routes ministerially, which means it checks objective standards instead of holding a discretionary hearing.',
					'On a lot with an existing multifamily building, a city has to allow at least one accessory dwelling unit (ADU) created from space inside the building that is not livable, and up to 25 percent of the existing units. It also has to allow detached ADUs, up to eight, but not more than the number of units already on the lot.',
					'Two new laws, SB 1117 and AB 956, were signed on September 29, 2026 and, as non-urgency laws, are expected to take effect January 1, 2027. SB 1117 changes how impact fees are charged on larger ADUs. AB 956 limits HOA and deed restrictions on ADUs and raises the number of detached ADUs a city must approve on a single-family lot from one to two, so it matters less for an apartment owner.',
					'In the City of Los Angeles, adding an ADU to a rent-stabilized building raises rent control questions, including what happens when a tenant loses a parking space. Ask the Los Angeles Housing Department before you design.',
					'If you are selling or buying, treat ADU potential as something to verify, not as income, until the unit is permitted and built.',
				],
			},
			{
				heading: 'Four New Laws at a Glance',
				paragraphs: [
					'Here is each bill in plain terms. SB 1117 and AB 956 touch ADUs, which this article covers. The other two are mainly for developers and land owners: SB 1169 keeps an approved subdivision map alive longer, and AB 1621 limits building-permit review rounds and speeds up appeals on housing projects.',
				],
			},
			{
				heading: 'What Changes on January 1, 2027',
				paragraphs: [
					'All four laws below amend California state law, so they apply statewide, not only in Los Angeles County. One part of this article is local: the rent control section further down covers the City of Los Angeles.',
					'The Governor signed all four in September 2026: SB 1169 on September 20 and SB 1117, AB 956, and AB 1621 on September 29. They are non-urgency bills. Under the California Constitution, non-urgency statutes generally take effect on the January 1 after they are enacted, which here would be January 1, 2027. Confirm the effective date before you rely on it.',
				],
			},
			{
				heading: 'SB 1117: Lower Impact Fees on Some ADUs',
				paragraphs: [
					'SB 1117 amends [Government Code section 66311.5](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66311.5), which limits the fees a city or utility can charge for an ADU. Existing law already bars impact fees on an ADU of 750 square feet or less, and on a junior ADU of 500 square feet or less. For a larger ADU, impact fees have to be proportionate to the size of the main dwelling. SB 1117 adds a rule for lots with up to two ADUs: the fee on an ADU over 750 square feet is charged only on the area above 750 square feet. On a lot with more than two ADUs, the proportionate rule stays as it was, without that excess-only calculation. That detail matters to apartment owners, because a multifamily lot can have many ADUs.',
					'The law keeps connection fees and capacity charges for water and sewer separate from impact fees. An ADU is generally not treated as a new residential use for those charges unless it is built together with a new single-family home.',
				],
			},
			{
				heading: 'AB 956: Two Detached ADUs on Single-Family Lots',
				paragraphs: [
					'AB 956 does two things. First, it amends Civil Code sections 714.3 and 4751, which make HOA rules and recorded restrictions void if they effectively prohibit or unreasonably restrict an ADU or junior ADU. It changes the lot test from a lot “zoned for single-family residential use” to a lot “zoned to allow single-family residential use.” Second, it amends the ministerial approval rule in section 66323 so that, on a lot with a proposed or existing single-family dwelling, a city has to approve two detached new-construction ADUs instead of one. A city does not have to approve a junior ADU on a lot where two detached ADUs have been built. Both changes mainly affect single-family and HOA properties, not a typical single-owner apartment building.',
				],
			},
			{
				heading: 'SB 1169: Subdivision Maps Last Longer',
				paragraphs: [
					'This one is mainly for developers and land owners. Under existing law, an approved or conditionally approved tentative subdivision map generally expires after 24 months, and a local ordinance can allow up to 24 more. SB 1169 changes those periods to 48 months and up to 36 more, with exceptions provided in the statute, and applies them to any approved or conditionally approved tentative map that has not expired as of December 31, 2026.',
					'The statute also has separate extension rules, including one tied to large off-site public improvement costs. If you own or are buying land with an approved map, check its expiration date with the planning department or a land use attorney.',
				],
			},
			{
				heading: 'AB 1621: Faster Building Permit Reviews',
				paragraphs: [
					'This one is mainly for builders. It covers postentitlement phase permits, as the statute defines them, for housing development projects. An agency may not require or request more than two plan check and specification reviews for a building permit application as part of that review. It may deny an application that still does not meet the permit standards after two reviews, and the applicant may ask to submit again.',
					'AB 1621 also shortens the time to decide an appeal to 30 business days for projects of 25 units or fewer and 45 business days for projects of 26 units or more, down from 60 and 90. It lets an applicant ask a court to compel approval if an appeal is denied or not decided in time, and it makes violations of these permit rules violations of the Housing Accountability Act.',
				],
			},
			{
				heading: 'Two Ways to Add Units to an Existing Apartment Building',
				paragraphs: [
					'Convert space inside the building. Under [Government Code section 66323](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66323), a city has to ministerially approve ADUs created from parts of an existing multifamily building that are not used as livable space, such as storage rooms, boiler rooms, passageways, attics, basements, and garages, as long as each unit meets state building standards for dwellings. The city has to allow at least one, and up to 25 percent of the existing units. In a 16-unit building, that is up to four.',
					'Build detached units. The same section lets an owner add ADUs that are detached from a building that already exists on the lot. The limit is eight, and never more than the number of units already there, so a four-unit building can add up to four and a twelve-unit building up to eight. On a lot with a multifamily building that is only proposed, the limit is two.',
					'The two routes can be combined. The statute says a city must approve any of these units “or any combination” of them. If an existing building has less than a four-foot side or rear setback, the city cannot require the owner to change the existing building as a condition of approving a detached ADU.',
				],
			},
			{
				heading: 'Height, Setbacks, and What a City Cannot Require',
				paragraphs: [
					'For detached ADUs, a city cannot enforce a height limit below 16 feet. The minimum rises to 18 feet within one-half mile walking distance of a major transit stop or high-quality transit corridor, and to 18 feet on a lot with an existing or proposed multistory multifamily building ([section 66321](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66321)). Rear and side setbacks can be no more than four feet. These are minimums; a city may allow more.',
					'Under section 66323, a city also cannot impose objective development or design standards beyond those the section authorizes, cannot require the owner to correct nonconforming zoning conditions as a condition of approval, and cannot require fire sprinklers in an ADU if sprinklers are not required for the main building. Building an ADU also cannot trigger a requirement to install fire sprinklers in the existing multifamily building.',
					'Los Angeles has its own ADU ordinance and permit process through the Department of Building and Safety and City Planning, but it has to work within these state minimums. Confirm the current local requirements with the city before you hire a designer.',
					'Rental term. For ADUs created under section 66323, the city must require that a rental be for a term longer than 30 days, so these units cannot be used as short-term rentals.',
				],
			},
			{
				heading: 'How Long Approval Takes',
				paragraphs: [
					'When the lot already has a single-family or multifamily home, [section 66317](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66317) requires the city to act on a complete ADU application within 60 days. Because approval is ministerial, the city applies its objective standards to your plans and does not hold a discretionary hearing. A different timing rule applies when the ADU application is submitted together with a permit for a new dwelling.',
					'Sixty days runs from a complete application, so incomplete drawings or missing documents can start the clock late. In our view, the best way to protect your schedule is to have an architect or engineer who knows the local checklist prepare the submission.',
				],
			},
			{
				heading: 'What an ADU Costs in Fees',
				paragraphs: [
					'The fee rules in section 66311.5 work in layers. An ADU of 750 square feet or less pays no impact fees. For a larger ADU, impact fees are limited as described above, and SB 1117 narrows the charge to the area over 750 square feet when the lot has up to two ADUs. Impact fees are not the only costs: utility connection fees, permits, plan check, design, and construction are separate, and the statute’s impact fee definition leaves connection fees and capacity charges out.',
					'On a multifamily lot, plan for the case where you add more than two ADUs. The new excess-only calculation is written for lots with up to two, so ask the city and your utilities for a written fee estimate that matches the number of units you intend to build.',
				],
			},
			{
				heading: 'Rent Control and Tenants in Los Angeles',
				paragraphs: [
					'This section covers the City of Los Angeles only. Unincorporated Los Angeles County and cities such as Santa Monica and West Hollywood have their own rent rules.',
					'The Rent Stabilization Ordinance (RSO) generally covers rental units in the City of Los Angeles that were built on or before October 1, 1978, according to the Los Angeles Housing Department (LAHD). Whether a new ADU on an apartment lot falls under the RSO depends on the existing building and how the ADU is created. LAHD’s ADU guidance works through examples for single-family homes: for instance, an ADU completely detached from a pre-1978 single-family home is generally not subject to the RSO, and an ADU converted from non-habitable space is generally subject to the Just Cause Ordinance instead. LAHD’s examples on that page are for single-family homes, so an owner of a multi-unit building should get an answer from the RSO Determinations Unit at (213) 928-9097 before designing.',
					'The Just Cause Ordinance (JCO) regulates evictions and requires registration but does not regulate rent increases, according to LAHD. A unit that is not under the RSO may still carry those obligations.',
					'Tenants’ parking and storage matter more than most owners expect. LAHD says the RSO requires a reduction in rent when a housing service provided at the start of a tenancy is removed, and that a loss of parking or storage may be calculated using the reasonable replacement cost. An owner who converts a garage or parking space for an ADU without reducing rent may be treated as raising rent in violation of the RSO. Any change to the terms of a tenancy needs written notice that complies with state law. Our guide to the [City’s 2026 RSO changes](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) covers the current rent limits.',
				],
			},
			{
				heading: 'ADU Potential When You Sell or Buy',
				paragraphs: [
					'ADU potential can be a real selling point, but it is worth less to a buyer until it is proven. In our view, a buyer prices a unit that is permitted, built, and rented like other income, while ADU potential that exists only on paper is an option the buyer has to verify for zoning, utilities, parking, tenants, cost, and timing. That is why listings that mention possible ADUs, such as our [15835-15837 Saticoy St listing in Van Nuys](/listings/15835-15837-saticoy-st-los-angeles-ca-91406/), say that the buyer should verify.',
					'If you are selling, the most useful things you can show are approved plans or permits, a written fee estimate, and an RSO status answer from LAHD. An owner who builds before selling should expect buyers to ask for permits, final inspection sign-offs, and rent history on the new units.',
					'If you are buying, add ADU questions to your due diligence. Ask whether any unit was added without permits, because an unpermitted unit can bring orders to correct or remove it, and read the permit history. Our [due diligence checklist for buyers](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) explains how to check the unit count, and our guide to [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) shows how income, risk, and deferred work come off the price.',
				],
			},
			{
				heading: 'Before You Plan an ADU on an Apartment Lot',
				paragraphs: [
					'Count the existing units, because they set the caps for both conversions and detached units. Identify garages, storage rooms, basements, attics, and boiler rooms that are not livable space and could be converted. Check the zoning and whether the lot is in a residential or mixed-use zone.',
					'Find out whether the building is covered by the RSO, and plan for tenants who will lose parking or storage. Ask the city and your utilities for written fee estimates. Then hire a licensed architect or engineer to confirm that each unit can meet state building standards for dwellings.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are thinking about selling a building with ADU potential, or about buying one, we can help you decide whether to build before you sell or sell as is, and how to price either way. Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov). Not sure who to hire? Our guide to [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) explains what to look for.',
					'This article is general information, not legal, tax, or engineering advice. The law and Los Angeles’ procedures can change, so please confirm the details with the city, a licensed design professional, and your attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Government Code section 66323 (multifamily and single-family ADU approvals)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66323)',
					'[California Government Code section 66311.5 (ADU fees)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66311.5)',
					'[California Government Code section 66317 (ADU approval timing)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66317)',
					'[California Government Code section 66321 (ADU height and setback minimums)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66321)',
					'[SB 1117 (2025-2026), Accessory dwelling units and junior accessory dwelling units](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1117)',
					'[AB 956 (2025-2026), Accessory dwelling units and junior accessory dwelling units](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB956)',
					'[SB 1169 (2025-2026), Subdivision Map Act: tentative maps: expiration dates](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1169)',
					'[AB 1621 (2025-2026), Planning and Zoning Law: postentitlement phase permits: Housing Accountability Act](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1621)',
					'[Los Angeles Housing Department: Accessory Dwelling Units (ADU) guidance for rental property owners](https://housing.lacity.gov/rental-property-owners/accessory-dwelling-unit)',
				],
			},
		],
	},
	{
		slug: 'sb-721-balcony-inspection-los-angeles-apartment-owners',
		author: 'troy-lucero',
		title: 'SB 721 Balcony Inspections in Los Angeles: What Apartment Owners Must Do Now',
		seoTitle: 'SB 721 Balcony Inspection Los Angeles: Missed the Deadline?',
		description:
			'The SB 721 balcony inspection deadline was Jan 1, 2026. Missed it? What LA apartment owners must inspect, who can inspect, repairs, and penalties.',
		date: '2026-10-22',
		updated: '2026-11-20',
		image: {
			src: '/images/insights/sb-721-balcony-inspection-la.png',
			alt: 'Graphic: the SB 721 deadline has passed. Inspections were due January 1, 2026 and every six years after, for buildings with three or more units and elevated wood balconies, decks, and stairs. Civil penalties run $100 to $500 a day if repairs lag.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'The deadline has passed. California’s SB 721 requires apartment buildings with three or more units to have their elevated balconies, decks, and exterior stairs inspected by January 1, 2026, and every six years after that. If you have not had yours done, you are late.',
					'It covers more buildings than owners expect. A triplex or fourplex counts, and so does any building with wood-supported balconies, walkways, or stairways more than six feet above the ground.',
					'The inspection is only the first step. Problems have to be permitted and repaired on a set timeline, and an owner who lets repairs drag can face civil penalties of $100 to $500 a day and a lien on the building.',
					'The report follows the building. The law requires you to keep it for two inspection cycles and deliver it to a buyer when you sell, so it matters at every sale.',
				],
			},
			{
				heading: 'What the Law Requires',
				paragraphs: [
					'SB 721 was passed in 2018 after a deadly balcony collapse in Berkeley. It is now Section 17973 of the California Health and Safety Code. Owners of buildings with three or more multifamily dwelling units have to hire a licensed professional to inspect the exterior elevated elements, including the load-bearing parts and the waterproofing that protects them.',
					'The inspector checks that these elements are in generally safe condition and free from hazards caused by rot, deterioration, decay, or improper alteration. The inspection has to be completed by January 1, 2026, and by January 1 every six years after that, so the next one is due by January 1, 2032.',
				],
			},
			{
				heading: 'Which Buildings Are Covered? Are Exterior Stairs and Walkways Included?',
				paragraphs: [
					'Yes, exterior stairways and walkways are covered when they extend beyond the building’s exterior walls, have a walking surface more than six feet above the ground, are designed for people to use, and rely in whole or in substantial part on wood for structural support. The law applies to buildings with three or more multifamily dwelling units, so a triplex or fourplex counts.',
					'The law calls them “exterior elevated elements”: balconies, decks, porches, stairways, walkways, and entry structures, including their supports and railings. To be covered, an element has to extend beyond the exterior walls of the building, have a walking surface more than six feet above ground level, be designed for people to use, and rely in whole or in substantial part on wood or wood-based products for its structural support.',
					'That can describe older multistory wood-frame buildings in Los Angeles with exterior stairs, walkways, or balconies. Steel or concrete structures are generally not covered, and neither are patios at ground level. Condominium buildings are handled by a different law, SB 326, which has its own rules.',
				],
			},
			{
				heading: 'Who Can Do the Inspection',
				paragraphs: [
					'The law says the inspector has to be one of the following: a licensed architect, a licensed civil or structural engineer, a building contractor with an “A,” “B,” or “C-5” license and at least five years of experience building multistory wood-frame buildings, or an individual certified as a building inspector or building official by a recognized association. The inspector cannot be employed by the local jurisdiction while doing the inspection, and the owner hires and pays the inspector.',
					'In our view, it is worth hiring an inspector who will not also be bidding on the repairs. Separating the two keeps the findings independent and makes it easier to compare repair bids.',
				],
			},
			{
				heading: 'What the Inspection and Report Include',
				paragraphs: [
					'The inspector has to check a sample of at least 15% of each type of exterior elevated element, looking at the load-bearing parts and the waterproofing by direct visual examination or comparable means. The evaluation has to cover each element’s current condition, how long it should keep performing, and whether any further inspection is needed.',
					'You are entitled to a written report, stamped or signed by the inspector, within 45 days of completing the inspection. It has to include photographs, any test results, and enough narrative to serve as a baseline for the next inspection, and it has to say whether any element is an immediate threat to the occupants.',
				],
			},
			{
				heading: 'SB 721 Repairs: What Happens If the Inspector Finds a Problem',
				paragraphs: [
					'An SB 721 repair starts with a permit. For a problem that is not an immediate threat, you apply for a repair permit within 120 days of receiving the inspection report, then have 120 days after the permit is approved to finish the work with a licensed contractor, unless the local agency gives you more time. An immediate threat has to be addressed right away.',
					'The timeline depends on how serious the problem is. If the inspector says an element is an immediate threat, that is an emergency. You have to act right away, and keeping people off the balcony or stair until repairs are done counts as compliance. The inspector then has to confirm the emergency repairs and report to the local enforcement agency. A report that recommends immediate repairs also has to go to the local agency within 15 days of the report being completed.',
					'For problems that are not an immediate threat, you have to apply for a repair permit within 120 days of receiving the report. Once the permit is approved, you have 120 days to finish the work unless the local agency grants more time. Repairs have to be done by a licensed contractor, follow the inspector’s recommendations and the manufacturer’s specifications, meet the California Building Standards Code, and satisfy local requirements.',
				],
			},
			{
				heading: 'Penalties for Falling Behind',
				paragraphs: [
					'If the repairs are not done within 180 days, the inspector has to notify both you and the local enforcement agency. If they are still not finished 30 days after that notice, the owner is assessed a civil penalty of not less than $100 and not more than $500 per day, under a fee schedule set by the local agency, until the work is complete.',
					'The local agency can also record a building safety lien on the property, which has the force and priority of a judgment lien and can be foreclosed. Local agencies can recover their enforcement costs, and cities and counties are allowed to set requirements that are stricter than the state law.',
				],
			},
			{
				heading: 'How Los Angeles Handles It',
				paragraphs: [
					'For apartment buildings, the Los Angeles Housing Department (LAHD) runs the program, and it calls these the “E3” inspections. Its guidance repeats the state deadline: January 1, 2026, and every six years after. LAHD also takes E3 code enforcement complaints through its hotline at (866) 557-7368, so a building that has not complied can be reported.',
					'The Los Angeles Department of Building and Safety (LADBS) handles condominiums and the building code side. Its bulletin on exterior elevated elements, revised in April 2026, says plans for balconies and other elevated walking surfaces have to show the details of the moisture barrier system, and that the barrier cannot be covered up until it has been inspected and approved. A repair that rebuilds or re-waterproofs a balcony may have to follow that process, so ask your contractor and LADBS before the work starts.',
					'One warning from LAHD: some private businesses have been mailing notices about “E3” or “balcony” inspections that look like official government letters. LAHD says those notices do not come from the city. Real LAHD notices carry the City of Los Angeles or LAHD logo and an LAHD office address. If you are not sure, call LAHD at (866) 557-7368 before you respond or pay anyone.',
				],
			},
			{
				heading: 'Does SB 721 Apply Outside the City of Los Angeles?',
				paragraphs: [
					'Yes. SB 721 is a state law, so it applies to qualifying buildings with three or more multifamily dwelling units in every California city and county, including Glendale, Pasadena, Santa Monica, and unincorporated Los Angeles County. The inspection deadline, the list of qualified inspectors, and the repair schedule are the same.',
					'What changes is the local enforcement agency: the city or county department that receives reports of immediate threats and enforces the repair schedule. The statute lets cities and counties set requirements that are stricter than the state law. Check with your city’s building department, or the county’s if you are in an unincorporated area, for how it handles reports and enforcement.',
				],
			},
			{
				heading: 'Missed the Deadline? What to Do Now',
				paragraphs: [
					'If you missed the January 1, 2026 deadline, hire a qualified inspector now and have the inspection done as soon as you can. The civil penalties in the statute apply when required repairs are not finished on time, and the inspection requirement itself is enforced locally, so the report is what starts the repair clock and shows the building is on track.',
					'Do not wait for a complaint. Hire a qualified inspector now and schedule the inspection as soon as you can. The sooner the report exists, the sooner the repair clock starts and the sooner you can show the building is on track.',
					'If you already have a report, check that it was done by one of the inspectors the law lists and that it covers each type of element. An older report from before 2019 no longer helps: that exemption ran only until January 1, 2026.',
					'If the inspector flags an immediate threat, keep people off that balcony or stair right away, and tell your tenants why. For other inspections, give tenants the usual written notice before anyone enters a unit, which for non-emergency visits is generally 24 hours.',
					'Ask your attorney whether any part of the cost can be recovered under Los Angeles’ rent rules. Do not assume it can.',
				],
			},
			{
				heading: 'Selling a Building: The Report Goes to the Buyer',
				paragraphs: [
					'The statute says copies of all inspection reports have to be kept in the owner’s permanent records for at least two inspection cycles, and that they must be disclosed and delivered to the buyer at the time of any later sale. Expect a buyer to ask for the report early, and to ask about any open repairs.',
					'In our experience, an unknown balcony problem is the kind of surprise that turns into a price reduction during escrow. At [1513 Arlington Ave](/case-studies/1513-arlington-ave-arlington-heights-apartments/), a 9-unit building, our seller did not want to pay for the electrical sub-panel replacement or the SB 721 inspection before closing, so we structured the sale for the buyer to take both on. The building sold for $1,400,000 and our seller completed his 1031 exchange.',
					'If you can, get the inspection done before you list. A clean report is a selling point, and a known repair with a bid attached is easier for a buyer to price than an open question. Our guide to [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains how condition and deferred work come off the price, and our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) shows where it fits. What you keep also depends on taxes, so see our guide to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) and, for larger City of Los Angeles sales, [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/).',
				],
			},
			{
				heading: 'Tips for Owners',
				paragraphs: [
					'Get two or three bids for any repair, and compare them against the inspector’s written recommendations. Ask each contractor whether the quote includes permits and the waterproofing details LADBS requires.',
					'Treat waterproofing as maintenance, not a one-time fix. Sealants and coatings wear out, and the inspector has to estimate how long each element should keep performing. Planning for that is cheaper than emergency repairs.',
					'Keep a file for each building: the inspector’s qualifications, the report, photographs, permits, repair invoices, and any correspondence with the city. The law expects you to keep the reports for two inspection cycles.',
					'Ask your inspector to schedule a final report once repairs are complete. The law lets you request one, and it is useful proof for a buyer, a lender, or the city.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are thinking about selling a building with balconies or exterior stairs, we can help you decide whether to inspect and repair first or sell as is, and how to price either way. Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov). Not sure who to hire? Our guide to [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) explains what to look for.',
					'This article is general information, not legal or engineering advice. The law and Los Angeles’ procedures can change, so please confirm the details with a licensed inspector and your attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Health and Safety Code section 17973 (SB 721), as amended 2025](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17973)',
					'[Los Angeles Housing Department: Exterior Elevated Elements (E3) Inspection Law, Apartment Buildings](https://housing.lacity.gov/e3-apartments)',
					'[LADBS Information Bulletin P/BC 2026-144: Building Standards for Immediate Enforcement, Exterior Elevated Elements](https://dbs.lacity.gov/sites/default/files/efs/forms/pc17/ib-p-bc-2017-144-exterior-elevated-elements.pdf)',
				],
			},
		],
	},
	{
		slug: 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel',
		author: 'troy-lucero',
		title: 'LA Apartment Air Conditioning: What LA County’s 82-Degree Rule Means for Owners, and Where the City of LA Stands',
		seoTitle: 'LA Apartment AC: County 82°F Rule vs. City of LA Status',
		description:
			'No law requires AC in every LA apartment. LA County’s 82°F rule covers unincorporated areas; the City of LA has not adopted one yet. Electrical panel tips.',
		date: '2026-10-22',
		image: {
			src: '/images/insights/la-apartment-air-conditioning-electrical.png',
			alt: 'Graphic: no law requires air conditioning in every Los Angeles apartment, but cooling rules are coming. LA County sets an 82 degree limit starting January 1, 2027 in unincorporated areas, and the City of Los Angeles has voted to move toward the same rule. Check your electrical panel now.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Where things stand today (October 2026): the City of Los Angeles has not adopted an air conditioning or maximum-temperature rule for apartments. Its council has voted to pursue one, and LA County’s rule applies only in unincorporated areas.',
					'No law requires an owner to install air conditioning in every apartment. What exists is narrower: Los Angeles County has an 82°F indoor temperature limit for rentals in unincorporated areas, and the City of Los Angeles has voted to move toward the same standard. Neither one says “install AC.” They say the unit has to stay cool enough, and how you get there is up to you.',
					'Where the rule applies, the county does not require electrical upgrades, but it strongly recommends that units can safely support cooling devices. In an older building, the electrical system is usually the real constraint, not the air conditioner.',
					'Tenants in county areas already have the right to plug in a portable air conditioner without penalty. Even where that is not the law, expect more of them to do it, which puts more load on old wiring and sub panels.',
					'The practical move for an owner is to find out now what your panels and wiring can handle, try the inexpensive passive fixes first, and plan any electrical work for a time you choose rather than a time a complaint chooses.',
				],
			},
			{
				heading: 'Is There a Law Requiring Air Conditioning in Every Unit?',
				paragraphs: [
					'No. We looked for it, because owners keep hearing that there is one. There are three separate things that get mixed together, and none of them is an air conditioner mandate.',
					'First, California’s SB 655, signed in 2025, added Section 17914 to the Health and Safety Code. It declares it the policy of the state that all dwelling units should be able to attain and maintain a safe maximum indoor temperature, and it tells state agencies to consider that policy, including when they write regulations beginning January 1, 2027. It does not put a duty on a landlord, and the statute says it does not expand any obligation of the state. Think of it as a signal about where state regulation is headed. The bill’s own findings note that California building standards already set a minimum indoor temperature of 68°F but have no maximum.',
					'Second, Los Angeles County adopted an ordinance setting a maximum indoor temperature of 82°F in rental units in unincorporated areas of the county. It is the one most owners are really asking about.',
					'Third, the City of Los Angeles has not adopted its own rule as far as we can find. On February 17, 2026 the City Council unanimously passed a motion directing the City to adopt an 82°F standard that conforms to the county’s ordinance. The council’s own press release notes that providing heat is currently required for owners but a cooling method is not, and the motion also asks LADWP to report on incentive programs for apartment owners. A motion starts the process; it is not itself the ordinance, and we have not found an adopted city ordinance. Confirm the current status with the Los Angeles Housing Department before you make decisions, because this could move quickly.',
				],
			},
			{
				heading: 'What the LA County 82-Degree Rule Says',
				paragraphs: [
					'The county ordinance applies to rental units in unincorporated Los Angeles County. It does not apply inside incorporated cities, which includes the City of Los Angeles, Santa Monica, Beverly Hills, and West Hollywood, unless those cities adopt something similar. Owner-occupied units, mobile homes, vacant units, and properties already inspected for habitability by another government agency are outside it.',
					'Where it applies, the landlord is responsible for making sure habitable rooms can stay at or below 82°F. Enforcement starts January 1, 2027, or when the county approves the related fee if that is later, and it is complaint-based. The county has described an education-first approach that starts with passive cooling practices.',
					'The ordinance gives “small property” landlords more time. Under the county’s guidance, they need to meet the standard in at least one habitable room per unit by January 1, 2027 and in all habitable rooms by January 1, 2032. The county defines a small landlord narrowly: for example, someone who controls one rental property of no more than 10 units, or up to three properties of 10 or fewer units combined, and not a corporation or an LLC with a corporate member. Check the county’s definition against how your ownership is structured.',
					'Owners who need retrofits to comply can ask for an extension. The county’s presentation describes a potential two-year extension, so do not wait until the last minute to ask.',
				],
			},
			{
				heading: 'What Tenants Are Allowed to Do',
				paragraphs: [
					'In the county’s rule, tenants may add portable or non-mechanical cooling, such as a plug-in air conditioner, a fan, or blackout curtains. They have to give the landlord written notice at least five days before installing, follow the manufacturer’s safety guidelines, and not alter the unit.',
					'Tenants cannot be evicted, penalized, or charged extra for installing portable cooling, and a landlord cannot raise rent or add fees because of it. The cost of a portable unit cannot be passed through to the tenant. The county’s landlord page does not say who pays for the electricity those units use, so check that with your attorney.',
					'Other costs a landlord incurs to comply may be recoverable through the county’s Rent Stabilization and Tenant Protection Ordinance process, which requires an application and review and is subject to the rent increase cap. The City of Los Angeles has its own rent rules, so do not assume the same path would apply to a building in the city.',
				],
			},
			{
				heading: 'Why the Electrical Sub Panel Matters',
				paragraphs: [
					'Older Los Angeles apartment buildings were not wired for air conditioning. A building from the 1950s or 1960s may have a main service sized for lights, a refrigerator, and a range, with a small panel in each unit or a shared panel serving several units. Add a window air conditioner or a mini-split in every unit on a hot afternoon, and a panel that was fine for decades can be pushed to its limit.',
					'There are really four questions: how much capacity is in the main service, how much room is left in the panel feeding each unit, what condition the panel and wiring are in, and whether there are open breaker spaces for a dedicated circuit. A panel can have enough electrical capacity but no physical space for another breaker, and the reverse can also be true.',
					'Many window units can plug into a standard circuit. Larger units, and most permanently installed ductless mini-splits, need their own dedicated circuit. Tenants who plug a big unit into an overloaded kitchen or bedroom circuit are the case to worry about: tripped breakers at best, overheated wiring at worst.',
					'In our experience, the electrical panel is also where deals get tested. At [1513 Arlington Ave](/case-studies/1513-arlington-ave-arlington-heights-apartments/), a 9-unit building, the sub-panel replacement was one of the items our seller did not want to pay for before closing. We structured the sale so the buyer took it on, and the building sold for $1,400,000. Buyers and their inspectors look hard at old panels, and the new cooling rules give them one more reason to.',
				],
			},
			{
				heading: 'Panels That Deserve Extra Attention',
				paragraphs: [
					'Some older panel brands have a bad reputation. Federal Pacific Electric (Stab-Lok) and Zinsco panels are flagged by home and multifamily inspectors, and the concern is that the breakers may not trip when they should. We are not engineers, and we have not been able to verify a federal recall, so treat this as a reason to have a licensed electrician look rather than a conclusion.',
					'Insurance is the practical side. Some insurers ask about or surcharge certain panel types, so it is worth asking your insurance agent before an electrician tells you what you have.',
					'Some buildings from the 1960s and early 1970s also have aluminum branch wiring, which needs different connectors and care. If your building is from that era, mention it to the electrician when you ask for the assessment.',
				],
			},
			{
				heading: 'Permits and Who to Hire',
				paragraphs: [
					'Replacing a panel or adding circuits in the City of Los Angeles generally takes an electrical permit from the Los Angeles Department of Building and Safety (LADBS), and installing a mini-split may need a mechanical permit as well. LADBS publishes an electrical permit application that covers apartment and condominium work. Confirm the permits for your specific project with LADBS or your contractor before work starts.',
					'Hire a licensed electrician to do a written assessment, including a load calculation, rather than guessing. Ask for the panel brand and age, the size of the main service and the unit panels, the number of open breaker spaces, the condition of the wiring, and a priced list of what it would take to put one dedicated cooling circuit in each unit.',
					'If the building’s main service has to be made larger, the utility will be involved, and that can add lead time. Ask early.',
				],
			},
			{
				heading: 'Tips for Owners',
				paragraphs: [
					'Start with passive cooling. Cool roof coatings, window shades or film, awnings, ceiling fans, and shade trees all reduce indoor heat and are the first steps the county’s guidance points to. They are also the cheapest way to see how far you can get without touching the electrical system.',
					'Get an electrical assessment before you need one. Even if your building is in the City of Los Angeles and no rule applies yet, knowing what your panels can handle lets you budget. The county’s own guidance recommends confirming that your wiring is up to code and that there are outlets where tenants will use cooling devices.',
					'Combine the work. If a unit is vacant, that is the best time to replace its panel or run a dedicated circuit, because you will not disturb a tenant or need to schedule entry. If you plan to paint, re-roof, or do SB 721 balcony repairs, ask whether the electrical work can be done at the same time. Our [SB 721 guide](/insights/sb-721-balcony-inspection-los-angeles-apartment-owners/) covers the balcony side.',
					'Decide how the electricity will be paid for. If each unit has its own meter, a tenant who runs an air conditioner pays the bill. If the building is on a house meter, owner-installed cooling shifts that cost to you. Know which situation you have before you choose between providing cooling and allowing tenants to bring their own.',
					'Plan for tenant-installed units. Tell tenants in writing what size unit your wiring can safely support, and where they can plug it in. That protects them and you.',
					'Look at incentives. The county’s financing page lists programs including Clean Power Alliance’s air conditioning and panel upgrade programs, SoCalGas’s multifamily rebates, and federal and state programs for heat pumps and panels. Eligibility depends on the program and on which utility serves your building, so confirm before you count on any of them.',
					'Keep records. Photos, the electrician’s assessment, permits, and invoices will matter if there is a complaint, an insurance question, or a sale.',
				],
			},
			{
				heading: 'How This Affects Value and Selling',
				paragraphs: [
					'A buyer does not pay for an air conditioner you might someday need, but a buyer does subtract for a panel that has to be replaced. Expect buyers to ask about panel brand and age, any cooling rules that apply to the building, and what the owner has already done. A building with a recent electrical assessment and a documented plan is easier to price than one with unknowns.',
					'Our guide to [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains how deferred work comes off the price, and our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) shows where to get ahead of it. What you keep after the sale also depends on taxes, so see our guides to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) and, for larger City of Los Angeles sales, [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/).',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are thinking about selling a building with older electrical, we can help you decide whether to upgrade first or sell as is, and how to price either way. Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov). Not sure who to hire? Our guide to [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) explains what to look for.',
					'This article is general information, not legal or engineering advice. These rules are changing, so confirm the details with an attorney, a licensed electrician, and the agency that governs your property.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California SB 655 (2025), Health and Safety Code section 17914: indoor temperature](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB655)',
					'[LA County Cool and Healthy Homes: How can property owners comply?](https://coolhealthyhomes.org/owner/comply)',
					'[LA County Cool and Healthy Homes: financing and incentive programs](https://coolhealthyhomes.org/financing)',
					'[LA County Board of Supervisors presentation: Maximum Indoor Residential Temperature Threshold Ordinance, August 5, 2025](https://file.lacounty.gov/SDSInter/bos/supdocs/205876.pdf)',
					'[Councilmembers Hernandez and Blumenfield motion to establish a maximum indoor temperature, City of Los Angeles](https://cd1.lacity.gov/press-releases/councilmembers-hernandez-and-blumenfields-motion-establish-maximum-indoor)',
					'[LADBS application for electrical permit](https://dbs.lacity.gov/sites/default/files/efs/forms/pc17/application-for-electrical-permit-pc-elec-app-02.pdf)',
				],
			},
		],
	},
	{
		"slug": "sola-impact-jpmorgan-foreclosure-what-it-means-la-apartments",
		"author": "troy-lucero",
		"title": "JPMorgan Moves to Foreclose on SoLa Impact's LA Apartments: What It Means for Owners",
		"seoTitle": "SoLa Impact Foreclosure: What It Means for LA Owners",
		"description": "JPMorgan sued SoLa Impact's Fund II over 72 defaulted loans on about 60 LA County apartment buildings. What happened, and what it means for LA owners in 2027.",
		"date": "2026-12-09",
		"toc": true,
		"image": { "src": "/images/insights/sola-impact-jpmorgan-foreclosure.webp", "alt": "Graphic: JPMorgan moves to foreclose on SoLa Impact's LA apartments. 72 loans alleged in default, more than $74 million in principal sought, about 60 LA County buildings. What it means: lenders are losing patience with buildings that don't collect rent, more lender-driven sales are likely in South LA in 2027, and buyers will check rent ledgers, not just rent rolls. Allegations only; no court has ruled.", "width": 1200, "height": 900 },
		"highlights": [
			"JPMorgan Chase sued SoLa Impact's Fund II on Dec. 1, alleging defaults on 72 loans tied to about 60 LA County apartment buildings, [The Real Deal reported](https://therealdeal.com/la/2026/12/09/jpmorgan-launches-74-million-foreclosure-on-sola-impact/).",
			"The bank wants more than $74 million in principal, a court-appointed receiver, and the rents paid since May.",
			"SoLa blames LA's eviction threshold rule and says many of its subsidized tenants stopped paying. These are allegations; no court has ruled.",
			"For owners: expect more lender-driven sales in South LA in 2027, and buyers checking rent collections, not just rent rolls."
		],
		"sections": [
			{
				"heading": "What Happened",
				"paragraphs": [
					"According to the lawsuit, as reported by The Real Deal, SoLa Impact Fund II stopped making monthly payments on 70 of its 72 loans in May 2026 and on another loan in June. JPMorgan sent default notices in August, demanded full repayment on 71 loans in September, and sent a default notice on the last loan in October.",
					"The loans were made by First Republic Bank between 2019 and 2022. JPMorgan took them over when it bought the failed bank in 2023.",
					"The fund's properties are mostly small buildings, from four to about a dozen units, in South LA, Florence and East LA. The suit covers 68 parcels. If JPMorgan wins, they could be sold and the fund's investors could lose their stake. JPMorgan is also asking for an accounting of how the rent money was spent.",
					"SoLa says it offered several ways to restructure the debt and asked for time to refinance, and that JPMorgan turned them down. JPMorgan declined to comment to The Real Deal. These are claims in a lawsuit that has just been filed. A court has not ruled on them.",
					"The trouble didn't start this year. In emails The Real Deal obtained, the company said that as of September 2024, Fund II had stopped paying investor distributions and was selling properties at a negative 7.4% return."
				]
			},
			{
				"heading": "Why Unpaid Rent Is at the Center",
				"paragraphs": [
					"Since March 27, 2023, landlords in the City of Los Angeles cannot evict a tenant for unpaid rent until the tenant owes more than one month of fair market rent, the figure HUD sets every year. This is the city's Eviction Threshold Ordinance.",
					"For a tenant with a Section 8 voucher, the housing authority pays most of the rent and the tenant pays a smaller share. If that share is small, it can take many months of missed payments to pass the threshold. Hypothetical example: a tenant whose share is $400 a month, in a unit where one month of fair market rent is $2,900, would have to miss more than seven months before the owner could file for eviction for nonpayment. On a small building, a few tenants like that can wipe out the cash flow that pays the mortgage.",
					"The rule is being challenged. A state Court of Appeal upheld it in 2026, and the California Supreme Court agreed in August to hear the Apartment Association of Greater Los Angeles's appeal. The ruling will matter to every owner in the city.",
					"Some of the buildings in the suit are in unincorporated areas such as Florence and East LA. Those follow LA County rules, not City rules. The County has its own threshold, and in 2026 the Board of Supervisors approved raising it from one month to two months of fair market rent, according to Supervisor Janice Hahn's office."
				]
			},
			{
				"heading": "What This Means for LA Apartment Owners",
				"paragraphs": [
					"Lenders are done waiting. Many small LA buildings carry loans made from 2019 to 2022, at rates far below today's. When those buildings also have weak rent collections, the debt stops working. This suit shows a large bank is willing to go to court, ask for a receiver and take the rents rather than extend. Owners with loans maturing or resetting in 2027 should talk to their lender early, with real numbers.",
					"More lender-driven sales are coming to South LA. If a receiver takes over and the buildings are sold, dozens of small properties could hit the market over the next year or two. That is a chance for buyers, but it can also weigh on prices nearby. In our [South LA market report](/insights/south-la-apartment-market-report/), sales of 5 to 99 unit buildings doubled from 29 to 58 from Jan. 1 to Nov. 30, 2026, compared with the same period in 2025. The median cap rate rose from 6.50% to 7.50%, and the median price per unit for rent-controlled buildings fell about 9%.",
					"Buyers will check rent collections, not just rent rolls. A rent roll shows what tenants owe, not what they pay. Expect buyers and lenders to ask for 12 months of rent ledgers, arrears by unit, housing-assistance payment records and tenant estoppels. They will price in the time it takes to recover a unit. Owners who plan to sell in 2027 should get those records in order now.",
					"Voucher income carries risk that isn't in the rent roll. Section 8 pays reliably when the program is funded and the tenant pays their share. But the program has had funding scares: the Housing Authority of the City of Los Angeles stopped taking new applicants in 2025, citing federal funding uncertainty. And when the tenant's share goes unpaid, the threshold rule means long delays.",
					"Watch the Supreme Court. If the court strikes down the City's threshold, owners regain a faster path on unpaid rent, and buildings with high arrears become easier to finance and sell. If the rule stands, expect buyers to keep pricing in that risk, especially for small buildings."
				]
			},
			{
				"heading": "What to Do Now",
				"paragraphs": [
					"Pull a 12-month rent ledger for each building and total the arrears by unit.",
					"Check your loan's maturity, rate reset and covenants, and talk to your lender before a problem starts.",
					"If you are thinking of selling, know what your building is worth with today's collections and cap rates. Our [free broker opinion of value](/broker-opinion-of-value/) is a good place to start.",
					"This article is for general information. It is not legal, tax or financial advice. The lawsuit's claims have not been decided by a court."
				]
			}
		]
	},
	{
		slug: 'measure-ula-price-line-la-apartment-sales-what-to-change',
		author: 'troy-lucero',
		title: 'LA Apartment Sales Pile Up Just Under the Measure ULA Line, and What I Would Change',
		seoTitle: 'Measure ULA: Apartment Sales Bunch Under the Line',
		description:
			'In 12 months, 17 City of LA apartment sales closed just under the Measure ULA line and none just over it. What the data shows, and what I would change about the tax.',
		date: '2026-12-07',
		toc: true,
		image: {
			src: '/images/insights/measure-ula-price-line.webp',
			alt: 'Graphic: from July 2025 to June 2026, 17 City of Los Angeles apartment sales closed from $5.1 million to $5.3 million, just under the Measure ULA line, and none closed from $5.3 million to $5.52 million, just over it. Source: CoStar.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'From July 2025 to June 2026, 17 City of Los Angeles apartment sales (5+ units) closed at prices from about $5.1 million to $5.3 million, just under the Measure ULA line. None closed from $5.3 million to about $5.52 million, the stretch just over it. In the rest of LA County, where ULA does not apply, the same two ranges had 10 sales under and 7 over.',
					'This is a pattern, not proof. It is one year of CoStar data and the numbers are small, but it is what you would expect if sellers are pricing to stay under the tax.',
					'Measure ULA is charged on the sale price, not on your profit. An owner who bought at $10 million and sells at $7 million still owes about $280,000.',
					'My view: the tax should be repealed. If it stays, it should be charged on the gain, not on the whole price. The reasons are below, and they are my opinion, not a legal or tax opinion.',
				],
			},
			{
				heading: 'What Measure ULA Charges',
				paragraphs: [
					'Measure ULA is a City of Los Angeles transfer tax on sales above a set price, paid in addition to the City’s regular 0.45% transfer tax. It was approved by city voters in 2022 and funds affordable housing and tenant resources, according to the City’s Office of Finance. The tax applies to the whole sale price, not just the part above the line, so one dollar over the line can cost a seller about $212,000 when the line is $5.3 million.',
					'For closings from July 1, 2025 through June 30, 2026, the first line was $5.3 million (4%) and the second was $10.6 million (5.5%). For closings after June 30, 2026, they are $5.4 million and $10.9 million. Our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) explains the thresholds, and the [calculator](/measure-ula-calculator/) shows what a seller keeps at any price.',
					'Because the tax is on the whole price, there is a stretch of prices just above the line where a higher price leaves the seller with less money than a sale at the line. With a $5.3 million line, that stretch runs from $5.3 million to about $5.52 million.',
				],
			},
			{
				heading: 'What the Sales Show',
				paragraphs: [
					'We looked at CoStar sales records for apartment buildings of five or more units that closed from July 1, 2025 to June 30, 2026. That is the 12 months when the first line stayed at $5.3 million the whole time.',
					'In the City of Los Angeles, 17 buildings sold at prices from about $5.1 million to $5.3 million, just under the line. None sold from $5.3 million to $5.52 million, just over it. Outside the city, where ULA does not apply, the same two price ranges had 10 sales under and 7 over. A gap as large as the City’s would be unlikely if sellers ignored the line.',
					'Buildings do sell above the line. In those 12 months 121 City of Los Angeles sales closed above $5.3 million, but 119 of them closed more than 10% above it, at roughly $5.8 million or more, where a higher price nets the seller more again. They are not in the stretch where the tax takes the most.',
					'The upper line shows the same lean, with far fewer sales. Within 10% of the $10.6 million line, 9 City of Los Angeles sales closed under it and none at or over it, against 7 and 7 in the rest of the County. That sample is small, so treat it as a hint.',
				],
			},
			{
				heading: 'How to Read This Data',
				paragraphs: [
					'This is a pattern, not proof. It covers one year, the counts are small, and CoStar is still adding late-reported sales. We cannot tell why any single building sold at the price it did.',
					'How we counted: five or more units, closed Jul 1, 2025 to Jun 30, 2026, duplicate records and sales flagged as approximate or allocated prices removed, and properties in ZIP codes that straddle the City line left out. The comparison group is every other LA County city, except Santa Monica and Culver City, which have their own transfer taxes.',
				],
			},
			{
				heading: 'A Loss Still Gets Taxed: An Example',
				paragraphs: [
					'Here is an example with round numbers, not a real property. An owner buys an apartment building in the City of Los Angeles for $10,000,000. A few years later the building is worth $7,000,000 after losing 30% of its value. The owner decides to sell.',
					'For a closing after June 30, 2026, $7,000,000 is above $5.4 million and below $10.9 million, so the ULA tax is 4% of the full price: $280,000. The City’s regular transfer tax of 0.45% adds $31,500 and the LA County tax of $1.10 per $1,000 adds $7,700, for $319,200 in transfer taxes in all.',
					'The owner has already lost $3,000,000 of value and the tax is charged anyway, before the loan payoff, the commission, and other closing costs. The City’s Office of Finance says the tax is calculated on the value of the property interest conveyed. We found no exemption in its FAQ that depends on whether the seller made or lost money. The exemptions it lists turn on who the buyer is, such as qualified affordable housing organizations and government agencies. The one new exception, Measure TE for Palisades Fire properties, turns on fire damage and who owned the property on January 7, 2025, not on whether the owner made or lost money.',
				],
			},
			{
				heading: 'My First Recommendation: Repeal the Tax',
				paragraphs: [
					'These next sections are my opinion, as an LA apartment broker.',
					'The tax changes what owners do. Before a sale, an owner has to weigh a very large additional tax on top of the loan payoff, the commission, and closing costs. For some owners the math says do not sell. Where they need cash from the building, it can make more sense to keep it and refinance, which does not trigger a transfer tax.',
					'I also think the tax can cost Los Angeles revenue over time, because of Proposition 13. Under Proposition 13, a property’s assessed value is reset to its current market value when it changes hands, and otherwise it can rise by no more than 2% a year (see the [State Board of Equalization](https://www.boe.ca.gov/proptaxes/supplemental-assessment/)). A building held for many years often carries an assessed value far below what it would sell for. Every sale that does not happen is a reassessment that does not happen, and the extra property tax it would have raised is missed every year until the building eventually changes hands. Property tax is shared among the County, schools, the City and other local agencies.',
					'I have not modeled how large this effect is, and the tax does raise money for housing programs that many people value. But a tax that discourages sales may collect once and lose revenue every year after, and I think lawmakers and voters should weigh that. For that reason, my first recommendation is to repeal Measure ULA.',
				],
			},
			{
				heading: 'At the Very Least, Tax the Gain, Not the Price',
				paragraphs: [
					'If repeal is not realistic, my second recommendation is that the tax apply only to the profit on a sale, not the entire price. That is how a capital gains tax works.',
					'Go back to the example. The owner who bought at $10,000,000 and sells at $7,000,000 has no gain, so the tax would be zero. Under the current rule the same owner pays $280,000 on top of a $3,000,000 loss. A tax on the gain would reach owners who sold for more than they paid and leave alone the owners who did not.',
					'Measure ULA was approved by voters, so a change this large would likely need to go back to voters. That is a reason to start the conversation now, not a reason to leave the rule as it is.',
				],
			},
			{
				heading: 'What to Do Today',
				paragraphs: [
					'The law as it stands is what matters for a sale you are planning. If your building could price near $5.4 million or $10.9 million, run your price through the [Measure ULA calculator](/measure-ula-calculator/) before you list, and read our guide to [holding or selling under Measure ULA](/insights/measure-ula-hold-or-sell-la-apartment-building/).',
					'A free [Broker Opinion of Value](/contact/?intent=bov) shows what you would net at several prices and closing dates. This article is general information, not tax or legal advice. Please confirm how Measure ULA applies to your sale with your CPA or tax attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'CoStar sales data, analysis by Highlight Multifamily Group, apartment sales of 5+ units closed July 1, 2025 to June 30, 2026.',
					'[City of Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
					'[California State Board of Equalization: Supplemental assessments (reassessment at a change in ownership)](https://www.boe.ca.gov/proptaxes/supplemental-assessment/)',
				],
			},
		],
	},
	{
		slug: 'measure-ula-hold-or-sell-la-apartment-building',
		author: 'troy-lucero',
		title: 'Measure ULA: Should You Hold or Sell Your LA Apartment Building?',
		seoTitle: 'Measure ULA: Hold or Sell Your LA Apartment Building?',
		description:
			'Measure ULA taxes the whole sale price, not your profit. How the tax changes the hold-or-sell decision for LA apartment owners, with worked examples.',
		date: '2026-10-27',
		updated: '2026-12-07',
		image: {
			src: '/images/insights/measure-ula-hold-or-sell.webp',
			alt: 'Graphic: the Measure ULA tax is charged on the sale price, not your profit, at 0%, 4%, or 5.5% depending on price. Waiting does not remove it, so model it with the free calculator.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Measure ULA is charged on the sale price, not on your gain. It is owed whether you made money on the building or lost it.',
					'Waiting does not make the tax go away. It is a cost of selling at any time, so for most owners it affects when and at what price they sell more than whether they sell.',
					'The tax matters most when a price lands near $5.4 million or $10.9 million. Between those lines, a few percent on the whole price can cost most of a year of the building’s income.',
					'Decide on your goals first, then model the tax. Our free Measure ULA calculator shows what you would keep at any price.',
				],
			},
			{
				heading: 'Why Measure ULA Is a Hold-or-Sell Question',
				paragraphs: [
					'Most taxes on a sale depend on how much you gained. Measure ULA does not. The City of Los Angeles charges it on the value of the property being sold, and for closings after June 30, 2026 the rate is 0% at or below $5.4 million, 4% above $5.4 million and under $10.9 million, and 5.5% at $10.9 million or more. The rate applies to the entire price. If you want the mechanics, start with our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/).',
					'Because it is a flat percentage of the price, it hits an owner with a low basis and an owner with a high basis equally. That is why it changes how owners think about holding: for a building above the first line, a sale carries a large, certain cost that has nothing to do with how well the building has performed.',
				],
			},
			{
				heading: 'What the Tax Costs at Different Prices',
				paragraphs: [
					'At $5,400,000 the ULA tax is zero. At $5,400,001 it is 4% of the full price, about $216,000.',
					'At $6,000,000 the ULA tax is $240,000. The City’s regular transfer tax of 0.45% adds $27,000, and the LA County tax of $1.10 per $1,000 adds $6,600, for $273,600 in transfer taxes in all, or 4.56% of the price.',
					'At $12,000,000 the ULA tax is $660,000. With the regular City and County taxes, transfer taxes total $727,200, or 6.06% of the price.',
					'These figures are before the broker’s commission, other closing costs, and your income taxes. You can run your own price through the [Measure ULA calculator](/measure-ula-calculator/).',
				],
			},
			{
				heading: 'The Tax in Terms of Income',
				paragraphs: [
					'A useful way to judge the tax is to compare it with what the building earns. Suppose a building sells for $6,000,000 at a 5.5% cap rate. Its net operating income is about $330,000 a year. The $240,000 ULA tax is about 8.7 months of that income, paid once, on the day you sell.',
					'That framing does not tell you whether to sell. It tells you what the exit costs, so you can weigh it against the other things on the scale: the income you keep earning if you hold, the repairs and compliance work coming up, and what you plan to do with the proceeds.',
				],
			},
			{
				heading: 'Reasons Owners Choose to Hold',
				paragraphs: [
					'The income continues. Every year you hold, you keep collecting the building’s net operating income, and the tax is not due until you sell.',
					'The thresholds move up. The City adjusts both lines every year for inflation, so a building that sits just over a line today could be under it after a future adjustment, if its value does not rise faster. We confirm the current figures with the City before pricing, because they change each July.',
					'A planned handoff. Some owners intend to pass the building to family. That does not avoid ULA, since a later sale above a line would owe it too, but an heir’s income tax on a sale soon after inheriting is often small because of the stepped-up basis rule. Ask your CPA and attorney how it applies to you. Our guide to [inherited apartment buildings](/insights/inherited-apartment-building-los-angeles-what-to-do/) covers the basics.',
				],
			},
			{
				heading: 'Reasons Owners Sell Anyway',
				paragraphs: [
					'The tax is real, but it is only one side of the decision. Owners still sell above the lines for reasons that have nothing to do with ULA. They may be ready to stop managing, face costly repairs or compliance work, want to move capital out of one building into several, or be concerned about how much of their wealth sits in a single property.',
					'It also helps to remember that waiting does not remove the tax. If you will sell eventually, and the building will still be above a line then, the tax is part of the exit either way. It is worth modeling now, but it should not trap you into holding a building that no longer fits your plans. A [1031 exchange](/1031-exchanges/) can defer your capital gains tax, but it does not exempt a sale from Measure ULA.',
				],
			},
			{
				heading: 'Questions to Ask Before You Decide',
				paragraphs: [
					'What would I net at today’s price, and at a price just under the nearest line? Run both in the [calculator](/measure-ula-calculator/).',
					'What does the building earn after expenses, and what repairs or compliance costs are coming?',
					'What will I do with the money, and how does that compare with what the building earns now?',
					'Is my price close enough to a line that a modest price change would leave me with more? If so, a [Broker Opinion of Value](/contact/?intent=bov) can show your net at several prices.',
					'Which tax advisor and attorney will confirm how ULA and my income taxes apply before I list?',
				],
			},
			{
				heading: 'If Your Building Is Near a Line',
				paragraphs: [
					'A building priced just over $5.4 million or $10.9 million is in a stretch where a higher price can put less money in your pocket, which we describe in our guide to the [dead zone above each threshold](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/). The calculator flags it and shows the price you would need to reach to come out even. At the $5.4 million line, that price is about $5.625 million. If your building sits in that range, the decision is not only hold versus sell. It is also what price to sell at.',
					'Be careful with any plan to restructure a sale to avoid the tax. The City reviews payments through its own compliance process, and it will invoice the difference if it finds an underpayment. Take any such idea to a tax attorney first.',
				],
			},
			{
				heading: 'Not in the City of Los Angeles?',
				paragraphs: [
					'Measure ULA stops at the City of Los Angeles line. Buildings in [West Hollywood](/submarkets/west-hollywood/) and [Beverly Hills](/submarkets/beverly-hills/) owe no city transfer tax, and [Santa Monica](/submarkets/santa-monica/) has its own tax, Measure GS, at $8 million and up. The calculator covers all of these.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are weighing a sale and your building could land near a line, start with the [Measure ULA calculator](/measure-ula-calculator/), then request a free [Broker Opinion of Value](/contact/?intent=bov). We will show you what you would net at different prices and closing dates, and whether holding makes sense for you.',
					'This article is general information, not tax or legal advice. Please confirm how Measure ULA applies to your sale with your CPA or tax attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[City of Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
	{
		slug: 'sb-1365-emergency-rent-cap-la-apartment-owners',
		author: 'troy-lucero',
		title: 'SB 1365: California’s Emergency Rent Cap Will Cover Leases of Any Length',
		seoTitle: 'SB 1365 Emergency Rent Cap: What LA Owners Must Know',
		description:
			'SB 1365 extends California’s 10% emergency rent cap to every lease and makes the repair-cost exception a defense you must prove. What LA owners should do.',
		date: '2026-10-27',
		image: {
			src: '/images/insights/sb-1365-emergency-rent-cap.webp',
			alt: 'Graphic: under SB 1365, California’s 10% emergency rent cap applies to leases of any length, effective January 1, 2027.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Governor Newsom signed SB 1365 on September 30, 2026. It changes the part of California’s price gouging law that limits rent increases after a declared emergency.',
					'The 10% cap will now apply to rental housing with a lease of any length. Before, it covered only housing with an initial lease term of one year or less.',
					'The old exceptions are now affirmative defenses. If you charge more than 10% during an emergency, you would have to prove the exception applies.',
					'As a regular, non-urgency law, it takes effect January 1, 2027. It does not change rent control. The City’s Rent Stabilization Ordinance and AB 1482 still set their own, lower limits.',
				],
			},
			{
				heading: 'How the Emergency Rent Cap Works',
				paragraphs: [
					'California Penal Code section 396 is the state’s price gouging law. When the President or the Governor proclaims a state of emergency, or a county, city, or city and county declares a local emergency, it becomes unlawful to raise the rental price of housing by more than 10% for an existing or prospective tenant. The limit lasts for 30 days after the proclamation or declaration, or for any longer period the proclamation is extended, and local officials can extend it in steps of up to 30 days.',
					'A violation is a misdemeanor, punishable by up to a year in county jail, a fine of up to $10,000, or both. It is also treated as an unlawful business practice, which opens the door to civil remedies on top of the criminal penalty. SB 1365 amends section 396 and does not change those penalties.',
				],
			},
			{
				heading: 'What SB 1365 Changes',
				paragraphs: [
					'Leases of any length. Under the old law, “housing” meant rental housing with an initial lease term of no longer than one year. SB 1365 defines it as any rental housing, regardless of the length of the initial lease. A long-term lease will no longer put a unit outside the cap.',
					'Exceptions become defenses. The old statute exempted certain increases. The new statute makes them affirmative defenses, which means a landlord charged with violating the cap has to prove the facts that bring the increase within the defense.',
					'Two defenses for rent increases. First, the tenant contractually agreed to the increase before the emergency was proclaimed. Second, the increase is directly attributable to the cost of repairs or additions beyond normal maintenance that were incurred within the year before the proclamation, and either the unit was rented, advertised, or offered for rent when the costs were incurred, or the owner can prove that, within that year, the intent to offer the unit for rent within six months of the work already existed.',
					'A tighter daily-rate rule. For housing that was not offered at a daily rate in the year before the emergency but is afterward, the bill sets the rental price at one-thirtieth of the amount that applies to housing not offered for rent in the prior year. That mostly affects short-term rentals.',
				],
			},
			{
				heading: 'How the Rental Price Is Measured',
				paragraphs: [
					'The cap is measured from the rent the tenant actually paid. For a unit rented within the year before the emergency, the baseline is the actual rent paid. For a unit not rented but offered within that year, it is the most recent rent offered. For a unit not rented or offered at all in the prior year, the statute uses 160% of the fair market rent set by the U.S. Department of Housing and Urban Development, plus 5% if the unit is offered fully furnished.',
					'For a unit that becomes vacant during the emergency and is covered by a local rent control ordinance, the baseline is the greater of the previous tenant’s actual rent or the HUD-based amount. The law does not let you add charges for other goods or services, such as gardening or utilities, to the baseline.',
				],
			},
			{
				heading: 'What It Does Not Change',
				paragraphs: [
					'Rent control still sets the limit. The statute says it does not authorize a landlord to charge more than a local rent control ordinance allows, so an RSO building stays under the City’s limit. For newer buildings, see our guide to the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/), which sets its own ceiling.',
					'Lawful evictions are still allowed. The statute says it does not stop an owner from evicting a tenant for any lawful reason. It does bar evicting a residential tenant and then renting the unit to someone else at a price above what the evicted tenant could be charged under the cap, though an eviction that was lawfully begun before the proclamation can continue.',
				],
			},
			{
				heading: 'What It Means for LA Owners',
				paragraphs: [
					'Plan renewals around the calendar. If an emergency has been declared where your building is, do not assume a two-year lease or a long-term renewal puts a larger increase outside the cap after January 1, 2027.',
					'Keep proof. To rely on either defense you need records: the tenant’s signed agreement and its date, invoices and permits that show when repair costs were incurred, and rent rolls, listings, or ads that show the unit was rented or offered for rent at the time. Organize them now, because the burden is on you.',
					'Know your local emergencies. Both state and local declarations trigger the cap, and local officials can extend it. Check your city and county announcements, and ask your attorney or apartment association before you send any increase above 10% during a declared emergency.',
					'Expect buyers to ask. A buyer reviewing a building that raised rents in the weeks after an emergency may ask how those increases comply. Clean records make a sale smoother. See our guides to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/) and to [getting ready to sell](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
				],
			},
			{
				heading: 'What About the El Niño Emergency?',
				paragraphs: [
					'On September 21, 2026, the Governor proclaimed a statewide state of emergency ahead of a forecast strong El Niño, which we describe in our [El Niño checklist for apartment owners](/insights/el-nino-2026-la-apartment-owners-checklist/). As we note there, the California Apartment Association reported that the proclamation expressly suspends the price gouging restrictions “at this time.” SB 1365 takes effect January 1, 2027, so it does not govern what you do today. Ask your attorney how it applies if an emergency is still in effect when it begins.',
					RENT_EMERGENCY_SHORT,
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are thinking about selling, we can help you present your rent roll and records in the way buyers expect. Start with a free [Broker Opinion of Value](/contact/?intent=bov) or the [free property value calculator](/property-value/).',
					'This article is general information, not legal advice. Please confirm how SB 1365 applies to your property with an attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Legislative Information: SB 1365 (Allen), chaptered September 30, 2026, Chapter 1028, Statutes of 2026](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1365)',
				],
			},
		],
	},
	{
		slug: 'ab-628-stove-refrigerator-law-la-apartment-owners',
		author: 'troy-lucero',
		title: 'AB 628: California’s Stove and Refrigerator Law for Rental Units',
		seoTitle: 'AB 628 Stove and Refrigerator Law: LA Owner Guide',
		description:
			'AB 628 requires a working stove and refrigerator in rentals under leases signed, amended, or extended from January 1, 2026. Exemptions, recalls, and sale prep.',
		date: '2026-10-27',
		image: {
			src: '/images/insights/ab-628-stove-refrigerator.webp',
			alt: 'Graphic: AB 628 requires a working stove and refrigerator in rentals for leases entered into, amended, or extended from January 1, 2026, with 30 days to fix a recalled appliance.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'AB 628, signed October 6, 2025, adds a working stove and a working refrigerator to the list of things a California rental unit must have to be considered tenantable.',
					'It applies to leases entered into, amended, or extended on or after January 1, 2026.',
					'A tenant may supply their own refrigerator, but only under rules written into the lease, and a landlord cannot make it a condition of renting. The law has no similar option for stoves.',
					'Some housing is exempt, including single-room occupancy units and units with shared kitchens. For an owner preparing to sell, an appliance check is a simple way to avoid surprises in due diligence.',
				],
			},
			{
				heading: 'What the Law Requires',
				paragraphs: [
					'AB 628 amends Civil Code section 1941.1, the list of characteristics a dwelling needs so that it is not considered untenantable. The list already includes things like weatherproofing, plumbing, heating, and electrical service. For covered leases it now also includes:',
					'A stove that is maintained in good working order and capable of safely generating heat for cooking purposes.',
					'A refrigerator that is maintained in good working order and capable of safely storing food.',
					'The statute treats a stove or refrigerator that is subject to a recall by the manufacturer or a public entity as not capable of safely cooking or storing food.',
				],
			},
			{
				heading: 'Which Leases Are Covered',
				paragraphs: [
					'The new requirements apply only to a lease that is entered into, amended, or extended on or after January 1, 2026. A new lease signed this year is covered. A renewal or an amended lease is covered as well. The statute speaks of leases, and does not say how it treats a month-to-month tenancy that simply continues, so ask your attorney how to handle those units. The safest approach is to plan on every unit meeting the standard.',
				],
			},
			{
				heading: 'The Tenant-Supplied Refrigerator Option',
				paragraphs: [
					'Older buildings often have tenants who bring their own refrigerator. The law allows that, with conditions. The landlord and tenant must agree when the lease is signed, and the lease must include a statement in substantially this form: that under state law the landlord is required to provide a refrigerator in good working order, and that by checking the box the tenant acknowledges they asked to bring their own and are responsible for keeping it in working order.',
					'The lease must also say the tenant can give 30 days’ written notice that they no longer want to keep their own refrigerator, and that at the end of the 30 days the landlord will install one in good working order. A landlord may not condition the tenancy on the tenant providing a refrigerator, and is not responsible for maintaining one the tenant provides.',
					'The statute offers no equivalent arrangement for stoves, so plan on supplying the stove.',
				],
			},
			{
				heading: 'Recalls: The 30-Day Rule',
				paragraphs: [
					'If a stove or refrigerator is subject to a recall by the manufacturer or a public entity, the landlord must repair or replace it within 30 days of receiving notice of the recall. The statute does not say who must give that notice. The 30-day period does not take away any remedy the tenant already has under Civil Code section 1942, which lets a tenant repair dilapidations that make the premises untenantable, or move out, when a landlord neglects them.',
					'It is worth checking your appliances’ make and model numbers against the U.S. Consumer Product Safety Commission’s [recall database](https://www.cpsc.gov/Recalls).',
				],
			},
			{
				heading: 'Who Is Exempt',
				paragraphs: [
					'The stove and refrigerator requirements do not apply to permanent supportive housing, to single-room occupancy units that provide living and sleeping space for the occupant’s exclusive use (including those where occupants share food preparation facilities), to units in a residential hotel, or to dwelling units in a facility with shared or communal kitchen spaces, including assisted living facilities.',
				],
			},
			{
				heading: 'What Happens If a Unit Falls Short',
				paragraphs: [
					'The bill creates no separate fine. The consequence is that a unit that substantially lacks a working stove or refrigerator is deemed untenantable under section 1941.1, and the tenant’s existing remedies for untenantable housing apply. That is why an appliance that is missing, broken, or recalled is a real exposure and not a technicality.',
				],
			},
			{
				heading: 'Why This Matters When You Sell',
				paragraphs: [
					'A buyer’s inspection and unit walk-throughs will turn up missing, old, or tenant-owned appliances. If several units have them, a buyer may ask for a price credit or fold the cost into their offer. Getting ahead of it costs less than negotiating it in escrow.',
					'Before you list: walk the units and list each stove and refrigerator, noting who owns it and its age. Look up recalls. Replace what is broken. For tenant-owned refrigerators, document the lease language the statute requires when each lease is signed or renewed. Keep the records with your lease files so they are ready for buyers. Our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) lists the other documents buyers ask for.',
					'AB 628 is part of a run of recent habitability rules that affect older buildings, along with [SB 721 balcony inspections](/insights/sb-721-balcony-inspection-los-angeles-apartment-owners/) and the [air conditioning rules and electrical panels](/insights/air-conditioning-law-los-angeles-apartment-owners-electrical-panel/). Buyers price the combined cost, so a clear picture of what is done and what is left helps your sale.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you are thinking about selling an older building, request a free [Broker Opinion of Value](/contact/?intent=bov) and we will tell you which items buyers in your neighborhood are likely to raise. Or start with the [free property value calculator](/property-value/).',
					'This article is general information, not legal advice. Please confirm how AB 628 applies to your leases with an attorney.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[California Legislative Information: AB 628 (McKinnor), chaptered October 6, 2025, Chapter 342, Statutes of 2025](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB628)',
					'[U.S. Consumer Product Safety Commission: Recalls](https://www.cpsc.gov/Recalls)',
				],
			},
		],
	},
	{
		slug: 'la-rso-rent-increase-rules-2026-apartment-owners',
		title: 'LA RSO Rent Increase 2026: 3% Through June 30, 2027',
		seoTitle: 'LA RSO Rent Increase 2026-2027: 3% Limit, Rules and Notice',
		description:
			'The LA RSO rent increase is 3% from July 1, 2026 to June 30, 2027. Rules on timing, notice, skipped years, deposits, utilities and nearby city caps.',
		date: '2026-10-27',
		updated: '2026-12-01',
		toc: true,
		author: 'troy-lucero',
		image: {
			src: '/images/insights/la-rso-rent-increase-2026.webp',
			alt: "Graphic: the City of Los Angeles publishes a 3% rent increase for rent-stabilized units through June 2027, the utility add-on ended February 2, 2026, and the AB 1482 cap for newer buildings is 8.7%.",
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'The allowable annual rent increase for units covered by the City of Los Angeles Rent Stabilization Ordinance (RSO) is 3% from July 1, 2026 through June 30, 2027. It was also 3% from July 1, 2025 through June 30, 2026. The Los Angeles Housing Department (LAHD) notes that this applies unless the City Council changes it.',
					'The increase can be applied once every 12 months. LAHD’s bulletin says it is not cumulative or retroactive, so a year you skip cannot be added later.',
					'For an increase under 10%, give at least 30 days’ written notice. Since February 2, 2026, no extra percentage may be added for utilities.',
					'To see what 3% adds to your building’s income, value and refinance proceeds, use our free [rent increase calculator](/rent-increase-calculator/).',
				],
			},
			{
				heading: 'LA RSO Rent Increase by Year',
				paragraphs: [
					'These are the allowable annual increases in LAHD’s bulletin for recent periods, including the pandemic-era freeze. Use the percentage that applies on the date your increase takes effect, and confirm it with LAHD before you serve a notice.',
				],
			},
			{
				heading: 'How Much Can You Raise the Rent in 2026?',
				paragraphs: [
					'Two City fees can be passed through separately, on top of the rent: $1.61 a month for the RSO registration fee and $2.83 a month for the Systematic Code Enforcement Program (SCEP) fee. LAHD says they can be collected only after the units are registered and the tenant has had written notice.',
					'Apply the 3% to the rent itself. Do not include surcharges such as the City fee pass-throughs when you calculate it. Here is what 3% comes to at common rent levels.',
				],
			},
			{
				heading: 'Rules to Check Before You Send a Notice',
				paragraphs: [
					'A correct percentage is not enough on its own. State law also requires 90 days’ written notice for an increase of more than 10% within 12 months, which can matter for buildings outside the RSO. Check each of these before you serve an RSO increase.',
				],
			},
			{
				heading: 'Can You Make Up Rent Increases You Skipped?',
				paragraphs: [
					'No. LAHD’s allowable rent increase bulletin states that the annual increase is not cumulative or retroactive. If you did not raise a rent last year, you cannot add last year’s percentage to this year’s.',
					'The cost builds over time. On a $2,000 rent, one skipped 3% increase is $60 a month, or $720 a year, and every later increase is figured on the lower rent.',
				],
			},
			{
				heading: 'Security Deposits, Utilities and Added Tenants',
				paragraphs: [
					'Security deposits. The bulletin allows the security deposit to be increased by the same percentage, at the same time as the annual increase. State limits on the size of security deposits still apply.',
					'Utilities. Since February 2, 2026, the annual increase cannot include any extra percentage for utilities, even where the owner pays for gas or electricity.',
					'Added dependents and tenants. Since February 2, 2026, no increase is allowed for adding a dependent. LAHD still allows a 10% increase for each additional tenant who is not a dependent, and the deposit may rise by 10% too. Tenants must be notified of that increase within 60 days of the landlord learning of the new tenant, and the rent must be reduced when that person moves out.',
				],
			},
			{
				heading: 'What Rent Can You Charge When a Unit Becomes Vacant?',
				paragraphs: [
					...RENT_EMERGENCY_NOTE,
					'Usually market rent. LAHD says the rent may be raised to any amount for the next tenant if the previous tenant left voluntarily, was evicted for not paying the legal rent, was evicted for violating the rental agreement and not fixing it, or signed the City’s disclosure notice and then a cash-for-keys agreement under the Tenant Buyout Notification Program.',
					'There are exceptions. After a vacancy for other reasons, including an eviction so the landlord or a family member could move in, the rent for the new tenant must stay the same. Units withdrawn under the Ellis Act can also carry rent limits if rented again within five years. Our guide to [selling a rent-controlled apartment building](/insights/selling-la-apartment-building-with-tenants-rent-control/) explains why buyers care about this.',
				],
			},
			{
				heading: 'Increases That Need City Approval',
				paragraphs: [
					'Beyond the annual increase, an owner may apply to the City’s Rent Stabilization Division to recover certain costs. Each requires its own application and approval before the extra amount is charged. The bulletin lists capital improvements, rehabilitation work, primary renovation work (which needs an approved Tenant Habitability Plan before work starts), mandated seismic retrofit work, and a just and reasonable increase when the automatic adjustment does not provide a just and reasonable return.',
				],
			},
			{
				heading: 'Which Buildings Are Covered by the RSO?',
				paragraphs: [
					'LAHD says the RSO generally covers rental properties first built on or before October 1, 1978, along with certain replacement units. That includes apartments, condominiums, townhomes, duplexes, accessory dwelling units, and two or more single-family homes on the same parcel.',
					'To check an address, open the City’s [ZIMAS map](https://zimas.lacity.org/), enter the address and look under the Housing tab.',
				],
			},
			{
				heading: 'Rent Increase Limits Around Los Angeles',
				paragraphs: [
					'The 3% figure applies only to RSO units in the City of Los Angeles. A Los Angeles mailing address does not always mean a property is inside the city. Our guide to [LA County vs. City of LA rent limits](/insights/la-city-vs-la-county-rent-increase-limits/) shows how to check which rules apply.',
					'Our [rent increase calculator](/rent-increase-calculator/) covers Los Angeles, the statewide cap, Santa Monica, Pasadena and West Hollywood. The [AB 1482 guide](/insights/ab-1482-rent-cap-2026/) explains how the statewide figure is calculated.',
					'Here are the limits we have checked. Each place has its own coverage and notice rules, so confirm before you serve a notice.',
				],
			},
			{
				heading: 'What the 2025 Ordinance Changed',
				paragraphs: [
					'The City Council passed a new RSO formula in December 2025. According to the Apartment Association of Greater Los Angeles, it passed on December 12 and Mayor Bass signed it on December 23.',
					'A new formula. LAHD says the formula is now based on 90% of the average Consumer Price Index (CPI) instead of 100%. Starting February 2, 2026 it can range from 1% to 4%. The old range was 3% to 8%. LAHD also states that the increase remains at 3% from July 1, 2025 to June 30, 2027.',
					'No utility or dependent add-ons. The extra percentage for utilities and the 10% increase for an added dependent ended on February 2, 2026.',
				],
			},
			{
				heading: 'What a Rent Increase Is Worth When You Sell',
				paragraphs: [
					'Buyers underwrite the rents in place and the legal limit on how fast they can grow. As an illustration, take a 10-unit building with $2,000 rents. A 3% increase adds $7,200 a year in rent. If it comes with no added expense, at a 6% cap rate that income is worth about $120,000 to a buyer. This is an example, not a quote for your building.',
					'Because skipped increases cannot be recovered later, it is worth deciding on each year’s increase deliberately, weighing the income against the risk of losing a good tenant. If you plan to sell, notices need to be served properly and timed around the listing. A free [Broker Opinion of Value](/contact/?intent=bov) shows what your rents mean to a buyer today. See also our [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/).',
					'The rent rules stay with the building, so a buyer steps into your position. Have your registration and fee records, rent increase notices and rent roll ready. Our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/) covers what buyers ask for.',
					'This article is general information, not legal advice. Rent rules change, so please confirm the current figures with the Los Angeles Housing Department or an attorney before you serve any notice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
					'[LAHD: Renter Protections](https://housing.lacity.gov/renter-protections-2)',
					'[LAHD: RSO Rent Increase Calculator](https://housing.lacity.gov/rso-rent-increase-calculator)',
					'[LAHD: Owning a Rent Stabilized Property](https://housing.lacity.gov/rental-property-owners/owning-a-rent-stabilized-property)',
					'[Los Angeles County: Rent Stabilization Program](https://dcba.lacounty.gov/rentstabilizationprogram/)',
					'[City of Santa Monica: Maximum Lawful Rent](https://www.santamonica.gov/maximum-lawful-rent)',
					'[City of Pasadena: Rent Stabilization](https://www.cityofpasadena.net/rent-stabilization/)',
					'[Apartment Association of Greater Los Angeles: L.A. RSO Formula Change](https://members.aagla.org/news/la-rso-formula-change-we-address-the-1-adders-for-utilities)',
					'[California Civil Code section 1954.53 (initial rent after a vacancy)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.53)',
					'[California Government Code section 7060.2 (rents after an Ellis Act withdrawal)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=7060.2)',
				],
			},
		],
	},
	{
		slug: 'la-apartment-building-due-diligence-checklist-for-buyers',
		author: 'troy-lucero',
		title: 'LA Apartment Building Due Diligence Checklist for Buyers',
		seoTitle: 'LA Apartment Due Diligence Checklist for Buyers',
		description:
			'A due diligence checklist for buying an LA apartment building: rent roll and estoppels, rent control, SB 721, permits, property tax, and red flags.',
		date: '2026-10-27',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/buyer-due-diligence-checklist.webp',
			alt: 'Graphic: a due diligence checklist for LA apartment buyers: verify income three ways, confirm rent control and permits, and inspect the building’s systems.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Due diligence is the period after your offer is accepted when you check everything the seller told you. In Los Angeles, the biggest surprises tend to come from the rent roll, the rent control status, deferred maintenance, and missing permits.',
					'Verify income three ways: the rent roll, the leases and tenant estoppels, and the seller’s bank deposits.',
					'Order the building’s legal and compliance records early, because some of them take time to arrive.',
					'Anything you find is leverage. A good due diligence process ends in a lower price, a credit, or a decision to walk away before your deposit is at risk.',
				],
			},
			{
				heading: 'How the Due Diligence Period Works',
				paragraphs: [
					'Once the buyer and seller sign a purchase agreement and open escrow, the buyer has a set period to inspect the building and review its records before the deposit becomes non-refundable. The length of that period, the size of the deposit, and the buyer’s right to cancel are all negotiated, which is one reason the highest offer is not always the best one, as we explain in our guide to [selling an apartment building step by step](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
					'Start the work the day escrow opens. Requests for records, inspections, and loan appraisals each take days, and you will not have time to do them one after another.',
				],
			},
			{
				heading: '1. Income: Check the Rent Roll Three Ways',
				paragraphs: [
					'The rent roll is the seller’s list of units, tenants, and rents. Treat it as a claim, not a fact. Compare it against the leases, against the tenant estoppels, which are short statements in which each tenant confirms their rent, deposit, and lease dates, and against the seller’s bank deposits for the last several months.',
					'Look for rents that differ between documents, units listed as occupied that have no lease, tenants on month-to-month terms, free rent or concessions, and income from laundry or parking that is not in the rent roll. Ask for the last two to three years of income and expenses, and a trailing twelve-month statement.',
					'On expenses, do not rely on the seller’s summary. Ask for the actual utility bills, insurance, property tax, repairs, and management costs, and add up what the building really costs to run. A water bill that crept up for a year can cost a buyer real value, as we show in our guide to [utility bill diligence](/insights/utility-bill-diligence-la-apartment-owners/): at a 7% cap rate, $8,000 of extra yearly expense lowers a building’s value by about $114,000.',
				],
			},
			{
				heading: '2. Rent Control and Tenant Law',
				paragraphs: [
					'Confirm which rules apply. In the City of Los Angeles, buildings with a certificate of occupancy issued on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance (RSO), and newer buildings typically fall under the statewide AB 1482 cap. You can look up an address on the City’s ZIMAS site, and the Housing Department answers questions at (866) 557-7368. Other cities, including Santa Monica, West Hollywood, and Beverly Hills, have their own rent control.',
					'Ask for proof that the RSO registration and fees are current, a record of rent increases and the notices behind them, and a history of any no-fault evictions and relocation payments. Check the increases against what the law allowed at the time; our guides to the [City’s 2026 RSO changes](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [AB 1482 cap](/insights/ab-1482-rent-cap-2026/) show the current limits. If the seller raised rents after a declared emergency, ask how they complied, since the rules are changing under [SB 1365](/insights/sb-1365-emergency-rent-cap-la-apartment-owners/).',
					'Also ask about any open or threatened tenant disputes, pending evictions, and the results of City code enforcement inspections, which are part of the Systematic Code Enforcement Program.',
				],
			},
			{
				heading: '3. The Physical Building',
				paragraphs: [
					'Hire a licensed inspector, and add specialists where the building calls for them. In older Los Angeles buildings, the items that most often drive cost are:',
					'Roof and drainage. Flat roofs, aging flashing, and clogged drains show up fast in a wet winter, as we describe in our [El Niño checklist](/insights/el-nino-2026-la-apartment-owners-checklist/).',
					'Plumbing. Older buildings may still have galvanized or cast-iron pipes. Ask for repair history and have a plumber scope the lines.',
					'Electrical. Ask what panels the building has and whether any are brands inspectors flag. Our guide to [air conditioning rules and electrical panels](/insights/air-conditioning-law-los-angeles-apartment-owners-electrical-panel/) explains why it matters when tenants or landlords add cooling.',
					'Seismic. Los Angeles requires retrofits of pre-1978 wood-frame soft-story buildings under a 2015 ordinance, so ask whether the building is covered and for proof that the work was done and permitted.',
					'Balconies and stairs. If the building has three or more units with elevated wood-supported balconies, decks, or stairways, ask for the SB 721 inspection report and proof of any repairs. See our [SB 721 guide](/insights/sb-721-balcony-inspection-los-angeles-apartment-owners/).',
					'Appliances. For leases entered into, amended, or extended on or after January 1, 2026, each unit needs a working stove and refrigerator under [AB 628](/insights/ab-628-stove-refrigerator-law-la-apartment-owners/). Count the units that do not have them.',
					'Lead paint. Federal law requires sellers of housing built before 1978 to disclose known lead-based paint hazards.',
				],
			},
			{
				heading: '4. Permits and the Unit Count',
				paragraphs: [
					'Compare the number of units the City has on record with the number being rented. A unit that was added without permits can bring orders to correct or remove it, and it is a classic way for a building’s income to be overstated. Pull the permit history on ZIMAS and with the Los Angeles Department of Building and Safety, look for open permits and unpermitted work, and ask the seller to explain any difference.',
				],
			},
			{
				heading: '5. Taxes, Insurance, and Transfer Costs',
				paragraphs: [
					'Property tax. A purchase triggers a reassessment. Proposition 13 sets the base rate at 1% of the purchase price, and voter-approved assessments and direct charges are added to it, so the seller’s current tax bill tells you very little about yours. Model your own.',
					'Insurance. Get quotes before you remove contingencies. Ask for the seller’s claims history, since a building’s loss record affects the price and availability of coverage.',
					'Transfer taxes. Check who pays under the contract. In the City of Los Angeles, the Measure ULA tax is figured on the gross price, including any loan the buyer assumes, so an assumed loan does not reduce it. See our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) and [calculator](/measure-ula-calculator/). It matters to you twice: it can affect the seller’s pricing now, and it will affect your own exit later.',
				],
			},
			{
				heading: '6. Title, Environmental, and Financing',
				paragraphs: [
					'Read the preliminary title report for liens, easements, and anything recorded against the property. If your lender or the building’s history calls for it, order an environmental report. Coordinate your loan appraisal early, because a lender’s appraisal that comes in below the price can force you to renegotiate or bring more cash. Our guide to [financing an apartment building](/insights/financing-an-apartment-building-in-los-angeles/) explains how lenders look at the building.',
				],
			},
			{
				heading: 'Red Flags',
				paragraphs: [
					'Rents on the rent roll that tenants or leases contradict.',
					'Expenses that look too low, or a seller who will not provide actual bills.',
					'No record of RSO registration, or increases that exceed what the law allowed.',
					'Units that are rented but not on the City’s records.',
					'Deferred maintenance that the seller describes as minor and the inspector does not.',
					'A seller who resists estoppels or access to units.',
				],
			},
			{
				heading: 'Build the Right Team',
				paragraphs: [
					'Most buyers need a real estate attorney, a licensed inspector, a CPA, a lender, and a broker who knows the neighborhood. We represent buyers as well as sellers, and our [closed sales](/closed-sales/) page shows which side we were on in each deal. If you are weighing a building, you can [contact us](/contact/) and we will walk through the numbers.',
					'This article is general information, not legal, tax, or investment advice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Ordinance overview](https://housing.lacity.gov/residents/rso-overview)',
					'[California Civil Code section 1947.12 (AB 1482 rent cap)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[California Legislative Information: SB 1365](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1365)',
					'[Los Angeles Department of Building and Safety: Soft-Story Retrofit Program](https://dbs.lacity.gov/services/specialized-services/mandatory-retrofit-programs/soft-story-retrofit-program)',
					'[California Health and Safety Code section 17973 (SB 721 balcony inspections)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17973)',
					'[California Civil Code section 1941.1 (including the stove and refrigerator requirement)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1)',
					'[U.S. EPA: Real estate disclosures about potential lead hazards](https://www.epa.gov/lead/real-estate-disclosures-about-potential-lead-hazards)',
					'[California Constitution, article XIII A, section 1 (the 1% property tax limit)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CONS&sectionNum=SECTION%201.&article=XIII%20A)',
					'[California State Board of Equalization: Change in ownership FAQ](https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
	{
		slug: 'financing-an-apartment-building-in-los-angeles',
		author: 'troy-lucero',
		title: 'How to Finance an Apartment Building in Los Angeles',
		seoTitle: 'Financing an LA Apartment Building: Loan Options Explained',
		description:
			'How buyers finance LA apartment buildings: agency, bank, and bridge loans, what lenders test, and why a higher interest rate can cut your cash return.',
		date: '2026-10-27',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/financing-apartment-building.webp',
			alt: 'Graphic: on an illustrative building with a 6.0% cap rate, an all-cash buyer earns 6.0%, a buyer with a 65% loan at 6.5% earns about 3.1%, and at 5.0% earns about 5.2%.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Buildings with up to four units can generally be financed with residential mortgages. Buildings with five or more units need commercial loans, which look hard at the building’s income.',
					'Lenders size a loan on the lowest of a few tests: how much of the value they will lend, and how well the building’s net operating income covers the payment.',
					'When your loan’s interest rate is higher than the building’s cap rate, borrowing can lower your cash-on-cash return instead of raising it.',
					'Programs, loan limits, and rates change often. Treat any number in an older guide as out of date and ask a lender for a current quote. We are brokers, not lenders.',
				],
			},
			{
				heading: 'Residential Loans or Commercial Loans',
				paragraphs: [
					'The size of the building decides the kind of loan. Buildings with up to four units can generally be financed with residential mortgages, which lean heavily on the buyer’s income and credit. Buildings with five or more units need commercial loans, which look at the building’s net operating income and cap rate, as we explain in our guide to [selling a fourplex or small apartment building](/insights/selling-a-fourplex-or-small-apartment-building-in-los-angeles/).',
					'That difference changes who your lender is and how long the process takes, so decide which kind of building you are shopping for before you make offers.',
				],
			},
			{
				heading: 'Where Apartment Loans Come From',
				paragraphs: [
					'Agency lenders. Fannie Mae and Freddie Mac both run programs for smaller apartment buildings, delivered through approved lenders. These programs have been revised recently, so terms in older guides may no longer apply, and the details of loan size, leverage, and coverage should come from a current quote.',
					'Banks and credit unions. Local and regional lenders often hold loans on their own books. They can be flexible and fast, but they may offer shorter fixed periods and may ask for a personal guarantee.',
					'Life insurance companies and other institutions. These lenders usually focus on larger, stable buildings and lend at lower leverage.',
					'Bridge lenders. Short-term loans fit a building that is not stable yet, such as one that needs renovation or lease-up, with the plan of refinancing into a longer loan later. They tend to cost more.',
					'Seller financing and assumable loans. Occasionally a seller carries part of the price, or the buyer takes over the seller’s existing loan. If a buyer assumes a loan, remember that in the City of Los Angeles the Measure ULA tax is calculated on the gross value, including the loan, so assuming debt does not reduce it.',
				],
			},
			{
				heading: 'What Lenders Test',
				paragraphs: [
					'Debt service coverage. The debt service coverage ratio (DSCR) is the building’s net operating income divided by the year’s loan payments. A ratio of 1.0 means the building just covers the payment. Lenders set a minimum, often somewhere around 1.2 to 1.35 times, and it varies by lender and loan.',
					'Loan-to-value. The loan is also capped at a percentage of the property’s value, so a lender’s appraisal matters. If the appraisal comes in below your price, you may have to bring more cash. See [Broker Opinion of Value vs. appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/).',
					'Debt yield. Some lenders also look at net operating income divided by the loan amount.',
					'The borrower. Lenders look at experience, liquidity, and net worth, and they will ask whether the loan is recourse, meaning you are personally liable, or non-recourse.',
					'Terms. Compare the interest rate, whether it is fixed or floating, any interest-only period, the length of the term against the amortization, and the prepayment penalty if you sell or refinance early.',
				],
			},
			{
				heading: 'How Lenders Treat Rent Control',
				paragraphs: [
					'Lenders underwrite the rents actually in place, and they apply their own assumptions for vacancy, expenses, and reserves. They give no credit for the rents a building could reach if units turned over. For a rent-controlled building that sits below market, that is conservative but realistic, because the owner cannot raise rents to market while tenants remain. Our guide to [how apartment buildings are valued](/insights/how-to-value-an-apartment-building-in-los-angeles/) shows how buyers and lenders see the same income.',
				],
			},
			{
				heading: 'Why a Higher Rate Can Cut Your Return',
				paragraphs: [
					'Take a 10-unit building bought for $2,400,000, with net operating income of $144,000. That is a 6.0% cap rate. These are illustrative assumptions, not a quote or a forecast.',
					'Buy it all cash and your return on the investment is the cap rate, 6.0%.',
					'Now borrow 65%, or $1,560,000, on a 30-year loan at 6.5%. The payments come to about $118,300 a year, which leaves $25,700 of cash flow on $840,000 of equity, a cash-on-cash return of about 3.1%, and a debt service coverage ratio of 1.22.',
					'The loan lowered the return, because it costs more than the building earns on the borrowed money. At a 5.0% rate, the same loan costs about $100,500 a year, and the cash-on-cash return rises to about 5.2%, with coverage of 1.43. Borrowing helps only when the rate is below the cap rate, or when you can raise the income. We go through the math in our guide to [cap rate, cash-on-cash return, and GRM](/insights/how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm/).',
				],
			},
			{
				heading: 'Financing and Your 1031 Exchange',
				paragraphs: [
					'If you are buying with the proceeds of a sale, your loan has to close inside the exchange timeline: 45 days to identify a replacement property and 180 days to close. Talk to a lender before you identify a property, not after, and read our [1031 exchange guide](/1031-exchanges/).',
				],
			},
			{
				heading: 'A Practical Order of Operations',
				paragraphs: [
					'Talk to two or three lenders before you start making offers, so you know the loan you can realistically get. Ask each for a quote on the kind of building you want, and compare rate, leverage, coverage, prepayment, and recourse. Once your offer is accepted, order the appraisal early, and line up the loan’s timeline with your due diligence period. Our [due diligence checklist](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) covers what to review while the loan is being underwritten.',
					'This article is general information, not financial advice or a loan offer. Please confirm current programs, terms, and rates with a lender.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[Fannie Mae: Small Mortgage Loan Program term sheet (properties with 5 or more units)](https://multifamily.fanniemae.com/financing-options/small-loans/small-mortgage-loan-program-term-sheet)',
					'[Freddie Mac: Conventional Small loan product announcement, April 15, 2026](https://freddiemac.gcs-web.com/news-releases/news-release-details/freddie-mac-multifamily-announces-launch-integrated-conventional)',
					'[Consumer Financial Protection Bureau: Regulation Z definitions (a “dwelling” has one to four units)](https://www.consumerfinance.gov/rules-policy/regulations/1026/2/)',
					'[IRS: Instructions for Form 8824 (like-kind exchange deadlines)](https://www.irs.gov/instructions/i8824)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
	{
		slug: 'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm',
		author: 'troy-lucero',
		title: 'How to Analyze an LA Apartment Building: Cap Rate, Cash-on-Cash, and GRM',
		seoTitle: 'Analyze an LA Apartment Building: Cap Rate and Cash-on-Cash',
		description:
			'Learn cap rate, GRM, DSCR, and cash-on-cash return with one worked LA example, and see how rent control and interest rates change the numbers for buyers.',
		date: '2026-10-27',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/analyze-apartment-building-cap-rate.webp',
			alt: 'Graphic: an illustrative 10-unit building with $144,000 of net operating income, a 6.0% cap rate at a $2.4 million price, and a debt service coverage ratio of 1.22.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Net operating income (NOI) is the building’s income after operating expenses and before loan payments. Almost every other measure starts from it.',
					'The cap rate is NOI divided by price. It tells you the return if you bought the building with all cash.',
					'Cash-on-cash return and debt service coverage show how a loan changes the picture, for better or worse.',
					'In Los Angeles, rent control limits how fast income can grow, so a building’s price should be judged on the rents in place, not on what the rents could be.',
				],
			},
			{
				heading: 'Step 1: Net Operating Income',
				paragraphs: [
					'Start with the rent the building actually collects over a year. Subtract operating expenses: property tax, insurance, utilities, repairs and maintenance, management, and a vacancy allowance. Do not subtract loan payments or income taxes. What is left is the NOI.',
					'Expenses are the number buyers most often get wrong. As a rough guide, the expense ratios our own free [property value calculator](/property-value/) uses are 37% to 47% of rent for buildings built before 1935, 37% to 42% for other rent-controlled buildings, and 32% to 36% for buildings built in 1978 or later. Your building’s actual bills matter far more than any rule of thumb.',
				],
			},
			{
				heading: 'Step 2: Cap Rate',
				paragraphs: [
					'The capitalization rate is NOI divided by the price. If you know the NOI and the cap rate buyers are paying, flip it around: value is NOI divided by the cap rate. A lower cap rate means buyers are paying more for each dollar of income. Cap rates differ a lot between neighborhoods and between older and newer buildings, which is why we publish the 2026 ranges in our guide to [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/).',
				],
			},
			{
				heading: 'Step 3: GRM and Price Per Unit',
				paragraphs: [
					'The gross rent multiplier (GRM) is the price divided by the year’s gross rent. It is quick, and it ignores expenses, so it can mislead when two buildings have different costs. Price per unit and price per square foot are also quick checks, not valuations. Use them to see whether a price is in the range of recent sales, and use NOI to decide whether it is worth paying.',
				],
			},
			{
				heading: 'A Worked Example',
				paragraphs: [
					'These numbers are illustrative assumptions, not a quote or a forecast. A 10-unit building collects $240,000 of rent a year. Operating expenses, including a vacancy allowance, are 40% of that, or $96,000, so the NOI is $144,000.',
					'At a 6.0% cap rate, the value is $144,000 divided by 0.06, or $2,400,000. That is $240,000 per unit and a GRM of 10.0 ($2,400,000 divided by $240,000 of rent).',
					'Now add a loan: 65% of the price, or $1,560,000, on a 30-year schedule at 6.5%. The year’s payments are about $118,300, so the DSCR is $144,000 divided by $118,300, or 1.22. The cash flow after the loan is about $25,700. The buyer put in $840,000 of equity, so the cash-on-cash return is about 3.1%, before closing costs.',
					'The building earned 6.0% on the price, and the loan lowered the buyer’s return, because borrowing at 6.5% costs more than the building yields. That is why the rate matters as much as the price. At 5.0%, the payments would be about $100,500, the DSCR 1.43, and the cash-on-cash return about 5.2%.',
				],
			},
			{
				heading: 'What Rent Control Does to the Numbers',
				paragraphs: [
					'In a rent-stabilized building, the City’s published annual increase is 3%, and in newer buildings the statewide AB 1482 cap is 8.7% for increases effective on or after August 1, 2026. On our example, a 3% increase adds $7,200 a year, and at a 6.0% cap rate that income is worth about $120,000. See our guides to the [City’s RSO changes](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and the [AB 1482 cap](/insights/ab-1482-rent-cap-2026/).',
					'Under-market rents on a rent-controlled building look like upside, but the owner cannot capture it until units turn over. Price the building on the rents in place, and treat any upside as a bonus.',
				],
			},
			{
				heading: 'Reality Checks Before You Offer',
				paragraphs: [
					'Use the actual rent roll and bills, not a pro forma. Rebuild the NOI yourself and see whether it matches the seller’s.',
					'Compare the cap rate with recent sales in the same neighborhood and age group, not a citywide average.',
					'Run your loan at today’s quote, and check the DSCR and the cash-on-cash return. See our guide to [financing an apartment building](/insights/financing-an-apartment-building-in-los-angeles/).',
					'Look ahead to your exit. If a future sale could land above $5.4 million inside the City of Los Angeles, the Measure ULA tax applies to the whole price; see our [Measure ULA calculator](/measure-ula-calculator/).',
					'Do the due diligence. Our [checklist](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) covers what can change the numbers.',
				],
			},
			{
				heading: 'Talk With Us',
				paragraphs: [
					'If you want a second set of eyes on a building you are considering, [contact us](/contact/). We represent buyers as well as sellers and can run the numbers with you. This article is general information, not investment advice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
					'[California Attorney General: Limits on rent increases (current caps by region)](https://oag.ca.gov/rentcaps)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
	{
		slug: 'mistakes-buying-an-apartment-building-in-los-angeles',
		author: 'troy-lucero',
		title: 'Nine Mistakes Buyers Make When Buying an LA Apartment Building',
		seoTitle: '9 Mistakes When Buying an LA Apartment Building',
		description:
			'The mistakes buyers make on LA apartment buildings: trusting pro forma rents, skipping estoppels, ignoring rent control and reassessment, and over-borrowing.',
		date: '2026-10-27',
		updated: '2026-12-01',
		image: {
			src: '/images/insights/buyer-mistakes.webp',
			alt: 'Graphic: common LA buyer mistakes: underwriting rents a rent-controlled building cannot charge, forgetting the property tax reassessment, and skipping estoppels to verify the rent roll.',
			width: 1200,
			height: 900,
		},
		sections: [
			{
				heading: 'Key Takeaways',
				paragraphs: [
					'Most buying mistakes come from believing a number you have not checked.',
					'The expensive ones in Los Angeles involve rent control, deferred maintenance and compliance, property tax reassessment, and borrowing at a rate higher than the building’s cap rate.',
					'Each one is avoidable with a few weeks of disciplined due diligence.',
				],
			},
			{
				heading: '1. Underwriting Rents the Building Cannot Charge',
				paragraphs: [
					'A pro forma that assumes below-market rents will move to market is a fantasy in a rent-controlled building. Under the Rent Stabilization Ordinance the owner generally cannot raise a sitting tenant’s rent beyond the allowable increase, which the City currently publishes at 3%, and units reach market rent only when tenants leave. Underwrite the rents in place, and treat the rest as upside. See our guide to the [City’s 2026 RSO changes](/insights/la-rso-rent-increase-rules-2026-apartment-owners/).',
				],
			},
			{
				heading: '2. Trusting the Rent Roll',
				paragraphs: [
					'A rent roll is the seller’s claim. Compare it with the leases, the tenant estoppels, and the seller’s bank deposits. A building whose income does not hold up in due diligence is a common reason a deal reprices or falls apart.',
				],
			},
			{
				heading: '3. Underestimating Deferred Maintenance and Compliance',
				paragraphs: [
					'Older buildings carry costs that do not show on the income statement: roofs, plumbing, electrical panels, and seismic retrofits, plus newer rules such as [SB 721 balcony inspections](/insights/sb-721-balcony-inspection-los-angeles-apartment-owners/), the [stove and refrigerator requirement](/insights/ab-628-stove-refrigerator-law-la-apartment-owners/), and the [air conditioning rules](/insights/air-conditioning-law-los-angeles-apartment-owners-electrical-panel/). Get quotes before you remove contingencies and price the work into your offer.',
				],
			},
			{
				heading: '4. Forgetting the Property Tax Reassessment',
				paragraphs: [
					'The seller’s tax bill is based on an older assessment. When you buy, the building is reassessed at the purchase price, with Proposition 13’s base rate of 1% plus voter-approved assessments and direct charges. Model your own bill, not theirs.',
				],
			},
			{
				heading: '5. Taking the Seller’s Expenses at Face Value',
				paragraphs: [
					'A seller’s summary can leave out or understate costs, and a slow leak can run for months. Pull the actual utility, insurance, and repair records. Each dollar of overstated income or understated expense is worth many dollars of price at a 6% cap rate. See [utility bill diligence](/insights/utility-bill-diligence-la-apartment-owners/).',
				],
			},
			{
				heading: '6. Borrowing at a Rate Above the Cap Rate',
				paragraphs: [
					'When the loan’s interest rate is higher than the cap rate, leverage lowers your cash return. In our worked example, a 6.0% cap rate building financed at 6.5% returned about 3.1% on the buyer’s cash. Run the numbers at today’s quote, and leave a cushion in the debt service coverage. See [financing an apartment building](/insights/financing-an-apartment-building-in-los-angeles/) and [cap rate, cash-on-cash, and GRM](/insights/how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm/).',
				],
			},
			{
				heading: '7. Using the Wrong Comparable Sales',
				paragraphs: [
					'A cap rate in Santa Monica is not a cap rate in Koreatown, and a newer building does not price like a 1950s rent-controlled one. Compare with recent sales in the same neighborhood and age group. We publish 2026 ranges in our [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/) guide and on each [neighborhood page](/submarkets/).',
				],
			},
			{
				heading: '8. Not Planning the Exit',
				paragraphs: [
					'The day you buy is the day to think about selling. If your building could be priced above $5.4 million inside the City of Los Angeles, the Measure ULA tax applies to the whole price at sale, and the thresholds adjust every year. See [hold or sell under Measure ULA](/insights/measure-ula-hold-or-sell-la-apartment-building/) and the [calculator](/measure-ula-calculator/).',
				],
			},
			{
				heading: '9. Going In Without a Team',
				paragraphs: [
					'A real estate attorney, a licensed inspector, a CPA, a lender, and a broker who knows the neighborhood each catch different problems. Skipping one to save money is how a manageable issue becomes an expensive one. Our [due diligence checklist](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) shows what each one should review.',
					'We represent buyers as well as sellers. If you are looking at a building, [contact us](/contact/). This article is general information, not legal, tax, or investment advice.',
				],
			},
			{
				heading: 'Sources',
				paragraphs: [
					'[LAHD: Rent Stabilization Bulletin, Allowable Rent Increase](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf)',
					'[California Health and Safety Code section 17973 (SB 721 balcony inspections)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17973)',
					'[California Civil Code section 1941.1 (including the stove and refrigerator requirement)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1)',
					'[California Constitution, article XIII A, section 1 (the 1% property tax limit)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CONS&sectionNum=SECTION%201.&article=XIII%20A)',
					'[California State Board of Equalization: Change in ownership FAQ](https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm)',
					'[Los Angeles Office of Finance: Real Property Transfer Tax and Measure ULA FAQ](https://finance.lacity.gov/faq/measure-ula)',
				],
			},
		],
	},
];

// Scheduled publishing: a post dated in the future is held back until that date (Pacific time). The
// site is static, so it only appears once a build runs on or after its date; a daily GitHub Action
// (.github/workflows/publish-scheduled.yml) triggers that build on any morning with something due.
const todayPacific = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());

// Newest first. The sort is stable, so posts sharing a date keep their order in allPosts.
export const posts: Post[] = allPosts
	.filter((post) => post.date <= todayPacific)
	.sort((a, b) => b.date.localeCompare(a.date));
export const scheduledPosts: Post[] = allPosts.filter((post) => post.date > todayPacific);

// "Related reading" shown at the end of each article: three hand-picked posts per slug, chosen by
// topic so each article links onward to the ones a reader would want next. Slugs that are not live
// yet (scheduled) are skipped at render time, so a post can be listed here before it publishes.
export const relatedPostSlugs: Record<string, string[]> = {
	...newsRelated,
	...vacancyRelated,
	...ulaRelated,
	...submarketReportRelated,
	...ownerGuideRelated,
	'hollywood-apartment-market-report': ['koreatown-apartment-market-report', 'la-apartment-market-update-2026-vs-2025-ytd', 'la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026'],
	'koreatown-apartment-market-report': ['la-apartment-market-update-2026-vs-2025-ytd', 'la-rso-rent-increase-rules-2026-apartment-owners', 'ab-1482-rent-cap-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	'la-apartment-market-update-2026-vs-2025-ytd': ['la-apartment-market-report-october-2026', 'la-apartment-market-update-q3-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	'how-to-choose-a-multifamily-broker-in-los-angeles': ['how-to-sell-an-apartment-building-in-los-angeles-step-by-step', 'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles', 'should-i-sell-my-la-apartment-building'],
	'how-to-value-an-apartment-building-in-los-angeles': ['should-i-sell-my-la-apartment-building', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026', 'broker-opinion-of-value-vs-appraisal-apartment-building', 'la-apartment-market-update-q3-2026'],
	'should-i-sell-my-la-apartment-building': ['how-to-sell-an-apartment-building-in-los-angeles-step-by-step', 'capital-gains-depreciation-recapture-selling-la-apartment-building', 'how-to-choose-a-multifamily-broker-in-los-angeles', 'la-apartment-market-update-q3-2026'],
	'selling-la-apartment-building-with-tenants-rent-control': ['ab-1482-rent-cap-2026', 'how-to-choose-a-multifamily-broker-in-los-angeles', 'selling-a-fourplex-or-small-apartment-building-in-los-angeles'],
	'capital-gains-depreciation-recapture-selling-la-apartment-building': ['1031-exchange-into-triple-net-properties', 'measure-ula-2026-thresholds-selling-la-apartment-building', 'selling-la-apartment-building-before-year-end'],
	'measure-ula-2026-thresholds-selling-la-apartment-building': ['measure-ula-hold-or-sell-la-apartment-building', 'measure-ula-price-line-la-apartment-sales-what-to-change', 'capital-gains-depreciation-recapture-selling-la-apartment-building', 'selling-la-apartment-building-before-year-end'],
	'measure-ula-price-line-la-apartment-sales-what-to-change': ['measure-ula-2026-thresholds-selling-la-apartment-building', 'measure-ula-hold-or-sell-la-apartment-building', 'capital-gains-depreciation-recapture-selling-la-apartment-building'],
	'el-nino-2026-la-apartment-owners-checklist': ['ab-1482-rent-cap-2026', 'selling-la-apartment-building-with-tenants-rent-control', 'utility-bill-diligence-la-apartment-owners', 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel'],
	'selling-la-apartment-building-before-year-end': ['capital-gains-depreciation-recapture-selling-la-apartment-building', '1031-exchange-into-triple-net-properties', 'should-i-sell-my-la-apartment-building', 'la-apartment-market-update-q3-2026'],
	'ab-1482-rent-cap-2026': ['la-rso-rent-increase-rules-2026-apartment-owners', 'la-city-vs-la-county-rent-increase-limits', 'selling-la-apartment-building-with-tenants-rent-control', 'sb-1365-emergency-rent-cap-la-apartment-owners'],
	'utility-bill-diligence-la-apartment-owners': ['how-to-value-an-apartment-building-in-los-angeles', 'el-nino-2026-la-apartment-owners-checklist', 'should-i-sell-my-la-apartment-building', 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel'],
	'1031-exchange-into-triple-net-properties': ['capital-gains-depreciation-recapture-selling-la-apartment-building', 'selling-la-apartment-building-before-year-end', 'should-i-sell-my-la-apartment-building'],
	'la-apartment-cap-rates-and-prices-by-neighborhood-2026': ['how-to-value-an-apartment-building-in-los-angeles', 'broker-opinion-of-value-vs-appraisal-apartment-building', 'should-i-sell-my-la-apartment-building'],
	'how-to-sell-an-apartment-building-in-los-angeles-step-by-step': ['should-i-sell-my-la-apartment-building', 'how-to-choose-a-multifamily-broker-in-los-angeles', 'selling-la-apartment-building-before-year-end', 'sb-721-balcony-inspection-los-angeles-apartment-owners'],
	'broker-opinion-of-value-vs-appraisal-apartment-building': ['how-to-value-an-apartment-building-in-los-angeles', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026', 'how-to-choose-a-multifamily-broker-in-los-angeles', 'la-apartment-market-update-q3-2026'],
	'selling-a-fourplex-or-small-apartment-building-in-los-angeles': ['how-to-value-an-apartment-building-in-los-angeles', 'selling-la-apartment-building-with-tenants-rent-control', 'how-to-sell-an-apartment-building-in-los-angeles-step-by-step', 'sb-721-balcony-inspection-los-angeles-apartment-owners'],
	'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles': ['how-to-sell-an-apartment-building-in-los-angeles-step-by-step', 'how-to-choose-a-multifamily-broker-in-los-angeles', 'should-i-sell-my-la-apartment-building'],
	'la-apartment-market-update-q3-2026': ['la-apartment-market-report-october-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026', 'how-to-value-an-apartment-building-in-los-angeles'],
	'la-apartment-market-report-october-2026': ['la-apartment-market-update-q3-2026', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026', 'should-i-sell-my-la-apartment-building'],
	'inherited-apartment-building-los-angeles-what-to-do': ['prop-19-inherited-rental-property-apartment-building', 'capital-gains-depreciation-recapture-selling-la-apartment-building', 'broker-opinion-of-value-vs-appraisal-apartment-building', 'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles'],
	'adu-laws-california-apartment-building-owners-2027': ['how-to-value-an-apartment-building-in-los-angeles', 'la-apartment-building-due-diligence-checklist-for-buyers', 'la-rso-rent-increase-rules-2026-apartment-owners'],
	'sb-721-balcony-inspection-los-angeles-apartment-owners': ['how-to-value-an-apartment-building-in-los-angeles', 'how-to-sell-an-apartment-building-in-los-angeles-step-by-step', 'selling-la-apartment-building-with-tenants-rent-control'],
	'air-conditioning-law-los-angeles-apartment-owners-electrical-panel': ['sb-721-balcony-inspection-los-angeles-apartment-owners', 'how-to-value-an-apartment-building-in-los-angeles', 'selling-la-apartment-building-with-tenants-rent-control'],
	'measure-ula-hold-or-sell-la-apartment-building': ['measure-ula-2026-thresholds-selling-la-apartment-building', 'capital-gains-depreciation-recapture-selling-la-apartment-building', 'should-i-sell-my-la-apartment-building'],
	'sb-1365-emergency-rent-cap-la-apartment-owners': ['ab-1482-rent-cap-2026', 'el-nino-2026-la-apartment-owners-checklist', 'selling-la-apartment-building-with-tenants-rent-control', 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel'],
	'ab-628-stove-refrigerator-law-la-apartment-owners': ['sb-721-balcony-inspection-los-angeles-apartment-owners', 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel', 'how-to-sell-an-apartment-building-in-los-angeles-step-by-step'],
	'la-rso-rent-increase-rules-2026-apartment-owners': ['la-city-vs-la-county-rent-increase-limits', 'ab-1482-rent-cap-2026', 'selling-la-apartment-building-with-tenants-rent-control', 'la-apartment-cap-rates-and-prices-by-neighborhood-2026'],
	'la-apartment-building-due-diligence-checklist-for-buyers': ['financing-an-apartment-building-in-los-angeles', 'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm', 'mistakes-buying-an-apartment-building-in-los-angeles', 'air-conditioning-law-los-angeles-apartment-owners-electrical-panel'],
	'financing-an-apartment-building-in-los-angeles': ['how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm', 'la-apartment-building-due-diligence-checklist-for-buyers', 'broker-opinion-of-value-vs-appraisal-apartment-building'],
	'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm': ['la-apartment-cap-rates-and-prices-by-neighborhood-2026', 'financing-an-apartment-building-in-los-angeles', 'la-apartment-building-due-diligence-checklist-for-buyers', 'la-apartment-market-update-q3-2026'],
	'mistakes-buying-an-apartment-building-in-los-angeles': ['la-apartment-building-due-diligence-checklist-for-buyers', 'financing-an-apartment-building-in-los-angeles', 'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm'],
};

// Questions and answers shown at the end of an article (and written into its FAQPage structured data),
// keyed by post slug. Every answer restates facts already in the article it belongs to, so edit the
// two together. Answers can use [link text](/path/) links.
export type PostFaq = { q: string; a: string };

export const postFaqs: Record<string, PostFaq[]> = {
	...submarketReportFaqs,
	...ownerGuideFaqs,
	...vacancyFaqs,
	...newsFaqs,
	'hollywood-apartment-market-report': [
		{
			q: 'How much do apartment buildings sell for in Hollywood in 2026?',
			a: `Through November 30, the median price per unit for Hollywood apartment buildings of 5 to 99 units was ${yf.usd(hwB.all.ppu!)}, against ${yf.usd(hwA.all.ppu!)} in the same months of 2025, according to CoStar. For rent-controlled buildings it was ${yf.usd(hwB.rso.ppu!)}, up ${yf.pctAbs(hwA.rso.ppu!, hwB.rso.ppu!)}. ${hwB.all.sales} buildings sold, against ${hwA.all.sales}. The figures are provisional because recent months are still being reported.`,
		},
		{
			q: 'Are Hollywood apartment prices going up or down?',
			a: `It depends on the building. The median price per unit for all Hollywood buildings of 5 to 99 units was about flat (${yf.pct(hwA.all.ppu!, hwB.all.ppu!)}), but for rent-controlled buildings it rose ${yf.pctAbs(hwA.rso.ppu!, hwB.rso.ppu!)}. Dollar volume rose ${yf.pctAbs(hwA.all.volume, hwB.all.volume)}, to ${hwm(hwB.all.volume)}, helped by a few larger, newer buildings, even though ${hwB.all.sales} sold against ${hwA.all.sales}.`,
		},
		{
			q: 'What is the cap rate for apartment buildings in Hollywood?',
			a: `The median cap rate for Hollywood buildings of 5 to 99 units was ${yf.capf(hwB.all.cap!)} from January 1 through November 30, 2026, based on ${hwB.all.capN} sales that reported one, against ${yf.capf(hwA.all.cap!)} in the same months of 2025 (${hwA.all.capN} sales). For rent-controlled buildings it was ${yf.capf(hwB.rso.cap!)} against ${yf.capf(hwA.rso.cap!)}. A cap rate is included only when CoStar reports it, and your building can sit above or below the median.`,
		},
		{
			q: 'How many Hollywood apartment buildings are rent-controlled?',
			a: `Most of the ones that sell. ${hwB.rso.sales} of ${hwB.all.sales} Hollywood sales in 2026 were buildings built before 1978, which are generally covered by the City of Los Angeles Rent Stabilization Ordinance. The other ${hwB.ab.sales} were built in 1978 or later, and ${HW.abNewBuild.now} of those were under 15 years old, so AB 1482 does not apply to them. See our [RSO guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and [AB 1482 guide](/insights/ab-1482-rent-cap-2026/).`,
		},
		{
			q: 'How far below asking price do Hollywood apartment buildings sell?',
			a: `Among the ${hwB.all.askN} Hollywood sales in 2026 with both an asking and a sale price, the median building sold for ${(hwB.all.ask! * 100).toFixed(1)}% of asking, against ${(hwA.all.ask! * 100).toFixed(1)}% in 2025 (${hwA.all.askN} sales). For rent-controlled buildings it was ${(hwB.rso.ask! * 100).toFixed(1)}%. These are small samples, so use them as a rough guide rather than a rule.`,
		},
		{
			q: 'How did Hollywood apartment sales do in Q3 2026 compared with Q3 2025?',
			a: `There were more sales. Hollywood had ${HW.q3Now.all.sales} sales of 5 to 99 unit buildings from July through September 2026, against ${HW.q3Last.all.sales} a year earlier, though the average building was much smaller (${HW.q3Now.all.avgUnits!.toFixed(1)} units against ${HW.q3Last.all.avgUnits!.toFixed(1)}). The median price per unit was ${yf.usd(HW.q3Now.all.ppu!)} against ${yf.usd(HW.q3Last.all.ppu!)}. These are small samples, so one deal can move a median.`,
		},
		{
			q: 'Does this Hollywood report include buildings of 100 or more units?',
			a: `Not in the main numbers, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. Hollywood had ${HW.large.now.sales} sales of 100-plus unit buildings this year through November, totaling ${hwm(HW.large.now.volume)}, against ${HW.large.last.sales} totaling ${hwm(HW.large.last.volume)} a year earlier. We are glad to value buildings of any size: request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: 'How much is my Hollywood apartment building worth?',
			a: `A quick starting point is our free [property value calculator](/property-value/), which gives an instant range from your building’s details and recent sales. For reference, Hollywood buildings of 5 to 99 units sold at a median of ${yf.usd(hwB.all.ppu!)} per unit from January 1 through November 30, 2026, and rent-controlled buildings at ${yf.usd(hwB.rso.ppu!)}. Your building can sit above or below that depending on its rents, condition and unit mix, so for a number tied to your own income and expenses, request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: 'How current is this Hollywood data, and when will it be updated?',
			a: 'The sales run through November 30, 2026. The report was published December 1, 2026 and updated December 4, 2026 with the sales CoStar had added since. It is still provisional because sales keep being added to CoStar’s records after they close, so we will refresh it again as more are reported and show the date of the update.',
		},
	],
	'koreatown-apartment-market-report': [
		{
			q: 'How much do apartment buildings sell for in Koreatown in 2026?',
			a: `Through November 30, the median price per unit for Koreatown apartment buildings of 5 to 99 units was ${yf.usd(ktB.all.ppu!)}, against ${yf.usd(ktA.all.ppu!)} in the same months of 2025, according to CoStar. ${ktB.all.sales} buildings sold, against ${ktA.all.sales}. The figures are provisional because recent months are still being reported, and prices vary with building age, condition and rents.`,
		},
		{
			q: 'Are Koreatown apartment prices going up or down?',
			a: `Per unit, they held steady. The median price per unit rose ${yf.pctAbs(ktA.all.ppu!, ktB.all.ppu!)}, to ${yf.usd(ktB.all.ppu!)}. Dollar volume fell ${yf.pctAbs(ktA.all.volume, ktB.all.volume)} because the average building that sold was smaller, ${ktB.all.avgUnits!.toFixed(1)} units against ${ktA.all.avgUnits!.toFixed(1)}. The median cap rate was ${yf.capf(ktB.all.cap!)} against ${yf.capf(ktA.all.cap!)}.`,
		},
		{
			q: 'How many Koreatown apartment buildings are rent-controlled?',
			a: `Nearly all of the ones that sell. ${ktB.rso.sales} of ${ktB.all.sales} Koreatown sales in 2026 were buildings built before 1978, which are generally covered by the City of Los Angeles Rent Stabilization Ordinance. Only ${ktB.ab.sales} was built in 1978 or later and falls under the statewide AB 1482 cap. See our [RSO guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) and [AB 1482 guide](/insights/ab-1482-rent-cap-2026/).`,
		},
		{
			q: 'How did Koreatown apartment sales do in Q3 2026 compared with Q3 2025?',
			a: `There were fewer sales. Koreatown had ${KT.q3Now.all.sales} sales of 5 to 99 unit buildings from July through September 2026, against ${KT.q3Last.all.sales} a year earlier, and dollar volume was ${ktm(KT.q3Now.all.volume)} against ${ktm(KT.q3Last.all.volume)}. The median price per unit was ${yf.usd(KT.q3Now.all.ppu!)} against ${yf.usd(KT.q3Last.all.ppu!)}. These are small samples, so one deal can move a median.`,
		},
		{
			q: 'What is the cap rate for apartment buildings in Koreatown?',
			a: `The median cap rate for Koreatown buildings of 5 to 99 units was ${yf.capf(ktB.all.cap!)} from January 1 through November 30, 2026, based on ${ktB.all.capN} sales that reported one, against ${yf.capf(ktA.all.cap!)} in the same months of 2025 (${ktA.all.capN} sales). A cap rate is included only when CoStar reports it. For rent-controlled buildings it was ${yf.capf(ktB.rso.cap!)}. Your own building can sit above or below the median depending on its rents, expenses and condition.`,
		},
		{
			q: 'How far below asking price do Koreatown apartment buildings sell?',
			a: `Among the ${ktB.all.askN} Koreatown sales in 2026 with both an asking and a sale price, the median building sold for ${(ktB.all.ask! * 100).toFixed(1)}% of asking, against ${(ktA.all.ask! * 100).toFixed(1)}% in 2025 (${ktA.all.askN} sales). That is a small sample, so use it as a rough guide rather than a rule.`,
		},
		{
			q: 'Does this Koreatown report include buildings of 100 or more units?',
			a: `Not in the main numbers, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. Koreatown had ${KT.large.now.sales} sales of 100-plus unit buildings this year through November, totaling ${ktm(KT.large.now.volume)}, against ${KT.large.last.sales} totaling ${ktm(KT.large.last.volume)} a year earlier. We are glad to value buildings of any size: request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: 'How much is my Koreatown apartment building worth?',
			a: `A quick starting point is our free [property value calculator](/property-value/), which gives an instant range from your building’s details and recent sales. For reference, Koreatown buildings of 5 to 99 units sold at a median of ${yf.usd(ktB.all.ppu!)} per unit from January 1 through November 30, 2026, and rent-controlled buildings at ${yf.usd(ktB.rso.ppu!)}. Your building can sit above or below that depending on its rents, condition and unit mix, so for a number tied to your own income and expenses, request a free [Broker Opinion of Value](/contact/?intent=bov).`,
		},
		{
			q: 'How current is this Koreatown data, and when will it be updated?',
			a: 'The sales run through November 30, 2026. The report was published December 1, 2026 and updated December 4, 2026 with the sales CoStar had added since. It is still provisional because sales keep being added to CoStar’s records after they close, so we will refresh it again as more are reported and show the date of the update.',
		},
	],
	'la-apartment-market-update-2026-vs-2025-ytd': [
		{
			q: 'How many apartment buildings sold in LA County in 2026 compared with 2025?',
			a: `Through November 30, ${yf.n0(ytdB.all.sales)} apartment buildings of 5 to 99 units sold in LA County in 2026, up ${yf.pctAbs(ytdA.all.sales, ytdB.all.sales)} from ${yf.n0(ytdA.all.sales)} in the same months of 2025, according to CoStar. Dollar volume was ${yf.bnWords(ytdB.all.volume)}, up ${yf.pctAbs(ytdA.all.volume, ytdB.all.volume)}. The figures are provisional because recent months are still being reported.`,
		},
		{
			q: 'Have apartment prices in Los Angeles fallen in 2026?',
			a: `Per unit, yes, for buildings of 5 to 99 units. The median price per unit was ${yf.usd(ytdB.all.ppu)} through November, down ${yf.pctAbs(ytdA.all.ppu, ytdB.all.ppu)} from ${yf.usd(ytdA.all.ppu)} a year earlier, and the median cap rate rose to ${yf.capf(ytdB.all.cap!)} from ${yf.capf(ytdA.all.cap!)}. Prices vary by neighborhood, building age, condition and rent control, so a single median is only a starting point.`,
		},
		{
			q: 'How do rent-controlled apartment buildings compare with AB 1482 buildings in 2026?',
			a: `In the City of Los Angeles, buildings built before 1978 (rent-controlled) had ${yf.n0(ytdB.rc.sales)} sales through November, up ${yf.pctAbs(ytdA.rc.sales, ytdB.rc.sales)}, but dollar volume fell ${yf.pctAbs(ytdA.rc.volume, ytdB.rc.volume)} to ${yf.bnWords(ytdB.rc.volume)}. Buildings built in 1978 or later (AB 1482) had ${yf.n0(ytdB.ab.sales)} sales, up ${yf.pctAbs(ytdA.ab.sales, ytdB.ab.sales)}, and dollar volume rose ${yf.pctAbs(ytdA.ab.volume, ytdB.ab.volume)}, helped by ${yf.n0(YTD.abBig70.now.sales)} sales of buildings with 70 to 97 units.`,
		},
		{
			q: 'Why does this market update leave out buildings of 100 or more units?',
			a: `We report buildings of 100 or more units separately, because a single large sale can swamp the figures for smaller buildings and the two are priced differently. We are glad to value buildings of any size. They were ${yf.n0(YTD.large.now.sales)} sales totaling ${yf.bnWords(YTD.large.now.volume)} this year through November, against ${yf.n0(YTD.large.last.sales)} sales totaling ${yf.bnWords(YTD.large.last.volume)} a year earlier. Including them, total apartment dollar volume is down about ${yf.pctAbs(ytdAllVol.last, ytdAllVol.now)}.`,
		},
		{
			q: 'Why is this market update provisional?',
			a: `Sales keep being added to CoStar's records after they close, so the newest months look light at first. Between December 1 and December 4, ${YTD.late.added} sales dated September 22 through November 30 were added, about ${ytdLateGain}% more for that stretch. Expect the 2026 counts, especially for the fall, to rise as more sales are reported.`,
		},
	],
	'how-to-choose-a-multifamily-broker-in-los-angeles': [
		{
			q: 'How do I choose a good real estate broker to sell my apartment building in Los Angeles?',
			a: 'Look for a specialist in apartment buildings, with closed sales you can verify, recent experience in your neighborhood, an honest pricing opinion backed by comparable sales, a clear plan for reaching buyers, and references from past sellers. It is worth interviewing more than one broker.',
		},
		{
			q: 'How do I know if a real estate broker is any good? How can I check their track record?',
			a: 'Ask for a list of recent apartment sales with addresses, unit counts, and prices, then check them, since sale prices of recorded transactions are public. Also ask which sales the broker represented directly and when, because some brokers count deals they only assisted with or deals from a previous firm. Our [closed sales](/closed-sales/) page shows what a verifiable record looks like.',
		},
		{
			q: 'Should I hire the real estate agent who tells me the highest price for my building?',
			a: 'Not on that basis alone. A broker who promises a high price can leave you with a building that sits on the market and then sells for less after a price cut. A trustworthy opinion of value shows its work: comparable sales, the cap rate it assumes, your income and expenses, and an estimate of what you would net after taxes and costs.',
		},
		{
			q: 'What questions should I ask a broker before I list my apartment building?',
			a: 'Ask which recent apartment sales they have personally closed, what the three best comparable sales for your building are and why, what price they recommend and what you would net, how they will market the building, who will handle your sale day to day, what their listing terms are, and whether you can speak with owners they have represented.',
		},
		{
			q: 'What are the warning signs of a bad real estate broker?',
			a: 'Watch for a price far above every other opinion with no comparable sales to support it, pressure to sign quickly, vague answers about the broker’s own track record, a long listing agreement with no way out, and a reluctance to provide references.',
		},
		{
			q: 'How do I check if a real estate broker is licensed in California?',
			a: 'Use the [California Department of Real Estate license lookup](https://www2.dre.ca.gov/PublicASP/pplinfo.asp) to confirm a broker’s license before you sign anything.',
		},
	],
	'how-to-value-an-apartment-building-in-los-angeles': [
		{
			q: 'How is an apartment building valued in Los Angeles, and how do I figure out what mine is worth?',
			a: 'Mainly on its income, not its looks or its asking price. The core measure is net operating income (NOI) divided by a market cap rate, checked against recent comparable sales. In Los Angeles, rent control, building age, condition, and in-place rents versus market rents also move the price.',
		},
		{
			q: 'What is a cap rate, and how do I use it to figure out what my building is worth?',
			a: 'The cap rate is NOI divided by price. Flip it around and value is NOI divided by the cap rate. For example, a building with $100,000 of NOI that buyers are pricing at a 5.5% cap rate is worth about $1.8 million. A lower cap rate means buyers are paying more for each dollar of income.',
		},
		{
			q: 'What is a good cap rate for an apartment building in Los Angeles?',
			a: `It depends on the neighborhood. In 2026 sales through November, rent-stabilized buildings (built before 1978) with a recorded cap rate traded at a typical range of ${hoodCap('koreatown')} in Koreatown, ${hoodCap('north-hollywood')} in North Hollywood, and ${hoodCap('santa-monica')} in Santa Monica. See our [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/) and each [neighborhood page](/submarkets/) for the number of sales behind each range.`,
		},
		{
			q: 'How much is an apartment building worth per unit in Los Angeles?',
			a: `It depends on the neighborhood, the building’s age, its rents and its condition. In 2026 sales through November, the median price per unit for rent-stabilized buildings (built before 1978) was ${hoodPpu('koreatown')} in Koreatown, ${hoodPpu('north-hollywood')} in North Hollywood, and ${hoodPpu('santa-monica')} in Santa Monica. A median does not tell you what your building is worth. Treat price per unit as a quick check, because it ignores income, condition, and rent levels.`,
		},
		{
			q: 'Does rent control lower the value of my apartment building?',
			a: 'Rent control limits how fast income can grow, so it directly affects value. Buildings built on or before October 1, 1978 are generally covered by the City’s Rent Stabilization Ordinance, and newer buildings fall under the statewide cap. Buyers price a building on the rents in place and give only partial credit for upside, because under rent control they cannot capture it until units turn over.',
		},
		{
			q: 'How can I find out how much my apartment building is worth for free?',
			a: 'For a quick range, try our [free property value calculator](/property-value/), which uses real 2026 sales in your neighborhood. For a number you can plan around, request a free [Broker Opinion of Value](/contact/?intent=bov), built from your actual rent roll, expenses, and condition.',
		},
		{
			q: 'How much is my apartment building worth, and what is the quick way to estimate it?',
			a: 'Buyers decide mostly on income, so the quickest check is to run your numbers against recent sales of similar buildings. Divide your net operating income by the cap rate those buildings sold at, then compare the result with their gross rent multiplier and price per unit. Expect a range, not one number, because your actual expenses, rent-control status, and condition move it. For a range built from your own rents, try our [free property value calculator](/property-value/), or ask for a free [Broker Opinion of Value](/contact/?intent=bov).',
		},
		{
			q: 'How do I price my apartment building for sale in Los Angeles?',
			a: 'Start with what similar buildings sold for recently, in your neighborhood, close to your size and age, and with the same rent-control status. Then test that price against your own income by dividing your net operating income by the cap rate buyers are paying. Before you list, look at what you would net after taxes and costs, because a price near a transfer-tax line can change your net sharply. Our guide to [selling step by step](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/) covers the full process.',
		},
		{
			q: 'When is a cap rate, GRM, or price per unit misleading?',
			a: 'Each one leaves something out. A cap rate is only as good as the expenses behind it, and buyers rebuild expenses their own way, including property taxes, because California reassesses a property when it sells. The gross rent multiplier ignores expenses completely, so two buildings with the same multiplier can have very different income. Price per unit ignores income and condition and moves with building age: across LA County in 2026 the median was about $220,000 per unit for buildings built before 1978 and about $331,000 for newer ones. Use the cap rate as your main measure and the other two as checks.',
		},
		{
			q: 'What is a Broker Opinion of Value, and how is it different from an appraisal?',
			a: 'A Broker Opinion of Value is a broker’s estimate of where your building would likely sell, built on your rent roll, expenses, condition, and recent comparable sales. An appraisal is a formal written valuation by a licensed appraiser, usually ordered by the buyer’s lender during escrow and paid for by whoever needs it. Brokers typically provide an opinion of value at no charge when you are considering a sale, and you do not need an appraisal to list a building. Ours is free and confidential. See [Broker Opinion of Value vs. appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/) for the full comparison.',
		},
		{
			q: 'Can an online calculator tell me what my apartment complex is worth?',
			a: 'It can give you a starting range, not a final number. Our [free property value calculator](/property-value/) builds a range from your total rent and recent sales of similar buildings in your neighborhood, and it only gives a result when the number of units matches LA County’s records for the address. It does not see your unit mix, expenses, or condition, so treat the result as an estimate, not an appraisal. For a number you can plan around, request a [Broker Opinion of Value](/contact/?intent=bov).',
		},
		{
			q: 'How do Measure ULA and the transfer tax affect what I net when I sell my apartment building?',
			a: 'Value and net proceeds are different numbers. In the City of Los Angeles, the regular transfer tax is 0.45%, and Measure ULA adds 4% on sales above about $5.4 million and 5.5% at about $10.9 million or more. As our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) explains, the ULA tax applies to the full price, not only the part above the line, so a price just over a threshold can leave you with less money than a slightly lower price. Ask your CPA or tax attorney to confirm how it applies to your sale.',
		},
		{
			q: 'What documents do I need for an accurate valuation, and how long does it take?',
			a: 'Gather a rent roll (each unit, its rent, and when each tenant moved in), your last 12 months of income and expenses, your latest property tax bill, recent utility bills, and a list of known repairs and big-ticket work. Add the basics: year built, number of units, unit mix, and parking. If you do not have everything yet, send what you have and we can start from the unit mix and rents. Our calculator shows a range in about 30 seconds, and the time for a Broker Opinion of Value depends on how complete your records are, so ask us for a timeline when you reach out.',
		},
		{
			q: 'Where can I see current apartment building cap rates in Los Angeles?',
			a: 'Our article on [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/) and each [neighborhood page](/submarkets/) show recent ranges, with the number of sales behind each. Cap rates differ by neighborhood and by building age, so compare a building built before 1978 only with other pre-1978 sales. A range appears only where enough sales reported a cap rate, and any recorded cap rate depends on the expenses used to calculate it, so treat it as a range, not a promise.',
		},
	],
	'should-i-sell-my-la-apartment-building': [
		{
			q: 'Is now a good time to sell my apartment building, and how do I decide?',
			a: 'There is no single right answer, because it depends on your goals as much as on the market. Seven questions help: what you want the building to do for you, what it is worth today, what you would net after taxes and costs, what it will cost you over the next five years, where your rents sit compared with the market, what your options are besides selling, and what your timeline is.',
		},
		{
			q: 'How much money will I actually walk away with if I sell my apartment building?',
			a: 'Less than the sale price. Federal and California capital gains tax, depreciation recapture, commissions, and closing costs all come out first, and for buildings near the top of the market the City of Los Angeles transfer tax can matter a great deal. See our guides to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/) and [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/), and ask your CPA to estimate your tax.',
		},
		{
			q: 'What are my options besides selling my apartment building?',
			a: 'Depending on your situation, you could keep the building and bring in better management, refinance, or sell and defer your capital gains tax with a [1031 exchange](/1031-exchanges/). Owners who want to stop managing property but keep the income often look at [triple-net (NNN) and DST investments](/triple-net-dst/).',
		},
		{
			q: 'How long does it take to sell an apartment building in Los Angeles?',
			a: 'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing, though every deal is different. If you want a sale to land in a particular tax year, or you are working against a 1031 exchange deadline, the calendar matters. See [selling before year-end](/insights/selling-la-apartment-building-before-year-end/).',
		},
		{
			q: 'How do I find out what my rental property is worth before I decide to sell?',
			a: 'Start with our [free property value calculator](/property-value/) for a quick range based on real, recent LA County sales. A free [Broker Opinion of Value](/contact/?intent=bov) goes further by looking at your actual rents, condition, and unit mix.',
		},
	],
	'selling-la-apartment-building-with-tenants-rent-control': [
		{
			q: 'Can I sell my apartment building with tenants still living in it?',
			a: 'Yes. A sale does not by itself end anyone’s tenancy. The leases and the rent rules that apply to the building stay with the building, so the new owner steps into the owner’s position.',
		},
		{
			q: 'How do I choose a broker to sell my rent-controlled apartment building?',
			a: 'Ask which rent-stabilized buildings the broker has sold and for the addresses, how they would price your rents in place and your loss to lease, which buyers they would contact, and how they will handle tenant notices, showings and estoppels. Compare the reasoning behind each suggested price, not only the number.',
		},
		{
			q: 'Do you sell rent-controlled apartment buildings in Los Angeles?',
			a: 'Yes. Josh Kaplan and Troy Lucero of the Highlight Multifamily Group at Equity Union Commercial help owners sell occupied, rent-controlled buildings across Los Angeles. You can request a free [Broker Opinion of Value](/contact/?intent=bov).',
		},
		{
			q: 'Can I evict tenants so I can sell my building empty?',
			a: 'Not in order to sell. For RSO units, the Los Angeles Housing Department says a landlord cannot evict a tenant in order to sell the property, unless the property is owned by the federal government. Talk to a landlord-tenant attorney before taking any step toward ending a tenancy.',
		},
		{
			q: 'How do I know if my building is rent controlled in Los Angeles?',
			a: 'The City’s Rent Stabilization Ordinance generally covers rental properties first built on or before October 1, 1978, including apartments and duplexes. You can check an address on the City’s ZIMAS map under the Housing tab. Many newer buildings fall under the statewide [AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/) instead.',
		},
		{
			q: 'My tenants pay low rent. How does that affect what I can sell my building for?',
			a: 'Buyers call the gap between in-place and market rents the loss to lease. They usually price the building on the rents in place, then add some value for upside they may capture as units turn over. A building with all long-term tenants sells differently from one with several vacant units.',
		},
		{
			q: 'Can the rent be raised to market when a tenant moves out of a rent-controlled unit?',
			a: 'Usually, yes. Under the Los Angeles RSO, the rent may be set at any amount after common vacancies, such as when the tenant moved out voluntarily or was evicted for not paying the legal rent. There are exceptions. For example, after an eviction so the owner or a relative could move in, the rent for the next tenant must stay the same, and units withdrawn under the Ellis Act can carry rent limits if rented again within five years.' + ' ' + RENT_EMERGENCY_SHORT,
		},
		{
			q: 'Can I offer cash for keys before I sell?',
			a: 'Yes, if you follow the City’s Tenant Buyout Notification Program for RSO units. The tenant must receive the City’s disclosure notice first, may cancel the agreement for 30 days after everyone signs, and does not have to accept it. The landlord must file the signed documents with LAHD within 60 days.',
		},
		{
			q: 'Do my tenants have to let buyers see their units?',
			a: 'California law allows a landlord to enter to show a unit to prospective or actual buyers with proper notice. Written notice of 24 hours is presumed reasonable, and entry is during normal business hours unless the tenant agrees otherwise. On our listings, we generally have buyers tour after their offer is accepted, or show a vacant unit when there is one, so tenants are not disturbed before the property is under contract.',
		},
		{
			q: 'What happens to security deposits when I sell?',
			a: 'The seller either transfers each remaining deposit to the buyer, after which the tenant must be notified in writing, or returns it to the tenant with an accounting. Before a voluntary sale, the seller must also give the buyer a written statement about the deposits.',
		},
		{
			q: 'What should I tell my tenants when I am selling the building?',
			a: 'Tell them honestly, and do not promise anything on a buyer’s behalf. Explain how showings and inspections will be scheduled, and after closing make sure they know who to pay and who to call for repairs.',
		},
		{
			q: 'What experience should a broker have with rent-controlled apartment buildings?',
			a: 'Look for a broker who can read an RSO rent roll line by line, explain how far each rent sits below market, and say how buyers will treat that gap. Ask which rent-stabilized buildings they have sold, who bought them, and how they reached buyers who already understand rent control. They should also know the City’s vacancy and registration rules, because buyers ask about both.',
		},
		{
			q: 'How do I pick the best broker to sell my rent-controlled apartment building?',
			a: 'Interview two or three, and compare how each one arrived at a price, not only the number. Ask for the addresses of buildings they have sold, call a past seller, and check the license on the California Department of Real Estate website. Be careful with the broker who promises the highest price, because buyers will recalculate it from your rent roll anyway. Our guide on [how to choose a multifamily broker](/insights/how-to-choose-a-multifamily-broker-in-los-angeles/) lists seven things to check before you sign.',
		},
		{
			q: 'Are a broker’s commission and the listing agreement terms negotiable?',
			a: 'Yes. California law does not fix real estate commission rates, and the notice the state requires on listing agreements for residential property of four units or fewer says commissions are set by each broker and may be negotiable. Before you sign, compare the commission, the length of the agreement, any other fees, and what happens if the building sells to a buyer you already know. Ask every broker to put the terms in writing so you can compare them side by side.',
		},
		{
			q: 'How do buyers underwrite a rent-controlled building, and does rent control lower the price?',
			a: 'Buyers start with the rents you collect today, subtract operating expenses to get net operating income, and divide by the cap rate they want to earn. They assume future rent growth stays within the City’s yearly limit, and they give only partial credit for the gap to market rents, because no one knows when a unit will turn over. So a rent-controlled building can price below the same building at market rents, and the reasoning behind a number matters more than the number. Our [2026 RSO rent increase guide](/insights/la-rso-rent-increase-rules-2026-apartment-owners/) covers the yearly limit.',
		},
		{
			q: 'Do I have to tell buyers my building is rent controlled?',
			a: 'Buyers will find out in due diligence, and they will ask for your rent roll, leases, registration records and rent increase history. California’s standard home disclosure form, the Transfer Disclosure Statement, is written for single-family residential property, so a larger apartment building generally calls for different disclosures. Even so, California law treats hiding a fact you are bound to disclose as deceit, so be open about anything a buyer would want to know. Ask a real estate attorney what to disclose on your sale.',
		},
		{
			q: 'What happens to my tenants and their leases when the building sells?',
			a: 'The sale does not end any tenancy, and for RSO units the Los Angeles Housing Department says a landlord cannot evict a tenant in order to sell the property. The leases and rent rules stay with the building. If a security deposit is transferred to the buyer, each tenant must be told in writing, with the new owner’s name, address and phone number. LAHD also says new owners have 45 days to register an RSO property with the City.',
		},
		{
			q: 'Can I sell a building that has Ellis Act filings or tenant buyout agreements in its history?',
			a: 'Generally yes, but those records stay with the building, so buyers and their attorneys will ask about them. After an Ellis Act withdrawal, LAHD records constraints against the property that apply to any successor in interest, and state law sets the starting rent for new tenancies that begin within five years after the notice is filed or the units are withdrawn. A tenant who signed a cash for keys agreement can cancel within 30 days, or at any time if the City’s steps were not followed, so keep the signed documents and your LAHD filings. Ask a landlord-tenant attorney how these rules apply to your building before you list.',
		},
		{
			q: 'What is a Broker Opinion of Value, and is it the same as an appraisal?',
			a: 'A Broker Opinion of Value is a broker’s professional opinion of where your building would likely sell, built from your actual rents, expenses and recent comparable sales. An appraisal is a formal valuation by a licensed appraiser, usually ordered by a buyer’s lender. Highlight Multifamily Group offers a free, confidential [Broker Opinion of Value](/contact/?intent=bov), and our article on [a Broker Opinion of Value versus an appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/) explains the difference.',
		},
		{
			q: 'How do Measure ULA and a 1031 exchange affect what I keep when I sell?',
			a: 'Inside the City of Los Angeles, the City’s Office of Finance lists the ULA tax at 4% for sales over $5.4 million and 5.5% at $10.9 million or more, on top of the City’s 0.45% base transfer tax. Our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) shows why a price just over a line can cut your net. A 1031 exchange can defer capital gains tax if you reinvest in like-kind property, and the IRS requires you to identify replacement property within 45 days of the sale. See our guide to [exchanging into triple-net properties](/insights/1031-exchange-into-triple-net-properties/), and talk to your CPA before you list.',
		},
	],
	'capital-gains-depreciation-recapture-selling-la-apartment-building': [
		{
			q: 'How much tax will I pay if I sell my rental property in California?',
			a: 'If you owned the property for more than a year, the gain is generally a long-term capital gain, taxed federally at 0%, 15%, or 20% depending on your taxable income. Depreciation recapture is taxed at up to 25%, high-income sellers may owe the 3.8% net investment income tax, and California taxes the gain as ordinary income.',
		},
		{
			q: 'What is depreciation recapture, and why am I taxed on it when I sell?',
			a: 'Residential rental property is generally depreciated over 27.5 years. When you sell, the part of your gain that comes from that depreciation is treated by the IRS as unrecaptured section 1250 gain, taxed at a maximum federal rate of 25%. The IRS generally measures it by the depreciation you were allowed to take, whether or not you claimed it.',
		},
		{
			q: 'How do I figure out my taxable gain when I sell my rental property?',
			a: 'Your taxable gain is generally the amount you realize from the sale, after selling costs, minus your adjusted basis. Your adjusted basis starts with what you paid for the property, adds the cost of capital improvements, and subtracts the depreciation you took or were allowed to take.',
		},
		{
			q: 'Does California have a lower tax rate on capital gains from selling real estate?',
			a: 'No. According to the California Franchise Tax Board, all capital gains are taxed as ordinary income, so for a seller with a large gain the state tax can be substantial on top of the federal tax.',
		},
		{
			q: 'How can I defer capital gains tax when I sell my rental property? Does a 1031 exchange work?',
			a: 'Yes. If you reinvest the proceeds into like-kind investment property, you can defer both the capital gains tax and the depreciation recapture. The rules are strict, including 45 days to identify a replacement property and 180 days to close, or less if your tax return is due first and you do not extend it. See our [1031 exchange guide](/1031-exchanges/).',
		},
		{
			q: 'Do I owe capital gains tax if I inherit an apartment building and sell it?',
			a: 'Property inherited at death generally receives a new, stepped-up basis, which can eliminate much of the gain for heirs. If you are handling a building after an owner’s death, see our [trust and estate sales](/trust-and-estate-sales/) page, and confirm the details with your CPA or tax attorney.',
		},
	],
	'measure-ula-2026-thresholds-selling-la-apartment-building': [
		{
			q: 'What is the LA mansion tax (Measure ULA) in 2026, and at what price does it start?',
			a: 'The thresholds are $5.4 million and $10.9 million for sales closing after June 30, 2026, up from $5.3 million and $10.6 million a year earlier. Sales above $5.4 million but below $10.9 million pay a 4% ULA tax, and sales at $10.9 million or more pay 5.5%, in addition to the City’s regular transfer tax of 0.45%.',
		},
		{
			q: 'Does the LA mansion tax apply to the whole sale price or just the part above $5.4 million?',
			a: 'The whole price. The tax is not marginal. A building that sells for $5,400,000 owes no ULA tax, but one that sells for $5,400,001 owes 4% of the full price, about $216,000.',
		},
		{
			q: 'Can I avoid the LA mansion tax (Measure ULA) with a 1031 exchange?',
			a: 'No. A 1031 exchange can defer your capital gains tax, but it does not exempt a sale from Measure ULA, and exchanges are not among the exemptions the City lists. The tax is calculated on the sale of your building either way. See our [1031 exchange guide](/1031-exchanges/) for what an exchange does cover.',
		},
		{
			q: 'Do I pay Measure ULA if my building is in West Hollywood or Santa Monica?',
			a: 'No. Measure ULA applies only inside the City of Los Angeles. West Hollywood is a separate city, so ULA does not apply there, and West Hollywood has no city transfer tax of its own. ULA does not apply in Santa Monica either, but that city has its own version, Measure GS, which takes 5.6% of the full price at $8 million and up. See our [West Hollywood](/submarkets/west-hollywood/) and [Santa Monica](/submarkets/santa-monica/) pages.',
		},
		{
			q: 'Is anyone exempt from the LA mansion tax (Measure ULA)?',
			a: 'In narrow cases. Sales to certain qualified affordable housing nonprofits and to government agencies are exempt, and the exemption for qualified affordable housing organizations has to be requested through the Los Angeles Housing Department. In November 2026, City voters also considered Measure TE, a one-time exemption for residential property damaged or destroyed in the January 2025 Palisades Fire, sold by the owner of record on January 7, 2025 between January 7, 2025 and January 6, 2030. Unofficial results showed it passing. For most other private sales no exemption will apply.',
		},
		{
			q: 'What should I do if my building is priced right around $5.4 million?',
			a: 'Price with the threshold in mind, since a modest price adjustment can leave you with more money than a higher price that crosses the line. Watch the calendar, because the thresholds adjust each year for inflation, and run the numbers before you list. A [free Broker Opinion of Value](/contact/?intent=bov) can show what you would net at different prices and closing dates.',
		},
	],
	'la-apartment-cap-rates-and-prices-by-neighborhood-2026': [
		{
			q: 'What is a cap rate on an apartment building, in plain English?',
			a: 'A capitalization rate is a building’s net operating income (NOI) divided by its price. If a building earns $100,000 in NOI after operating expenses and sells for $1,600,000, its cap rate is 6.25%. The lower the cap rate, the more the buyer is paying for each dollar of income.',
		},
		{
			q: 'What cap rate should I expect when I sell my apartment building in LA?',
			a: 'It varies by neighborhood, building age, rent control, condition, and interest rates, which is why one citywide number is not very useful. The tables in this article show the typical range for each neighborhood. Santa Monica’s cap rates run lower than most of the others, and Westside markets trade at far higher prices per unit than Koreatown, Westlake, or Pico-Union.',
		},
		{
			q: 'Where does this sales data come from?',
			a: 'The figures come from sold multifamily properties in Los Angeles County in 2026, taken from CoStar sales data and analyzed by Highlight Multifamily Group. We split the sales by building age and only show a number when enough sales stand behind it.',
		},
		{
			q: 'How is the cap rate range calculated?',
			a: 'The range is the middle half of the sales that reported a cap rate, so a few unusually high or low sales do not distort it. Cap rates in public and commercial databases are sometimes incomplete or estimated, so treat the ranges as a guide, not a guarantee.',
		},
		{
			q: 'Why do newer apartment buildings sell for more per unit than older rent-controlled ones?',
			a: 'Where both groups have enough sales, buildings built in 1978 or later generally trade at higher prices per unit than older buildings in the same neighborhood, partly because their rents are less restricted. Older buildings generally fall under rent stabilization, while newer ones fall under the statewide AB 1482 cap.',
		},
		{
			q: 'Why might my building sell for more or less than other buildings in my neighborhood?',
			a: 'A neighborhood range is a starting point, not a price for your building. Rents compared with the market, condition and deferred maintenance, unit mix, parking and lot size, and the buyer and timing can all move a building toward the high or low end. For a number built on your own rents, use our [free calculator](/property-value/) or request a [Broker Opinion of Value](/contact/?intent=bov).',
		},
	],
	'how-to-sell-an-apartment-building-in-los-angeles-step-by-step': [
		{
			q: 'How long does it take to sell an apartment building in Los Angeles?',
			a: 'A typical sale takes about 2 to 3½ months from listing to closing: a few weeks of marketing to get under contract, then about 60 to 75 days from the opening of escrow to closing. Due diligence usually takes the first 10 to 14 days of escrow. The preparation before you list comes on top of that. Every deal is different, but the steps are the same on almost every sale.',
		},
		{
			q: 'What are the steps to selling an apartment building from start to finish?',
			a: 'There are eight: decide what you want from the sale, find out what the building is worth, choose a broker and sign a listing agreement, gather your documents, market the building, review offers and negotiate, open escrow and go through due diligence, and close.',
		},
		{
			q: 'What paperwork do I need to sell my apartment building?',
			a: 'Typically a current rent roll, the leases, and the last two to three years of income and expenses, along with your utility bills, property tax bill, insurance, permits, inspection reports, and records of major repairs. In Los Angeles, have your Rent Stabilization Ordinance registration and fee records ready as well.',
		},
		{
			q: 'Should I always take the highest offer on my building?',
			a: 'No. Price matters, but so do the buyer’s financing, the length of the due diligence period, the size of the deposit, and how likely the buyer is to close. Your broker should help you compare offers on net proceeds and certainty.',
		},
		{
			q: 'What fees and taxes come out of the money when I sell my apartment building?',
			a: 'Plan for the broker’s commission, transfer taxes, other closing costs, your loan payoff and, for buildings in the City of Los Angeles priced above $5.4 million, [Measure ULA](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/). Capital gains tax and depreciation recapture are settled on your tax returns, but California may have escrow withhold part of the proceeds as a prepayment of state tax (FTB Form 593). A 1031 exchange can defer capital gains tax and recapture if you meet its rules and deadlines.',
		},
		{
			q: 'What can go wrong when selling an apartment building?',
			a: 'Three problems come up again and again: pricing too high at the start, rent roll or expense numbers that do not hold up in due diligence, and a buyer whose financing falls through. All three are easier to prevent than to fix, which is why the early steps matter most.',
		},
	],
	'broker-opinion-of-value-vs-appraisal-apartment-building': [
		{
			q: 'What is a Broker Opinion of Value (BOV)?',
			a: 'A BOV is a broker’s estimate of what your building would likely sell for. It looks at your actual rents and expenses, the building’s condition and unit mix, and recent comparable sales. It is a professional opinion grounded in the market, not a formal appraisal and not a guarantee of what a buyer will pay.',
		},
		{
			q: 'What is the difference between a broker opinion of value and an appraisal?',
			a: 'A broker prepares a BOV to help you price and market a sale, and it has no formal standing. A licensed appraiser prepares an appraisal, which lenders and other institutions rely on to support a loan or another formal need.',
		},
		{
			q: 'Do I need an appraisal to sell my apartment building?',
			a: 'No. If you are deciding whether to sell or setting your asking price, you want a BOV, and you do not need an appraisal to list a building. If you need a formal valuation for another reason, such as an estate or a legal dispute, ask your attorney or CPA whether an appraisal is required.',
		},
		{
			q: 'How much does it cost to find out what my building is worth? Is a BOV free?',
			a: 'Brokers typically provide a BOV at no charge when you are considering a sale. Ours is free and confidential. You can [request a Broker Opinion of Value](/contact/?intent=bov) or start with our [free property value calculator](/property-value/).',
		},
		{
			q: 'What happens if the buyer’s appraisal comes in lower than the price we agreed on?',
			a: 'The buyer’s lender will order an appraisal during escrow. If the appraiser values the building below the agreed price, the buyer may have to bring more cash, ask for a lower price, or walk away if their agreement allows it. A price backed by real comparable sales is more likely to hold up.',
		},
	],
	'selling-a-fourplex-or-small-apartment-building-in-los-angeles': [
		{
			q: 'Who buys a fourplex, and can I sell it to someone who wants to live in one unit?',
			a: 'Two main kinds of buyers: owner-occupants, who live in one unit and rent out the rest, which can let them put less money down than an investor would, and smaller investors, including owners exchanging out of other property. Because the pool includes people who want a place to live, small buildings can sometimes sell for more than their income alone would support.',
		},
		{
			q: 'How do buyers get a loan for a fourplex compared with a bigger apartment building?',
			a: 'In general, buildings with up to four units can be financed with residential mortgages, while buildings with five or more units need commercial loans. A residential loan leans heavily on the buyer’s income and credit, while a commercial loan looks hard at the building’s net operating income and cap rate.',
		},
		{
			q: 'How do I figure out what my fourplex is worth?',
			a: 'Usually by comparing recent sales of similar small buildings nearby, using price per unit, price per square foot, and the gross rent multiplier, which is the price divided by the yearly rent. Larger buildings lean more on net operating income and cap rate. A [Broker Opinion of Value](/contact/?intent=bov) built on those comparables and your own rents is the most reliable way to set a price.',
		},
		{
			q: 'Does rent control apply to my duplex, triplex, or fourplex in LA?',
			a: 'It often does. In the City of Los Angeles, the Rent Stabilization Ordinance generally covers multi-unit buildings with a certificate of occupancy issued on or before October 1, 1978, including smaller ones, and newer buildings typically fall under the statewide AB 1482 cap unless they are exempt.',
		},
		{
			q: 'How do I get my fourplex ready to sell?',
			a: 'With only a few units, each one matters, so confirm your rents and lease terms, organize your leases and expense records, and fix small issues first. Buyers will look closely at the unit mix and the age of the roof, plumbing, electrical, and other major systems.',
		},
	],
	'selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles': [
		{
			q: 'What does it mean to sell my apartment building off-market, or quietly?',
			a: 'An off-market sale, sometimes called a quiet or private sale, happens without a public listing. The broker contacts a small group of qualified buyers directly, often investors who have bought similar buildings before, and tenants and neighbors may never know the building is for sale.',
		},
		{
			q: 'Will I get a lower price selling off-market?',
			a: 'Possibly. The main risk of an off-market sale is that you never learn what you left on the table, because if only a few buyers see the building, the best offer may be lower than a wider market would have produced. A wide listing usually offers the best chance at the highest price.',
		},
		{
			q: 'Should I put my apartment building on the market publicly?',
			a: 'More buyers means more competition, which tends to push the price and terms in the seller’s favor, and it shows you what the market will actually pay. Buyers on a deadline, such as 1031 exchange buyers, are often in the market and ready to compete.',
		},
		{
			q: 'Is there a middle path between off-market and listed?',
			a: 'Yes. The broker contacts a curated list of buyers who are active in your neighborhood and building type, without a public listing. This keeps the sale confidential while still creating some competition. See our [case study of 453 S Gramercy Pl](/case-studies/453-s-gramercy-pl-koreatown-apartments/), where we found an off-market buyer experienced with long-term, below-market tenancies.',
		},
		{
			q: 'How do I decide whether to sell quietly or list my building publicly?',
			a: 'Ask how important privacy is, how sure you are of your building’s value, how soon you need to close, and whether you are exchanging into other property on a deadline. Then ask your broker how many qualified buyers they would contact and how they know those buyers will pay a market price. Families handling an inheritance often prefer discretion, as we describe in our guide to [trust and estate sales](/trust-and-estate-sales/).',
		},
	],
	'el-nino-2026-la-apartment-owners-checklist': [
		{
			q: 'Is there an El Niño state of emergency in California, and what does it mean for my rental property?',
			a: 'Yes. On September 21, 2026, Governor Newsom proclaimed a statewide state of emergency ahead of what forecasters expect to be a very strong El Niño this winter, citing a better than 90% chance of a very strong event. The City of Long Beach proclaimed a local emergency the same day, and Los Angeles County Supervisor Hilda Solis issued a county proclamation on September 23.',
		},
		{
			q: 'Can I raise rent during a state of emergency in California?',
			a: 'It depends on which declarations are in effect. California’s price gouging law (Penal Code section 396) generally bars raising rent more than 10% after an emergency is declared. According to the California Apartment Association, the governor’s September 21 El Niño proclamation suspends those limits “at this time,” but that does not cover local declarations. On November 30, 2026, the Mayor of Los Angeles declared a local emergency ahead of a storm. The California Attorney General says the protections apply as soon as a city declares an emergency, generally for 30 days, and officials can extend them. Talk to an attorney before raising a City of Los Angeles rent by more than 10%, including for a new tenant. Your usual rent limits still apply.',
		},
		{
			q: 'Does rent control still apply during a state of emergency?',
			a: 'Yes. If your building is covered by the LA Rent Stabilization Ordinance or by AB 1482, those caps are unaffected. For the current AB 1482 numbers, see our article on the [2026 AB 1482 rent cap](/insights/ab-1482-rent-cap-2026/).',
		},
		{
			q: 'Does my landlord insurance cover flood damage, and do I need flood insurance for my rental property?',
			a: 'Standard property insurance policies generally exclude flood damage. Flood policies through the National Flood Insurance Program usually do not take effect until 30 days after purchase, so waiting for the first storm is too late. Also check your deductible and whether you carry loss-of-rents coverage.',
		},
		{
			q: 'How do I get my apartment building ready for heavy rain and El Niño?',
			a: 'Clear and test your drainage, including roofs, gutters, downspouts, and sump pumps in driveways and subterranean parking. Fix leaks quickly and keep a record of each repair, take photos and video of your roof, ceilings, and parking areas today, line up roofers and plumbers early, and give tenants one number or email address to report leaks. Non-emergency inspections still generally require 24 hours’ written notice before entering a unit.',
		},
		{
			q: 'Why do older LA apartment buildings leak or flood more in heavy rain?',
			a: 'Older buildings tend to have flat roofs that pond water, parapets and roof flashing that have aged, and drains and downspouts that have not been cleaned or tested in years. Subterranean and driveway-level parking can also take on water fast when drainage backs up. A wet winter exposes deferred maintenance, and buyers price it in.',
		},
	],
	'selling-la-apartment-building-before-year-end': [
		{
			q: 'Do I pay taxes for the year I list my building or the year it closes?',
			a: 'In general, a sale is reported for the year it closes, not the year you list it or sign the contract, so the calendar matters more than most owners expect.',
		},
		{
			q: 'Should I close my apartment sale in December or January?',
			a: 'Neither is automatically better. A December close puts the gain on your 2026 return, while a January close pushes that tax bill out a full year. Which works for you depends on your income this year and next, your other deductions and plans, and where you want the proceeds to go, so talk to your CPA before you list, not after you are under contract.',
		},
		{
			q: 'How long does it take to sell an apartment building in LA, and can I still close before the end of the year?',
			a: 'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing: a few weeks of marketing to get under contract, then about 60 to 75 days from the opening of escrow to closing. Due diligence usually takes the first 10 to 14 days of escrow. To have a realistic chance of closing by December 31, plan to be on the market by mid-September. An October listing can still make it if marketing and escrow move quickly, but there is little room for delay. One listed in November or later is likely to close in the following year. Pricing, buyer financing, and due diligence can all move the date.',
		},
		{
			q: 'How does a 1031 exchange work if I sell my building in December?',
			a: 'A 1031 exchange gives you 45 days from closing to identify a replacement property and 180 days to close on it. For a year-end sale, the 180 days ends early if your tax return for the year of the sale is due first, unless you file an extension. With a December sale, the 180 days would run past the April tax deadline, so ask your CPA about filing an extension to keep the full window. See our [1031 exchange guide](/1031-exchanges/).',
		},
		{
			q: 'What should I do first if I want to sell my apartment building this year?',
			a: 'Start with your goals: a particular tax year, a particular price, or a smooth handoff into a 1031 exchange. Then find out what your building is worth, using our [free property value calculator](/property-value/) for a quick range, and request a free [Broker Opinion of Value](/contact/?intent=bov) for a number grounded in your actual rents, condition, and unit mix.',
		},
	],
	'ab-1482-rent-cap-2026': [
		{
			q: 'How much can I raise rent in Los Angeles in 2026?',
			a: 'It depends on which law covers your building. City of Los Angeles rent-stabilized (RSO) units, generally in buildings first built on or before October 1, 1978, are limited to 3% from July 1, 2026 through June 30, 2027. For units under the statewide AB 1482 cap, the maximum for increases effective on or after August 1, 2026 is 8.7%: the Los Angeles-Long Beach-Anaheim CPI change of 3.7% plus 5%, up from 8.0% (3.0% CPI plus 5%). Some units are exempt, and other cities have their own rules.',
		},
		{
			q: 'How is the California rent cap (AB 1482) calculated?',
			a: 'AB 1482, California’s statewide Tenant Protection Act, has capped most residential rent increases since 2020 at whichever is lower: 10%, or 5% plus the percentage change in the regional Consumer Price Index (CPI) over the prior year. The CPI figure is recalculated each year, region by region, so the actual ceiling moves annually even though the law has not changed.',
		},
		{
			q: 'Does my LA apartment building have rent control, and does the AB 1482 rent cap apply to it?',
			a: 'Los Angeles’ Rent Stabilization Ordinance (RSO) covers buildings with a certificate of occupancy issued on or before October 1, 1978, and sets its own, generally lower annual increase limit. Buildings built after that date typically fall outside the RSO, and once they age past AB 1482’s own 15-year exemption for new construction, the statewide formula is what limits how much rent can rise each year.',
		},
		{
			q: 'Which rent cap applies if I raise rent before or after August 1, 2026?',
			a: 'It depends on the increase’s effective date. An increase effective before August 1, 2026 uses the prior year’s CPI change (3.0%, an 8.0% maximum). An increase effective on or after August 1, 2026 uses the new figure (3.7%, an 8.7% maximum). All percentages are rounded to the nearest tenth of a point.',
		},
		{
			q: 'Where does the 8.7% rent cap number come from, and when does it change?',
			a: 'The figures come from the Apartment Association of Greater Los Angeles, citing the U.S. Bureau of Labor Statistics and the California Department of Industrial Relations, and they are updated on the same August 1 cycle every year. Confirm the applicable cap and how it applies to your property with your attorney or property manager before implementing any increase.',
		},
		{
			q: 'How does the rent cap affect what my apartment building is worth when I sell or buy?',
			a: 'For a buyer underwriting a non-RSO, value-add deal, the cap is a real, legal ceiling on how quickly in-place rents can be brought to market, so it is worth checking against the current figure rather than a remembered number from a prior year. For an owner deciding when to raise rents, knowing the exact cap avoids both leaving money on the table and exceeding a limit that moves every year. See also [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
		},
	],
	'utility-bill-diligence-la-apartment-owners': [
		{
			q: 'Can a water leak lower the value of my apartment building?',
			a: 'An apartment building is valued on its net operating income, capitalized at a market cap rate. Using a rough 7% cap rate, an extra $8,000 a year in water expense translates to roughly $114,000 in suppressed property value, and an extra $4,000 translates to roughly $57,000. A leak that seems like a maintenance headache is actually a value problem.',
		},
		{
			q: 'My water bill went up. How do I know if my apartment building has a leak?',
			a: 'Do not just track whether a utility bill was paid. Track what percentage of your total monthly expenses each bill represents, in a spreadsheet updated every month. If your water bill jumps from roughly 35% of monthly expenses to 45% the next month, that is a red flag regardless of the dollar amount, and reason enough to get a plumber out before it runs another month.',
		},
		{
			q: 'Why do landlords miss water leaks for months?',
			a: 'Utility bills often get paid on autopilot, by the owner or a property management company, on the assumption that the number is just what it is that month. A leak does not announce itself. It shows up as a slightly higher number every month, easy to miss if nobody is comparing bills month over month, and it can run for months, sometimes closer to a year.',
		},
		{
			q: 'How much does a water leak cost an apartment owner? Are there real LA examples?',
			a: 'On a 10-unit building in Pico-Union managed by a professional property management company, we noticed a jump in the water bill that started about a year earlier and never came back down. A plumber found a leak, and the bill normalized once it was fixed. The undetected leak cost the owner about $8,000 in avoidable water expense. At a 7-unit building in Koreatown, catching a similar leak saved the owner roughly $4,000.',
		},
		{
			q: 'Should I track my utility bills if I am not selling my building?',
			a: 'Yes. Even with no plans to sell, catching a leak early instead of a year later is real, ongoing savings straight to your bottom line. If you are getting ready to bring a property to market, cleaning up an expense like this before you list is one of the more direct ways to protect what you can ask for it.',
		},
		{
			q: 'Do buyers and brokers look at my utility bills when pricing my building?',
			a: 'Not at first. When we put together a Broker Opinion of Value, we work from normalized expenses, a reasonable estimate of what the property should be running. It is not until we sign the listing and pull the real bills, including water, sewer, trash, and insurance, that we see how the property has actually been operating. You can [request a free Broker Opinion of Value](/contact/?intent=bov) to see where your building stands.',
		},
	],
	'1031-exchange-into-triple-net-properties': [
		{
			q: 'I am tired of being a landlord. How can I sell my apartment building without a huge tax bill?',
			a: 'Owning an apartment building in Los Angeles has gotten harder, with statewide rent control under AB 1482, local rent stabilization ordinances, rising insurance costs, and tenant turnover pushing many long-term owners to ask whether it still makes sense. Selling outright means a large capital gains tax bill. A 1031 exchange into a triple-net (NNN) property lets you defer that tax while moving into a passive investment with no apartment management, and it is often the answer for owners nearing retirement, managing from out of state, or simply tired of the 2 a.m. phone calls.',
		},
		{
			q: 'What is a 1031 exchange, in simple terms?',
			a: 'Named for Section 1031 of the Internal Revenue Code, a 1031 exchange lets you sell an investment property and defer the capital gains tax you would otherwise owe, as long as you reinvest the proceeds into another investment property of equal or greater value. The tax is not eliminated, only deferred until you eventually sell without exchanging again.',
		},
		{
			q: 'What are the 45-day and 180-day rules for a 1031 exchange?',
			a: 'There are two strict IRS deadlines, and both are hard cutoffs, not guidelines: 45 days to identify a replacement property and 180 days to close on it, or less if your tax return is due first and you do not extend it. You can never touch the sale proceeds directly. A Qualified Intermediary holds the funds from your sale and uses them to buy your replacement property on your behalf. See our [1031 exchange guide](/1031-exchanges/).',
		},
		{
			q: 'Can I sell my apartment building and buy a triple-net (NNN) property with a 1031 exchange?',
			a: 'Yes. Multifamily and commercial real estate both qualify as like-kind to each other under current tax code, which is what makes an apartment-to-NNN exchange possible.',
		},
		{
			q: 'What does triple net lease mean for a landlord, and why do owners want one?',
			a: 'In a triple-net lease, the tenant, not the owner, is responsible for property taxes, insurance, and maintenance. NNN properties are also typically leased to a single commercial tenant on a long-term lease, so the day-to-day tenant management that comes with dozens of residential units goes away. Because NNN opportunities exist all over the country, an exchange also lets an owner diversify geographically and step outside California rent control exposure.',
		},
		{
			q: 'Is there a real example of someone trading an LA apartment building for NNN properties?',
			a: 'We guided a client who sold her 24-unit apartment building at [1136 S Alvarado St](/closed-sales/1136-s-alvarado-st-los-angeles-ca-90006/) and exchanged the proceeds into two separate triple-net properties, one in Florida and one in Georgia. Splitting the exchange diversified both her tenant risk and her geographic exposure while fully deferring the capital gains tax on the sale.',
		},
		{
			q: 'Is an NNN exchange right for my apartment building?',
			a: 'Not every owner should exchange into a triple-net property, and not every apartment building is the right one to sell right now. The first conversation is about your goals: stopping management altogether, reducing your workload without fully exiting real estate, or moving capital out of California. See our [triple-net and DST page](/triple-net-dst/), or [request a free Broker Opinion of Value](/contact/?intent=bov) to start.',
		},
	],
	'la-apartment-market-report-october-2026': [
		{
			q: 'Where did the 10-year Treasury yield end October 2026?',
			a: `The 10-year Treasury closed at ${TREASURY.close}% on October 30, 2026, the last trading day of the month. It was ${TREASURY.septemberClose}% on September 30 and reached ${TREASURY.octoberHigh}% on October 5, so it ended the month about ${Math.round((TREASURY.septemberClose - TREASURY.close) * 100)} basis points lower than it began.`,
		},
		{
			q: 'What did LA apartment buildings sell for in October 2026?',
			a: `Older buildings (built before 1978) sold in LA County for a median of ${muMoney(OCT.headline.older.pricePerUnit)} per unit from January 2 through October 30, 2026, and ${muMoney(OCT.months[9].olderPricePerUnit)} in October so far. October’s sales are still being recorded, so the month’s figure may change. Prices have been steady all year.`,
		},
		{
			q: 'What cap rate are LA apartment buildings selling at?',
			a: `The median cap rate on older LA County apartment buildings was ${muPct(OCT.headline.older.capRateMedian)} for 2026 through October 30, and the middle half of sales were between ${muPct(OCT.headline.older.capRateLow)} and ${muPct(OCT.headline.older.capRateHigh)}. Neighborhoods differ a lot. See our [cap rates and prices by neighborhood](/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/).`,
		},
		{
			q: 'What is the vacancy rate for Los Angeles apartments?',
			a: `CoStar’s October 30, 2026 report puts overall LA multifamily vacancy at ${COSTAR_OCT_2026.vacancy}%, compared with ${COSTAR_OCT_2026.nationalVacancy}% nationally. Newer, higher-priced buildings have the most vacancy (${COSTAR_OCT_2026.vacancyFourFiveStar}%), while older, lower-priced buildings are the tightest (${COSTAR_OCT_2026.vacancyOneTwoStar}%).`,
		},
		{
			q: 'Is now a good time to sell an LA apartment building?',
			a: 'It depends on your goals, your tax position, and your building. Prices have been steady in 2026, buyers are negotiating, and Treasury yields eased in October. Start with a free [Broker Opinion of Value](/contact/?intent=bov) so you can see a realistic price and your likely net proceeds, then decide. Our guide on [whether to sell](/insights/should-i-sell-my-la-apartment-building/) covers the questions to ask first.',
		},
	],
	'la-apartment-market-update-q3-2026': [
		{
			q: 'Are apartment prices in Los Angeles going up or down in 2026?',
			a: `Based on our CoStar data through ${muDate(MU.lastSale)}, prices were steady. Older apartment buildings in LA County sold for a median of ${muMoney(MU.quarters[0].olderPricePerUnit)} per unit in the first quarter, ${muMoney(MU.quarters[1].olderPricePerUnit)} in the second, and ${muMoney(MU.quarters[2].olderPricePerUnit)} in the third so far. That update covers 2026 only, so it does not compare with last year.`,
		},
		{
			q: 'How many apartment buildings sold in Los Angeles County in 2026?',
			a: `From January 1 to ${muDate(MU.lastSale)}, ${MU.headline.all.sales.toLocaleString('en-US')} apartment buildings of 5 to 99 units sold in LA County for about ${muBillion(MU.headline.all.volumeMillions)} in total, after we left out approximate prices, portfolio sales of 100 or more units, and repeated records.`,
		},
		{
			q: 'What is a typical cap rate for an apartment building in LA County in 2026?',
			a: `Older buildings (built before 1978) had a median cap rate of ${muPct(MU.headline.older.capRateMedian)}, with the middle half of sales between ${muPct(MU.headline.older.capRateLow!)} and ${muPct(MU.headline.older.capRateHigh!)}. Newer buildings had a median of ${muPct(MU.headline.newer.capRateMedian)}, with the middle half between ${muPct(MU.headline.newer.capRateLow!)} and ${muPct(MU.headline.newer.capRateHigh!)}. These come from the ${MU.headline.older.capRateCount} and ${MU.headline.newer.capRateCount} sales that reported a cap rate.`,
		},
		{
			q: 'Do bigger apartment buildings sell for less per unit?',
			a: `Yes. Older buildings of 5 to 9 units sold for a median of ${muMoney(MU.sizes[0].olderPricePerUnit)} per unit in 2026, compared with ${muMoney(MU.sizes[1].olderPricePerUnit)} for 10 to 19 units, ${muMoney(MU.sizes[2].olderPricePerUnit)} for 20 to 49 units, and ${muMoney(MU.sizes[3].olderPricePerUnit)} for 50 to 99 units, a small group of ${MU.sizes[3].olderSales} sales.`,
		},
		{
			q: 'How far below the asking price do apartment buildings sell for in Los Angeles?',
			a: `Of the ${MU.asking.sales} sales with a recorded asking price, the median sale price was ${MU.asking.medianPct}% of asking, about ${muMoney(MU.asking.medianDollarsBelow)} below it. About ${Math.round(100 - MU.asking.atOrAbovePct)}% sold below asking, and ${Math.round(MU.asking.over10Pct)}% sold for more than 10% less. Larger buildings sold further below asking than smaller ones.`,
		},
		{
			q: 'Who is buying apartment buildings in Los Angeles?',
			a: `Mostly private owners. About ${MU.parties.privateBuyersPct}% of 2026 sales had a private buyer, about ${MU.parties.localBuyersPct}% of buyers were based locally and ${MU.parties.nationalBuyersPct}% elsewhere in the United States, and institutions were about ${MU.parties.institutionalBuyersPct}% of buyers.`,
		},
	],
	'inherited-apartment-building-los-angeles-what-to-do': [
		{
			q: 'I inherited an apartment building in Los Angeles. What do I do first?',
			a: 'Protect the building and the tenants first: confirm the insurance is in force, keep the rents in an account for the estate or trust, tell tenants who to pay, and gather the documents. Then talk to a probate or trust attorney and a CPA before you decide whether to keep or sell.',
		},
		{
			q: 'Do I have to go through probate to sell an inherited apartment building in California?',
			a: 'It depends on how title was held. If the building was in a living trust, the successor trustee can generally sell under the trust’s terms without probate. Some kinds of title, such as joint tenancy with a surviving co-owner, can also pass without probate. A building the owner held in their own name generally goes through probate, because it is worth far more than California’s small-estate limit. Ask a probate attorney how title is held.',
		},
		{
			q: 'Do I pay capital gains tax if I sell an apartment building I inherited?',
			a: 'Often very little. Under IRS rules, an heir’s basis in inherited property is generally its fair market value on the date of death, so a sale soon afterward typically produces little or no taxable gain. Confirm with your CPA, and keep documentation of the date-of-death value. See our guide to [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/).',
		},
		{
			q: 'Will my property taxes go up if I keep an inherited apartment building in California?',
			a: 'Usually, yes. A change in ownership triggers a reassessment to market value. Proposition 19 limits the parent-child exclusion to a family home that becomes the child’s principal residence, and the Board of Equalization says a transfer of a rental property between parents and children does not qualify.',
		},
		{
			q: 'How long does it take to sell an inherited apartment building?',
			a: 'A typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing. A probate sale that needs court confirmation adds a step, and sorting out who has authority comes first, so ask your attorney for a timeline before you list.',
		},
		{
			q: 'Do I need an appraisal when I inherit an apartment building?',
			a: 'For tax purposes, a date-of-death value supports your basis, and a formal appraisal is the usual way to document it, so ask your CPA. A Broker Opinion of Value is not an appraisal, but it is a free, confidential way to see what buyers would likely pay. See [Broker Opinion of Value vs. appraisal](/insights/broker-opinion-of-value-vs-appraisal-apartment-building/).',
		},
		{
			q: 'Is there an estate tax in California?',
			a: 'California does not have its own estate or inheritance tax. The federal estate tax applies only to large estates: for people who die in 2026, the exemption is $15 million per person.',
		},
		{
			q: 'Can I sell an inherited apartment building with tenants in it?',
			a: 'Yes. Most Los Angeles apartment buildings sell with tenants in place. Leases and rent rules stay with the building, so the buyer steps into the owner’s position. See our guide to [selling with tenants under rent control](/insights/selling-la-apartment-building-with-tenants-rent-control/).',
		},
		{
			q: 'My parent died and left me an apartment building. What should I do?',
			a: 'Take a breath, then handle the urgent items: make sure the insurance is active, keep collecting rent into an account for the estate or trust, tell the tenants who to pay and who to call, and find the trust or will. Call a probate or trust attorney and a CPA before you sign anything or list the building. You do not have to decide whether to keep or sell in the first month.',
		},
		{
			q: 'Who collects the rent and pays the bills after the owner of an apartment building dies?',
			a: 'If the building was in a trust, the successor trustee generally takes over. If it was not, the court appoints an executor or administrator in probate, and that person manages the building until it is sold or distributed. Until then, rent should go into an account for the estate or trust, and the mortgage, insurance, property taxes, and repairs still have to be paid. Your attorney can tell you who has the authority to act.',
		},
		{
			q: 'What happens to the mortgage on an inherited apartment building?',
			a: 'The loan does not go away when the owner dies. Payments, taxes, and insurance have to stay current while the estate or trust decides what to do. Contact the lender, and ask your attorney whether the lender can require the loan to be paid off. If you sell, the loan is paid from the sale proceeds at closing.',
		},
		{
			q: 'Can I sell an inherited duplex, triplex, or fourplex?',
			a: 'Yes. Heirs, trustees, and executors sell small apartment buildings all the time. The same rules apply as for a larger building: who can sell depends on whether the property was in a trust or goes through probate, and the sale follows that legal timeline. See our guide to [selling a fourplex or small apartment building](/insights/selling-a-fourplex-or-small-apartment-building-in-los-angeles/).',
		},
		{
			q: 'Can I sell an inherited rental property before probate is finished?',
			a: 'Sometimes. In probate, the executor or administrator can sell once the court has given them the authority to do so, and with limited authority the sale usually goes to the court for confirmation. A trust sale usually does not need a court. Your probate attorney will tell you when the property can be listed and when it can close.',
		},
		{
			q: 'What is the stepped-up basis on an inherited apartment building?',
			a: 'It is the IRS rule that an heir’s tax basis in inherited property is generally its fair market value on the date of the owner’s death, not what the owner originally paid. It resets the starting point for figuring gain, which is why a sale soon after inheriting often produces little or no taxable gain. The previous owner’s depreciation history generally does not carry over. Ask your CPA how it applies, and keep documentation of the date-of-death value.',
		},
		{
			q: 'Do I owe capital gains tax or depreciation recapture on an inherited rental property?',
			a: 'Usually little or none if you sell soon after the date of death, because the basis steps up to market value at that date and the previous owner’s depreciation generally does not carry over. Gain can appear later if the building rises in value after the date of death, or if you depreciate it yourself while you keep it. See [capital gains and depreciation recapture](/insights/capital-gains-depreciation-recapture-selling-la-apartment-building/), and confirm with your CPA.',
		},
		{
			q: 'Does Proposition 19 or Proposition 58 let me keep my parent’s low property tax on an inherited apartment building?',
			a: 'Generally no. Proposition 19 limits the parent-child exclusion to a family home that is the principal residence of both the parent and the child, and to family farms, and the Board of Equalization says a rental property transferred between parents and children does not qualify. The older Proposition 58 exclusion for other real property, up to $1 million of value, was eliminated for transfers on or after February 16, 2021. Expect the building to be reassessed to market value.',
		},
		{
			q: 'Do I have to tell the county when the owner of a property dies?',
			a: 'Yes. A change in ownership statement for the death of a property owner (form BOE-502-D) is due to the county within 150 days of the date of death, and late filing can bring penalties. The executor or trustee normally files it, with the attorney’s help.',
		},
		{
			q: 'Can I raise the rent on tenants after I inherit an apartment building?',
			a: 'The owner’s death does not cancel the tenants’ leases or the city’s rent rules. In the City of Los Angeles, rent increases on a building covered by the Rent Stabilization Ordinance stay limited, and many other California buildings are covered by the statewide cap described in our [AB 1482 guide](/insights/ab-1482-rent-cap-2026/). Check the specifics with your attorney before sending any notice.',
		},
		{
			q: 'What if my brothers and sisters disagree about keeping or selling the inherited building?',
			a: 'It happens often. If the building is in a trust, the trustee follows the trust’s terms. If it goes through probate, the executor handles the sale under the court’s supervision. If heirs end up co-owners and cannot agree, a real estate or probate attorney can explain the options, which can include a buyout or a court-ordered sale. A neutral number from a free [Broker Opinion of Value](/contact/?intent=bov) gives everyone the same starting point.',
		},
		{
			q: 'How do I find out what my inherited apartment building is worth?',
			a: 'Start with a free, confidential [Broker Opinion of Value](/contact/?intent=bov), which shows what buyers would likely pay based on the rent roll, expenses, and recent comparable sales. For tax purposes you may also need a formal appraisal as of the date of death, so ask your CPA. See [how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/).',
		},
		{
			q: 'Should I sell or keep an inherited apartment building?',
			a: 'There is no single right answer. Ask who will manage the building and whether they know what it takes, whether the heirs agree, what the property tax will be after reassessment, what repairs are coming, and what the sale proceeds would do for the family compared with the building’s income. Our guide to [whether to sell an apartment building](/insights/should-i-sell-my-la-apartment-building/) walks through the questions.',
		},
		{
			q: 'Can I do a 1031 exchange on an inherited property?',
			a: 'Often there is little reason to, because the stepped-up basis already reduces the gain on a sale soon after the date of death. If the building has gained value since then, or you want to stay invested in real estate, ask your CPA whether an exchange fits your situation. See our page on [1031 exchanges](/1031-exchanges/).',
		},
		{
			q: 'How long does probate take in California when the estate includes an apartment building?',
			a: 'It varies and often takes many months, sometimes a year or more, depending on the court, creditor claim deadlines, and whether anyone contests. Your attorney can give a realistic timeline for your case. A building held in a living trust generally avoids probate.',
		},
		{
			q: 'Is rental income from an inherited building taxable?',
			a: 'Generally yes. Rent collected is income, first to the estate or trust and then to the heirs once it is distributed, with the building’s expenses deducted. Your CPA will set up the reporting and tell you which return applies.',
		},
		{
			q: 'Do I need a lawyer to sell an inherited apartment building?',
			a: 'In practice, yes. A probate or trust attorney confirms who has the authority to sell and handles any court steps, and a CPA covers the tax side. We work alongside them on pricing, marketing, buyers, and the closing timeline. See our page on [trust and estate sales](/trust-and-estate-sales/).',
		},
		{
			q: 'How do I sell an inherited apartment building quickly?',
			a: 'The legal side sets the pace more than the market. A trust sale can move once the trustee is ready, and a probate sale needs the court’s authority first. After that, a typical Los Angeles apartment sale takes about 2 to 3½ months from listing to closing. We can prepare the pricing and buyer list while the paperwork finishes. A quiet sale to a limited group of buyers is also an option, and our article on [selling off-market vs. listing openly](/insights/selling-an-apartment-building-off-market-vs-listing-it-in-los-angeles/) explains the tradeoffs.',
		},
	],
	'adu-laws-california-apartment-building-owners-2027': [
		{
			q: 'How many ADUs can I add to an apartment building in California?',
			a: 'On a lot with an existing multifamily building, a city has to allow up to eight detached ADUs, but not more than the number of units already on the lot. It also has to allow at least one ADU inside the building, and up to 25 percent of the existing units, if the space is not currently livable, such as a storage room, boiler room, attic, basement, or garage. The two routes can be combined.',
		},
		{
			q: 'Can I convert a garage or storage room in my apartment building into an ADU?',
			a: 'Yes, in most cases. California law requires cities to ministerially approve ADUs created from portions of an existing multifamily building that are not used as livable space, including storage rooms, boiler rooms, passageways, attics, basements, and garages, if each unit meets state building standards for dwellings. In a Los Angeles building covered by the RSO, LAHD says a tenant who loses a parking space or storage they had from the start of the tenancy is owed a rent reduction.',
		},
		{
			q: 'What does SB 1117 change for ADU fees?',
			a: 'Starting January 1, 2027, on a lot with up to two ADUs, impact fees on an ADU larger than 750 square feet are charged only on the area above 750 square feet. An ADU of 750 square feet or less already pays no impact fees. For lots with more than two ADUs, the earlier proportionate rule continues without the excess-only calculation. Connection fees and capacity charges are separate.',
		},
		{
			q: 'How long does a city have to approve an ADU permit?',
			a: 'When the lot already has a single-family or multifamily home, the city has to act on a complete application within 60 days. Approval is ministerial, so the city applies objective standards and does not hold a discretionary hearing. Different timing applies when the ADU is submitted with a permit for a new dwelling.',
		},
		{
			q: 'Does a new ADU in Los Angeles fall under rent control?',
			a: 'It depends on the existing building and how the ADU is created. LAHD says the RSO generally covers units built on or before October 1, 1978, and its ADU guidance gives examples for single-family homes. For an apartment building, ask the LAHD RSO Determinations Unit at (213) 928-9097 before you design. A unit that is not under the RSO may still be covered by the Just Cause Ordinance, which regulates evictions but not rent increases.',
		},
		{
			q: 'Does ADU potential add value when I sell an apartment building?',
			a: 'It can help, but buyers usually pay less for potential than for income they can see. A permitted, built, and rented unit is priced like other income. Potential on paper is an option the buyer has to verify for zoning, utilities, parking, tenants, cost, and timing. Approved plans, a fee estimate, and an RSO status answer make the potential easier to price. Our [guide to how buyers value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/) explains how risk and deferred work come off the price.',
		},
	],
	'sb-721-balcony-inspection-los-angeles-apartment-owners': [
		{
			q: 'What is SB 721, and does it apply to my apartment building in Los Angeles?',
			a: 'SB 721, now Section 17973 of the California Health and Safety Code, requires owners of buildings with three or more multifamily units to have their exterior elevated elements (balconies, decks, porches, stairways, walkways, and entry structures) inspected by a licensed professional. It applies if those elements are more than six feet above ground, are designed for people to use, and rely mainly on wood for structural support. Condominiums fall under a different law, SB 326.',
		},
		{
			q: 'What was the SB 721 balcony inspection deadline?',
			a: 'The first inspection had to be completed by January 1, 2026, and then by January 1 every six years after that, so the next is due by January 1, 2032. The deadline was originally January 1, 2025 and was extended. Because it has passed, an owner who has not inspected is late.',
		},
		{
			q: 'I missed the SB 721 inspection deadline. What happens now?',
			a: 'Hire a qualified inspector and schedule the inspection as soon as you can. If repairs are needed and are not completed within 180 days, the inspector must notify the local agency, and after a further 30 days an owner can face civil penalties of $100 to $500 per day and a lien on the building. Ask your attorney how Los Angeles is enforcing it for your building.',
		},
		{
			q: 'Who can do an SB 721 balcony inspection in California?',
			a: 'A licensed architect, a licensed civil or structural engineer, a building contractor with an “A,” “B,” or “C-5” license and five years of experience building multistory wood-frame buildings, or a certified building inspector or official. The inspector cannot be employed by the local jurisdiction, and the owner hires the inspector.',
		},
		{
			q: 'How much of my balconies and stairs does the inspector have to check?',
			a: 'At least 15% of each type of exterior elevated element, including the load-bearing parts and the waterproofing. The inspector must give you a written report within 45 days that says whether any element is an immediate threat to the occupants.',
		},
		{
			q: 'How long do I have to fix problems found in an SB 721 inspection?',
			a: 'An immediate threat has to be addressed right away, and keeping people off the balcony or stair until repairs are done counts as compliance. For other problems, you must apply for a repair permit within 120 days of receiving the report and then have 120 days after the permit is approved to finish, unless the local agency gives more time.',
		},
		{
			q: 'Do triplexes and fourplexes need balcony inspections?',
			a: 'Yes, if they have covered elements. The law applies to buildings with three or more multifamily dwelling units that have elevated, wood-supported balconies, decks, stairways, walkways, or entry structures more than six feet above ground.',
		},
		{
			q: 'Do I have to give the SB 721 inspection report to a buyer when I sell?',
			a: 'Yes. The law says inspection reports must be kept in the owner’s records for at least two inspection cycles and must be disclosed and delivered to the buyer at the time of any later sale. See our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
		},
		{
			q: 'Does SB 721 apply in Glendale, Pasadena, Santa Monica, or only in the City of Los Angeles?',
			a: 'It applies across California, because it is a state law (Health and Safety Code section 17973). A qualifying building in Glendale, Pasadena, Santa Monica, Long Beach, or unincorporated Los Angeles County has the same deadline and the same list of qualified inspectors as one in the City of Los Angeles. What differs is the local office that enforces it and how it wants reports sent, and the statute lets a city or county adopt stricter requirements. Call your city’s building department to ask how it handles SB 721.',
		},
		{
			q: 'Is there a new SB 721 deadline or a grace period after January 1, 2026?',
			a: 'The statute sets the first inspection for January 1, 2026 (moved from January 1, 2025 by AB 2579) and every six years after that, so the next is January 1, 2032. We did not find a general grace period in the statute. It also has timing exceptions for newer buildings, and your inspector can tell you whether yours qualifies. Ask your city whether it has adopted anything different.',
		},
		{
			q: 'Do I have to send my SB 721 inspection report to the city?',
			a: 'Not always, and it depends on the city. The statute requires the inspector to send a copy to both you and the local enforcement agency within 15 days if the report recommends immediate repairs or finds an immediate threat. Long Beach, for example, also wants reports that recommend non-emergency repairs and says reports with no hazard or repair findings do not need to be submitted. In the City of Los Angeles the Housing Department (LAHD) runs the E3 program for apartments. Ask your building department what it wants, and keep your own copy either way.',
		},
		{
			q: 'Do concrete or steel balconies, or ground-level patios, need an SB 721 inspection?',
			a: 'Generally no. The law covers a balcony, deck, porch, stairway, walkway, or entry structure only if it extends past the building’s exterior walls, has a walking surface more than six feet above the ground, is meant for people to use, and relies wholly or largely on wood or wood-based products for structural support. A ground-level patio, or an element supported mainly by steel or concrete, falls outside that definition. A mixed structure can be hard to call, so if you are not sure, ask a qualified inspector to confirm it in writing.',
		},
		{
			q: 'Do condos and HOAs follow SB 721 or SB 326?',
			a: 'Condominiums and other common interest developments are handled by SB 326. The SB 721 statute says it does not apply to a common interest development as defined in Civil Code section 4100. SB 326 has its own deadlines and inspection cycle, so confirm them with the association’s attorney and your city. If your building is a mix of rentals and condos, or was converted, talk to an attorney about which law covers it.',
		},
		{
			q: 'What does an SB 721 inspection report have to say, and how long do I keep it?',
			a: 'The inspector has to sign or stamp the report and deliver it to you or your agent within 45 days of finishing the inspection. It must include photographs, any test results, and a narrative that serves as a baseline for later inspections. It must also say whether any element is an immediate threat and whether access has to be blocked or emergency repairs, including shoring, are needed. Keep every report in the building’s permanent records for at least two inspection cycles.',
		},
		{
			q: 'Do I have to notify tenants before an SB 721 balcony inspection?',
			a: 'The SB 721 text we read has no tenant notice requirement. Entering a unit is covered by California’s landlord entry rules, which generally call for written notice, usually 24 hours, before a non-emergency visit, so give that notice if the inspector needs to get inside units or onto private balconies. If the inspector finds an immediate threat, keep people off that balcony or stair right away and tell your tenants why. Ask your attorney about the notice for your situation.',
		},
		{
			q: 'Who pays for SB 721 repairs, and can I raise rent to cover them?',
			a: 'The statute makes the owner responsible for complying, and the owner hires the inspector. The text we read does not say any of that cost can be passed to tenants or added to rent, and in a rent-controlled building what you can recover depends on local rent rules and the facts of the work. Talk to an attorney before you charge tenants or raise rent because of SB 721 work. For the current City limits, see our guide to the [2026 RSO rent rules](/insights/la-rso-rent-increase-rules-2026-apartment-owners/).',
		},
		{
			q: 'I am buying an apartment building. How do I check that it meets SB 721?',
			a: 'Ask the seller for the inspection report, the inspector’s license or certification, the permits and invoices for any repairs, and any letters from the city. The statute says inspection reports must be disclosed and delivered to the buyer at the time of sale. If there is no report, price the inspection and likely repairs into your offer. Our [due diligence checklist for buyers](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) shows where this fits.',
		},
	],
	'air-conditioning-law-los-angeles-apartment-owners-electrical-panel': [
		{
			q: 'Does Los Angeles County’s 82-degree rental rule apply to my building?',
			a: 'Only if the building is in an unincorporated area of Los Angeles County, or in a city that has adopted the county’s ordinance. It does not apply inside the county’s 88 incorporated cities, such as the City of Los Angeles, Long Beach, Pasadena, Glendale or Santa Monica, unless the city has adopted it, and we have not found one that has. Where it does apply, the landlord is responsible. Look up your address before you decide whether this is your problem.',
		},
		{
			q: 'Which areas are “unincorporated” Los Angeles County?',
			a: 'These are communities that are not part of any of the county’s 88 cities, so the County Board of Supervisors, not a city council, sets the local rules. About one million people live in them. Communities the county lists include East Los Angeles, Florence-Firestone, Hacienda Heights, Rowland Heights, Willowbrook, Walnut Park, Altadena, Marina del Rey, Castaic, Lennox, and View Park-Windsor Hills. Many have a mailing address that names a nearby city, so the address on your tax bill or mail does not settle it.',
		},
		{
			q: 'How do I check whether my building is in unincorporated Los Angeles County?',
			a: 'Use the county’s Jurisdiction Lookup tool, which the Department of Regional Planning links from its [unincorporated areas page](https://planning.lacounty.gov/unincorporated-los-angeles-county/). Enter the street address. The county itself notes that residents of unincorporated areas are often unsure which jurisdiction they belong to because their mailing address lists a nearby city, so go by the tool and not by the city in the address. If you are still unsure, ask the county or your attorney.',
		},
		{
			q: 'What is the 82-degree rule for rentals in Los Angeles County?',
			a: 'It is a county ordinance (Los Angeles County Code section 11.20.475) that requires every covered rental unit to be able to keep every habitable room at or below 82°F. The landlord must provide a safe, code-compliant way to do it, and the ordinance does not say the method has to be air conditioning. Enforcement starts January 1, 2027, or when the county approves the related fee if that is later, and complaints go to the county’s Department of Public Health. Small landlords have more time.',
		},
		{
			q: 'Do I have to install air conditioning in every apartment in Los Angeles?',
			a: 'No. We found no law in California or in the City of Los Angeles that requires an owner to install air conditioning in every unit. Los Angeles County has an 82°F maximum indoor temperature rule for rentals in unincorporated areas, and it lets the landlord choose how to meet it, starting with low-cost steps such as shading and fans. The county says that if those steps do not get a unit to 82°F, the landlord may be required to add mechanical cooling such as an air conditioner or heat pump. The City of Los Angeles passed a motion in February 2026 to adopt a similar standard, but we have not found an adopted city ordinance.',
		},
		{
			q: 'Is a landlord required to provide air conditioning in California?',
			a: 'Not under current state law. California’s SB 655 (2025) made it state policy that dwelling units should be able to maintain a safe maximum indoor temperature and told state agencies to consider it, including when writing regulations starting January 1, 2027, but it does not itself put a duty on a landlord. State building standards already set a minimum indoor temperature of 68°F for heat but no maximum.',
		},
		{
			q: 'When do I have to comply with the county’s 82-degree rule?',
			a: 'The tenant protections took effect in September 2025, so tenants in unincorporated areas can already add their own cooling. The landlord’s 82°F duty is enforced starting January 1, 2027, or when the county approves the related fee, whichever is later. The county has said it will take an education-first approach, and tenant complaints go to inspectors in its Rental Housing Habitability Program.',
		},
		{
			q: 'Are any rentals exempt from the 82-degree rule?',
			a: 'The county’s August 2025 board letter lists limited exceptions: owner-occupied units, short-term rentals covered by the county’s short-term rental rules, mobile homes and recreational vehicles and their parks, rental properties already subject to routine habitability inspections by another local, state or federal agency, and vacant properties. The age of the building and the number of units are not on that list, so a small or newer building is not automatically exempt. Confirm your situation with an attorney.',
		},
		{
			q: 'Do small landlords get more time?',
			a: 'Yes. A “small property landlord” only has to keep at least one habitable room at 82°F by January 1, 2027, and all habitable rooms by January 1, 2032. The county defines the term narrowly: for example, someone who controls one rental property of no more than 10 units, or up to three properties of 10 or fewer units combined, and not a corporation or an LLC with a corporate member. The ordinance relies on the county’s rent stabilization definition, so check it against how your ownership is structured.',
		},
		{
			q: 'Which rooms count, and how is the temperature measured?',
			a: 'The rule applies to “habitable rooms,” a term defined in county code section 11.20.090. In general those are rooms used for sleeping, living, cooking or eating, not bathrooms, closets, hallways, laundries or storage spaces. Temperature is measured three feet above the floor in the center of the room, and the standard is that the unit must be able to stay at or below 82°F.',
		},
		{
			q: 'What happens if a tenant complains in unincorporated Los Angeles County?',
			a: 'Complaints are assigned to inspectors in the county’s Rental Housing Habitability Program, which is run by Public Health. After a first complaint, the ordinance gives the property additional time to come into compliance before the usual inspection and enforcement steps apply, and the county has said it will start with education. Continued non-compliance can lead to inspections, notices of violation and administrative fines under the county code. We have not found a fine amount for this rule specifically. A landlord may not retaliate against or harass a tenant who uses these rights.',
		},
		{
			q: 'Is there a fee, and how much is it?',
			a: 'Yes. Every covered rental unit pays a fee through the county’s Rental Housing Habitability Program, and enforcement cannot begin until the county approves it. In August 2025 the county estimated the 82-degree rule would add about $7.77 per covered unit, but said the fee package was still in development and could change. Check the county’s current fee schedule.',
		},
		{
			q: 'Can I get more time if I cannot comply by January 1, 2027?',
			a: 'Possibly. An owner of an existing rental who cannot comply using portable or other non-mechanical cooling can apply in writing for an extension of up to two more years beyond January 1, 2027. The county has said this is meant for cases where retrofits are needed. Keep your electrical assessment and contractor quotes, because the application asks you to explain the delay.',
		},
		{
			q: 'Does the 82-degree rule apply to my building in the City of Los Angeles?',
			a: 'Not yet, as far as we can find. The County ordinance covers unincorporated areas only. The City Council unanimously passed a motion on February 17, 2026 directing the City to adopt a conforming 82°F standard and asking city departments to report back on how, but a motion is not an ordinance, and we have not found an adopted city ordinance as of December 2026. Ask the Los Angeles Housing Department for the current status.',
		},
		{
			q: 'Can my tenants install their own air conditioner?',
			a: 'Under the LA County rule, yes. Tenants may add a portable or window air conditioner or other non-mechanical cooling, such as blackout curtains or window film, if they give the landlord five calendar days of written notice (a portable electric fan does not need notice), follow the manufacturer’s safety guidelines, and do not alter the unit. They cannot be evicted, penalized, or charged extra for it, and a landlord cannot raise the rent because of it. Outside the county’s rule, check your lease and ask your attorney.',
		},
		{
			q: 'Can I raise rent to pay for air conditioning or panel upgrades?',
			a: 'Not for a portable cooling device. Under the county rule, its cost cannot be passed through to tenants in fully covered rent-stabilized units. For retrofits you pay for yourself, the county’s rent stabilization program lets a landlord apply to its Department of Consumer and Business Affairs to pass through part of the cost, which the county has described as 50% of capital improvement costs spread over time, and the rent increase caps still apply. A property outside that program, such as one in the City of Los Angeles, follows its own rent rules. Talk to an attorney before assuming you can pass anything through.',
		},
		{
			q: 'What should I do before January 1, 2027 if my building is in unincorporated Los Angeles County?',
			a: 'Confirm the building’s jurisdiction first. Then walk each unit and list its habitable rooms, and try low-cost passive measures such as cool roof coatings, window shades or film, awnings and ceiling fans. If a unit may need mechanical cooling, get a written electrical assessment from a licensed electrician before you buy equipment. Budget for the county fee, and keep notices, photos and quotes in case you need to request an extension.',
		},
		{
			q: 'Is there free help or money for complying?',
			a: 'The county runs a website called [Cool and Healthy Homes](https://coolhealthyhomes.org/property-owners) with guidance for owners and a [financing page](https://coolhealthyhomes.org/financing). The county has also said the Clean Power Alliance energy team offers free expert help on electrical upgrades, cooling strategies and rebates to landlords and tenants in unincorporated areas, and that low-income CARE and FERA customers are eligible for a discounted energy-efficient air conditioner. Programs change, so confirm what is open now.',
		},
		{
			q: 'Does this rule affect buying or selling an apartment building?',
			a: 'If the building is in an unincorporated area, expect buyers to ask whether each unit can reach 82°F, what the county fee costs, whether any complaint or extension is on file, and what the electrical panels can handle. A building in the City of Los Angeles has no county rule today, but buyers still look closely at panels and cooling. See our [step-by-step guide to selling](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
		},
		{
			q: 'Will adding air conditioning mean I need a new electrical sub panel?',
			a: 'Not always, but in older buildings it often comes up. A mini-split and many larger units need a dedicated circuit, so the question is whether the main service has capacity, whether the panel feeding the unit has room and open breaker spaces, and what condition the panel and wiring are in. A licensed electrician can answer with a load calculation. The county’s rule does not require electrical upgrades, but it strongly recommends that units can safely support cooling devices.',
		},
		{
			q: 'Do I need a permit to add a mini-split or replace a sub panel in an apartment?',
			a: 'Generally yes in the City of Los Angeles: replacing a panel or adding circuits typically takes an electrical permit from the Los Angeles Department of Building and Safety (LADBS), and a mini-split may need a mechanical permit as well. In unincorporated areas, permits come from county agencies rather than LADBS. Confirm the permits for your project with the right agency or your licensed contractor before work starts.',
		},
		{
			q: 'Who pays the electric bill if the apartment has air conditioning?',
			a: 'It depends on the meter. If each unit has its own meter, the tenant who runs the air conditioner pays. If the building is on a house meter, cooling you provide adds to your cost. The county’s landlord guidance does not say who pays for electricity used by tenant-installed units, so ask your attorney about your lease and your situation.',
		},
		{
			q: 'What is a Federal Pacific or Zinsco electrical panel, and should I worry?',
			a: 'These are older panel brands that inspectors often flag because their breakers may not trip when they should. They are common in older apartment buildings. We are not engineers, so have a licensed electrician inspect the panel, and ask your insurance agent whether the panel type affects your coverage. Buyers and their inspectors also look closely at them.',
		},
	],
	'measure-ula-price-line-la-apartment-sales-what-to-change': [
		{
			q: 'Do LA apartment sales really bunch just under the Measure ULA line?',
			a: 'In the 12 months from July 2025 to June 2026, CoStar recorded 17 City of Los Angeles apartment sales (5+ units) at about $5.1 million to $5.3 million, just under the $5.3 million line, and none at $5.3 million to about $5.52 million, just over it. In the rest of LA County, where ULA does not apply, the same ranges had 10 and 7. It is a pattern, not proof: one year, small counts.',
		},
		{
			q: 'Is Measure ULA charged on profit or on the whole sale price?',
			a: 'On the whole sale price. The City’s Office of Finance says the tax is calculated on the value of the property interest conveyed, so an owner who sells at a loss still owes it. For example, a sale at $7,000,000 after a $10,000,000 purchase owes about $280,000 in ULA tax, at the 4% rate.',
		},
		{
			q: 'Why do you recommend repealing Measure ULA, or taxing only the gain?',
			a: 'It is Troy Lucero’s opinion, not legal or tax advice. A large tax on the whole price discourages sales, and each sale that does not happen is a Proposition 13 reassessment that does not happen. If the tax stays, he would charge it on the gain, not the price, so an owner with a loss would not owe it.',
		},
		{
			q: 'How do I find out what I would keep after Measure ULA?',
			a: 'Use our [Measure ULA calculator](/measure-ula-calculator/) for transfer taxes and net proceeds at any price, and request a free [Broker Opinion of Value](/contact/?intent=bov) to see the numbers on your actual building.',
		},
	],
	'measure-ula-hold-or-sell-la-apartment-building': [
		{
			q: 'Does Measure ULA make it better to hold my apartment building instead of selling?',
			a: 'Not by itself. The tax is owed whenever you sell above the first threshold, so holding does not remove it. It affects when and at what price you sell more than whether you sell. Decide on your goals, then model the tax in our [Measure ULA calculator](/measure-ula-calculator/).',
		},
		{
			q: 'Is Measure ULA charged on my profit or on the sale price?',
			a: 'On the sale price. The City charges it on the value of the property sold, so it applies whether you made a large gain or none. For closings after June 30, 2026, the rate is 0% at or below $5.4 million, 4% above $5.4 million and under $10.9 million, and 5.5% at $10.9 million or more.',
		},
		{
			q: 'How much is the Measure ULA tax on a $6 million apartment building?',
			a: 'The ULA tax is $240,000, which is 4% of $6,000,000. With the City’s regular transfer tax of 0.45% ($27,000) and the LA County tax of $1.10 per $1,000 ($6,600), transfer taxes total $273,600. These figures are before commissions and income taxes.',
		},
		{
			q: 'Can I wait for Measure ULA to be repealed or changed?',
			a: 'You can, but a decision that depends on a rule change that has not happened is a risk. The rates and thresholds in this article are the current rules. Confirm them with the City of Los Angeles Office of Finance before you price a building near a line.',
		},
		{
			q: 'Does a 1031 exchange avoid Measure ULA?',
			a: 'No. A 1031 exchange can defer your capital gains tax, but it does not exempt a sale from Measure ULA. See our [1031 exchange guide](/1031-exchanges/) for what an exchange does cover.',
		},
		{
			q: 'How do I find out what I would keep after Measure ULA at different prices?',
			a: 'Use our [Measure ULA calculator](/measure-ula-calculator/) for transfer taxes and net proceeds at any price, and request a free [Broker Opinion of Value](/contact/?intent=bov) to see the numbers on your actual building.',
		},
	],
	'sb-1365-emergency-rent-cap-la-apartment-owners': [
		{
			q: 'What is SB 1365?',
			a: 'A California law signed on September 30, 2026 that amends the state’s price gouging statute, Penal Code section 396. It applies the 10% emergency rent cap to rental housing regardless of the length of the lease, and it turns the old exceptions into defenses the landlord must prove.',
		},
		{
			q: 'When does SB 1365 take effect?',
			a: 'January 1, 2027. It is a regular, non-urgency statute. Ask your attorney how it applies if an emergency is already in effect when it begins.',
		},
		{
			q: 'How long does the emergency rent cap last?',
			a: 'For 30 days after a state or local emergency is proclaimed or declared, or any longer period the proclamation is extended. Local officials can extend the limit in steps of up to 30 days each.',
		},
		{
			q: 'Does SB 1365 replace Los Angeles rent control or AB 1482?',
			a: 'No. The statute says it does not authorize a landlord to charge more than a local rent control ordinance allows. Rent-stabilized buildings stay under the City’s limit, and newer buildings stay under the [AB 1482 cap](/insights/ab-1482-rent-cap-2026/).',
		},
		{
			q: 'What can I use as a defense if I raised rent more than 10% during an emergency?',
			a: 'Two are listed: the tenant contractually agreed to the increase before the emergency was proclaimed, or the increase is directly attributable to repairs or additions beyond normal maintenance incurred in the prior year, if the unit was rented or offered for rent at the time or the intent to offer it within six months already existed. You would have to prove the facts.',
		},
		{
			q: 'What are the penalties for violating the emergency rent cap?',
			a: 'A violation is a misdemeanor punishable by up to a year in county jail, a fine of up to $10,000, or both, and it is also treated as an unlawful business practice. Talk to an attorney before raising rent by more than 10% during a declared emergency.',
		},
	],
	'ab-628-stove-refrigerator-law-la-apartment-owners': [
		{
			q: 'Do California landlords have to provide a stove and refrigerator?',
			a: 'Yes, for leases entered into, amended, or extended on or after January 1, 2026. AB 628 added a working stove and a working refrigerator to the list of things a rental unit must have to be tenantable. Some housing types are exempt.',
		},
		{
			q: 'Can a tenant bring their own refrigerator under AB 628?',
			a: 'Yes, with conditions. The landlord and tenant must agree when the lease is signed, the lease must include the statement the law prescribes, and the tenant can give 30 days’ written notice to have the landlord install one. A landlord cannot require a tenant to bring a refrigerator. There is no similar option for stoves.',
		},
		{
			q: 'What happens if a stove or refrigerator is recalled?',
			a: 'The landlord must repair or replace it within 30 days of receiving notice of the recall. A recalled appliance is treated as not safe for cooking or storing food. You can check models against the [CPSC recall database](https://www.cpsc.gov/Recalls).',
		},
		{
			q: 'Which rental units are exempt from AB 628?',
			a: 'Permanent supportive housing, single-room occupancy units, units in a residential hotel, and dwelling units in a facility with shared or communal kitchens, including assisted living facilities.',
		},
		{
			q: 'What is the penalty if my rental unit has no stove or refrigerator?',
			a: 'AB 628 sets no separate fine. A unit that substantially lacks a working stove or refrigerator is treated as untenantable, which gives the tenant the remedies California law already provides for untenantable housing.',
		},
		{
			q: 'Should I check my appliances before selling my apartment building?',
			a: 'Yes. Buyers walk the units, and missing, old, or tenant-owned appliances can lead to price credits. List each unit’s stove and refrigerator, look up recalls, replace what is broken, and keep the required lease language on file. See our [guide to selling step by step](/insights/how-to-sell-an-apartment-building-in-los-angeles-step-by-step/).',
		},
	],
	'la-rso-rent-increase-rules-2026-apartment-owners': [
		{
			q: 'What is the LA RSO rent increase for 2026?',
			a: 'For City of Los Angeles rent-stabilized units, the allowable annual increase is 3% for July 1, 2026 through June 30, 2027. It was also 3% from July 1, 2025 through June 30, 2026. LAHD notes the current figure applies unless the City Council changes it.',
		},
		{
			q: 'What was the LA rent increase for 2025?',
			a: 'LAHD’s bulletin shows 4% from July 1, 2024 through June 30, 2025, and 3% from July 1, 2025 through June 30, 2026.',
		},
		{
			q: 'What will the RSO rent increase be after June 30, 2027?',
			a: 'LAHD has not published that figure yet. Under the formula that took effect February 2, 2026, the annual increase is based on 90% of the average CPI, with a minimum of 1% and a maximum of 4%.',
		},
		{
			q: 'How often can I raise rent on an RSO unit?',
			a: 'Once every 12 months, by the allowable annual percentage.',
		},
		{
			q: 'I did not raise the rent last year. Can I raise it 6% this year?',
			a: 'No. LAHD’s bulletin states that the annual increase is not cumulative or retroactive, so a skipped year cannot be added to a later increase.',
		},
		{
			q: 'How much notice do I have to give for a rent increase?',
			a: 'State law requires at least 30 days’ written notice for a rent increase of less than 10%, and 90 days for an increase of more than 10% within a 12-month period.',
		},
		{
			q: 'Can I still add an extra percentage for utilities on an RSO unit?',
			a: 'No. Beginning February 2, 2026, a landlord can no longer include any additional percentage increase for utilities in the annual rent increase.',
		},
		{
			q: 'Can I increase the security deposit when I raise the rent?',
			a: 'LAHD’s bulletin allows the security deposit to be increased by the same percentage at the same time as the annual increase. State limits on security deposit amounts still apply.',
		},
		{
			q: 'Which Los Angeles buildings are covered by the RSO?',
			a: 'Generally, rental properties in the City of Los Angeles first built on or before October 1, 1978, plus certain replacement units. Check an address on the City’s ZIMAS map under the Housing tab.',
		},
		{
			q: 'What is the rent increase limit in unincorporated Los Angeles County?',
			a: 'For July 1, 2026 through June 30, 2027, the County lists 1.919% for general rent-stabilized units, 2.919% for qualifying small property landlords and 3.919% for qualifying luxury units. These apply to covered units in unincorporated areas, not in the City of Los Angeles.',
		},
		{
			q: 'Can I charge market rent after a tenant moves out?',
			a: 'Usually, yes, for example when the tenant left voluntarily or was evicted for not paying the legal rent. There are exceptions, such as after an owner move-in eviction, when the rent for the next tenant must stay the same.' + ' ' + RENT_EMERGENCY_SHORT,
		},
		{
			q: 'Do I have to register an RSO unit before raising the rent?',
			a: 'LAHD says that, unless a unit is exempt from registration, a landlord cannot legally collect rent unless the annual registration fees are paid. Make sure registration is current before you serve an increase.',
		},
		{
			q: 'How do I check whether a Los Angeles building is covered by the RSO?',
			a: 'Enter the address in the City’s [ZIMAS map](https://zimas.lacity.org/) and look under the Housing tab, where the Rent Stabilization Ordinance (RSO) field shows Yes or No. LAHD’s [RSO property search page](https://housing.lacity.gov/rental-property-owners/rso-property-search) explains that Yes means at least one unit at the property is covered, so a building can show Yes even when only some of its units are. LAHD also notes that rent is not regulated on a condominium or townhome for tenancies that began after December 31, 1995. Call LAHD at (866) 557-7368 about any unit you are unsure of.',
		},
		{
			q: 'What is LAHD, and where do I check the current RSO rent increase?',
			a: 'LAHD is the Los Angeles Housing Department, the City agency that administers the Rent Stabilization Ordinance, annual registration and the yearly increase. Its [RSO Rent Increase Calculator page](https://housing.lacity.gov/rso-rent-increase-calculator) shows the current 3% and adds the monthly registration and code enforcement surcharges, and its [Allowable Rent Increase Bulletin](https://housing.lacity.gov/wp-content/uploads/2022/01/Allowable-Rent-Increase-Bulletin-English.pdf) lists past years. For a question about your own building, call (866) 557-7368 or email lahd.publicinfo@lacity.org.',
		},
		{
			q: 'Is the Los Angeles County rent increase limit the same as the City RSO limit?',
			a: 'No. The 3% figure is for RSO units inside the City of Los Angeles. Covered units in unincorporated LA County follow the County’s own ordinance, which allows 1.919% for most units (2.919% for qualifying small property landlords) from July 1, 2026 through June 30, 2027, and other cities such as Santa Monica, Pasadena and West Hollywood have their own rules. A Los Angeles mailing address does not tell you which applies, so see our guide to [LA County vs. City of LA rent limits](/insights/la-city-vs-la-county-rent-increase-limits/) or call the County at (800) 593-8222.',
		},
		{
			q: 'What does an RSO rent increase notice have to include?',
			a: 'It must be in writing and given with at least 30 days’ notice for an increase of less than 10%, or 90 days for an increase of more than 10% within 12 months, as LAHD’s bulletin states. LAHD’s regulations also say the landlord must give the tenant an explanation of the percentage and the effective dates, and the City code says a landlord cannot demand or accept rent without first serving the tenant a valid registration certificate. Serve the notice the way state law requires, keep proof of service, and talk to an attorney if you are unsure.',
		},
		{
			q: 'When is an RSO owner not allowed to raise the rent?',
			a: 'Under the City’s annual increase rule in LAMC 151.06 D, as updated by Ordinance 188795, no increase can take effect within 12 months of the last one. An increase also cannot be imposed while a unit has an uncorrected notice of noncompliance sent to the Franchise Tax Board, an uncorrected rent reduction notice or placement in the City’s Rent Escrow Account Program, or an uncorrected problem behind a criminal conviction for ignoring a building, fire or public health order. Check the unit’s status with LAHD before you serve a notice, and talk to an attorney if any of these may apply.',
		},
		{
			q: 'What are the annual RSO registration fees, and when are they due?',
			a: 'LAHD bills each RSO unit every year, $38.75 for the RSO and $67.94 for the Systematic Code Enforcement Program (SCEP), due in January. The fees are delinquent after the last day of February, when they rise to $58.13 and $135.88 per unit, and the rent registry information is also due by then. A new owner has 45 days to register the property. Half of each fee can be passed on to the tenant as $1.61 and $2.83 a month, with proper written notice and only after the units are registered.',
		},
		{
			q: 'Can I raise the rent when a new tenant moves into an RSO unit?',
			a: 'It depends on who moves in. Since February 2, 2026, no increase is allowed for an added dependent, but LAHD’s bulletin still allows 10% for each additional tenant who is not a dependent, and the security deposit may rise 10% too. The landlord must notify the tenants of that increase within 60 days of learning about the new tenant, and the rent must come down when that person moves out. The landlord may approve or disapprove a prospective tenant, as long as approval is not unreasonably withheld.',
		},
		{
			q: 'What happens if an owner charges more than the allowed RSO increase?',
			a: 'LAHD takes complaints about illegal rent increases on RSO units. The Rent Adjustment Commission’s regulations also say that under LAMC 151.11.A a tenant may refuse to pay rent above the maximum adjusted rent, and that this is a defense in an eviction or collection case. Confirm the percentage and effective date with LAHD before you serve a notice, and talk to an attorney if an increase has already gone out incorrectly.',
		},
	],
	'la-apartment-building-due-diligence-checklist-for-buyers': [
		{
			q: 'What is due diligence when buying an apartment building?',
			a: 'It is the period after your offer is accepted when you inspect the building and verify the seller’s records before your deposit becomes non-refundable. The length of the period, the deposit, and your right to cancel are negotiated in the purchase agreement.',
		},
		{
			q: 'How do I verify the rent roll on an apartment building?',
			a: 'Compare it three ways: against the leases, against tenant estoppels in which each tenant confirms their rent, deposit, and lease dates, and against the seller’s bank deposits for the last several months. Also ask for two to three years of income and expenses.',
		},
		{
			q: 'How do I find out if an LA apartment building is rent controlled?',
			a: 'Buildings in the City of Los Angeles with a certificate of occupancy issued on or before October 1, 1978 are generally covered by the Rent Stabilization Ordinance. Look up the address on the City’s ZIMAS site, or call the Housing Department at (866) 557-7368. Other cities, such as Santa Monica, have their own rules.',
		},
		{
			q: 'What inspections should I order on an older LA apartment building?',
			a: 'A licensed general inspector, plus specialists as needed: a plumber to scope the lines, an electrician for the panels, a roofer, and a structural engineer where the building has soft-story or balcony concerns. Ask for the SB 721 balcony report and proof of any seismic retrofit.',
		},
		{
			q: 'Will my property taxes change when I buy an apartment building in California?',
			a: 'Yes. A purchase triggers a reassessment at the purchase price. Proposition 13 sets the base rate at 1%, and voter-approved assessments and direct charges are added, so the seller’s current bill tells you very little about yours.',
		},
		{
			q: 'What are the biggest red flags during due diligence?',
			a: 'Rents the leases or tenants contradict, expenses that look too low, no record of RSO registration, rented units missing from the City’s records, deferred maintenance the inspector rates worse than the seller does, and a seller who resists estoppels or unit access.',
		},
	],
	'financing-an-apartment-building-in-los-angeles': [
		{
			q: 'How do I get a loan to buy an apartment building in Los Angeles?',
			a: 'Talk to two or three lenders before you make offers. Buildings with up to four units can generally be financed with residential mortgages, and buildings with five or more units need commercial loans. Agency programs, banks, credit unions, and bridge lenders are the main sources, and each lender’s quote should be compared on rate, leverage, coverage, prepayment, and recourse.',
		},
		{
			q: 'What is a DSCR, and what do lenders require?',
			a: 'The debt service coverage ratio is the building’s net operating income divided by the year’s loan payments. Lenders set a minimum, often somewhere around 1.2 to 1.35 times, and it varies by lender and loan. Ask your lender for the current figure.',
		},
		{
			q: 'How much can I borrow on an apartment building?',
			a: 'It depends on the lowest of the lender’s tests: a percentage of the building’s appraised value, and the loan that the net operating income can support at the minimum debt service coverage. The lender’s appraisal and your borrower profile also matter.',
		},
		{
			q: 'Can borrowing make my return on an apartment building worse?',
			a: 'Yes, when the loan’s rate is higher than the building’s cap rate. In our illustration, a 6.0% cap rate building financed at 6.5% returned about 3.1% on the buyer’s cash, compared with 6.0% all cash. The same loan at 5.0% returned about 5.2%.',
		},
		{
			q: 'Do lenders give credit for below-market rents in a rent-controlled building?',
			a: 'No. Lenders underwrite the rents in place, and they use their own assumptions for vacancy, expenses, and reserves. Under rent control the owner generally cannot raise rents to market while tenants remain.',
		},
		{
			q: 'What if I am buying with a 1031 exchange?',
			a: 'Your loan has to close inside the exchange timeline: 45 days to identify a replacement property and 180 days to close, or less if your tax return is due first and you do not extend it. Speak to a lender before you identify a property. See our [1031 exchange guide](/1031-exchanges/).',
		},
		{
			q: 'What is the difference between a loan on a 4-unit building and a loan on a 5-unit building?',
			a: 'Federal consumer-lending rules define a “dwelling” as a residential structure with one to four units, and buildings in that range can generally be financed with residential mortgages that lean on your income and credit. At five units the loan is a commercial loan that is underwritten mainly on the building’s income, so lenders focus on net operating income and debt service coverage. If you are shopping on the line between four and five units, expect a different kind of lender, different paperwork, and a different timeline. See our guide to [how to value an apartment building](/insights/how-to-value-an-apartment-building-in-los-angeles/).',
		},
		{
			q: 'How much down payment do I need to buy an apartment building?',
			a: 'It depends on the loan. Freddie Mac’s Conventional Small program, for buildings of 5 to 50 units, publishes a maximum loan-to-value of 75% to 80% on amortizing loans depending on the term, and 65% to 70% on full-term interest-only loans, which points to a down payment of roughly 20% to 35% before closing costs and reserves. For a 1 to 4 unit building you will live in, HUD says FHA’s basic loan program offers approximately 96.5% financing, so small owner-occupied buildings can need far less cash. A lender’s appraisal and your finances can lower the loan, so talk to a lender for a current quote.',
		},
		{
			q: 'Who are the main apartment lenders, and how do I find one in Los Angeles or Glendale?',
			a: 'Apartment loans come from agency-approved lenders, banks, credit unions, and short-term bridge lenders. Freddie Mac delivers its multifamily loans through a network of approved lenders and lists them for borrowers on its multifamily site, and Fannie Mae also delivers through approved lenders. Banks and credit unions are worth a call too, because some keep their loans on their own books. Loan programs do not change at a city line, so the same options apply to a building in Los Angeles, Glendale, or Pasadena, although local rent and transfer-tax rules affect the building’s income and your closing costs. Ask two or three lenders for quotes on the kind of building you want.',
		},
		{
			q: 'What are Fannie Mae and Freddie Mac small apartment loans?',
			a: 'They are agency loan programs delivered through approved lenders for smaller apartment buildings. Freddie Mac’s Conventional Small product, launched in April 2026 to replace its Small Balance Loan program, is generally for loans of $2 million to $10 million on predominantly market-rate buildings of 5 to 50 units, with terms of 5 to 15 years, up to 30 years of amortization, a minimum amortizing coverage ratio of 1.25x, and recourse limited to standard carve-outs. Fannie Mae also buys small apartment loans through its own approved lenders, so ask each lender which program fits your building. Terms change without notice, so ask a lender for the current limits.',
		},
		{
			q: 'How does a construction loan for a 5-unit building work, and how much can I borrow?',
			a: 'There is no fixed amount. A construction lender sizes the loan against the project’s cost or its appraised value, and the money is released in stages as work is completed. The federal supervisory guideline for banks puts the loan-to-value limit for multifamily construction at 80%, and a bank’s own limit should not be higher, so you should expect to put in the rest. The lender will also review your budget, plans, and experience. Ask for a quote based on your actual budget and plans, and talk to a lender, attorney or CPA before you commit.',
		},
		{
			q: 'What is the difference between a bridge loan and a permanent loan on an apartment building?',
			a: 'A permanent loan is a longer-term loan for a stable building, such as the 5- to 15-year fixed-rate terms on Freddie Mac’s Conventional Small product. Agency and bank permanent loans generally favor buildings with steady rents and occupancy, so a building that is partly vacant or needs renovation often starts with a short-term bridge loan and a plan to refinance once rents and occupancy are steady. Bridge loans often cost more, and your plan should still work if the refinance takes longer or appraises lower than you expect.',
		},
		{
			q: 'Can I take over the seller’s loan when I buy an apartment building?',
			a: 'Sometimes. Some commercial loans, especially non-recourse ones, allow a buyer to assume them if the lender approves the new borrower’s finances and experience. Whether a particular loan can be assumed, and what it costs, depends on its loan documents, so ask the seller for the loan terms and the lender’s assumption process early. In the City of Los Angeles, our [Measure ULA guide](/insights/measure-ula-2026-thresholds-selling-la-apartment-building/) explains that the tax applies to the full price of the sale, so assuming a loan does not lower it.',
		},
		{
			q: 'What documents will an apartment lender ask for?',
			a: 'Lenders typically ask for the building’s rent roll, leases, operating statements, and tax and insurance bills, plus your personal financial statement, tax returns, and information about the entity that will own the building. Freddie Mac’s Conventional Small program, for example, requires the borrower to be a single purpose entity such as an LLC or a limited partnership. The lender will also order its own appraisal and third-party reports. Each lender has its own list, so ask early, and see our [due diligence checklist](/insights/la-apartment-building-due-diligence-checklist-for-buyers/) for what to review while the loan is underwritten.',
		},
	],
	'how-to-analyze-an-la-apartment-building-cap-rate-cash-on-cash-grm': [
		{
			q: 'How do I calculate the cap rate on an apartment building?',
			a: 'Divide the net operating income by the price. If the building earns $144,000 of NOI and sells for $2,400,000, the cap rate is 6.0%. Flip it around to value a building: NOI divided by the cap rate.',
		},
		{
			q: 'What is net operating income (NOI)?',
			a: 'The rent the building collects in a year, minus operating expenses such as property tax, insurance, utilities, repairs, management, and a vacancy allowance. It does not subtract loan payments or income taxes.',
		},
		{
			q: 'What is the gross rent multiplier (GRM)?',
			a: 'The price divided by the year’s gross rent. A $2,400,000 building with $240,000 of rent has a GRM of 10.0. It is a quick check that ignores expenses, so it can mislead when two buildings cost different amounts to run.',
		},
		{
			q: 'What is cash-on-cash return?',
			a: 'The year’s cash flow after loan payments, divided by the cash you invested. In our example, about $25,700 of cash flow on $840,000 of equity is a return of about 3.1%.',
		},
		{
			q: 'How does rent control change how I should analyze a building?',
			a: 'Price the building on the rents in place. In a rent-stabilized building the City’s published annual increase is 3%, and units reach market rent only when tenants leave, so below-market rents are upside you cannot count on. See our guide to the [City’s RSO changes](/insights/la-rso-rent-increase-rules-2026-apartment-owners/).',
		},
		{
			q: 'What expense ratio should I assume for an LA apartment building?',
			a: 'Our free property value calculator assumes 37% to 47% of rent for buildings built before 1935, 37% to 42% for other rent-controlled buildings, and 32% to 36% for buildings built in 1978 or later. Use the building’s actual bills whenever you have them.',
		},
	],
	'mistakes-buying-an-apartment-building-in-los-angeles': [
		{
			q: 'What are the most common mistakes when buying an apartment building?',
			a: 'Underwriting rents a rent-controlled building cannot charge, trusting the seller’s rent roll and expenses, underestimating deferred maintenance and compliance, forgetting the property tax reassessment, and borrowing at a rate above the cap rate.',
		},
		{
			q: 'Can I raise rents to market after I buy a rent-controlled building?',
			a: 'Generally not while tenants remain. Under the Rent Stabilization Ordinance the allowable annual increase is limited, and units reach market rent only when they turn over. Underwrite the rents in place.',
		},
		{
			q: 'Why do buyers need to think about the exit when they buy?',
			a: 'Because the cost of selling is part of the return. If a future sale could land above $5.4 million inside the City of Los Angeles, the Measure ULA tax applies to the whole price. See our [Measure ULA calculator](/measure-ula-calculator/).',
		},
		{
			q: 'What team do I need to buy an apartment building?',
			a: 'A real estate attorney, a licensed inspector, a CPA, a lender, and a broker who knows the neighborhood. We represent buyers as well as sellers, so [contact us](/contact/) if you are looking at a building.',
		},
	],
};
