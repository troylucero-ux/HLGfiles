// Figures for the live market report page (src/pages/market-report/index.astro) and the homepage snapshot that do not come from our own sales data.
// Treasury figures are the U.S. Department of the Treasury's Daily Treasury Par Yield Curve Rates for the 10-year maturity: November
// 2 to 30 read from home.treasury.gov (19 trading days, last close November 30); January to October are carried over from the October
// report, where they were cross-checked against the Federal Reserve Bank of St. Louis FRED series DGS10.
// CoStar figures are still the ones from CoStar's "Los Angeles Multi-Family Market Report" dated 10/30/2026, paraphrased, not reproduced.
// The page labels them with that report date. When a newer CoStar report PDF arrives, replace COSTAR_LATEST (and reportDate) below.
// The October article keeps reading src/data/marketReportOct2026Context.ts, which stays frozen.

export const TREASURY = {
	asOf: '2026-11-30',
	close: 4.93, // November 30, the last trading day of the month
	priorClose: 4.94, // October 30
	novemberFirstClose: 4.91, // November 2
	novemberHigh: 5.15, // November 13
	novemberLow: 4.84, // November 5
	februaryLow: 3.97, // the lowest close of 2026 so far, at the end of February
	monthlyAverage: { 1: 4.21, 2: 4.13, 3: 4.25, 4: 4.32, 5: 4.48, 6: 4.47, 7: 4.6, 8: 4.68, 9: 4.99, 10: 5.13, 11: 4.97 } as Record<number, number>,
} as const;

export const COSTAR_LATEST = {
	reportDate: 'October 30, 2026',
	vacancy: 5.5,
	nationalVacancy: 7.9,
	vacancyFourFiveStar: 9.4,
	vacancyThreeStar: 5.4,
	vacancyOneTwoStar: 4.6,
	askingRentGrowth12Mo: 0.4,
	deliveredUnits12Mo: 9378,
	absorbedUnits12Mo: 7792,
	underConstructionUnits: 17712,
	salesVolume12MoBillions: 8.0,
	priorSalesVolume12MoBillions: 8.1,
	pricePerUnit: 340000,
	pricePerUnitPeak2021: 430000,
	institutionalSellerSharePct: 8,
	institutionalSellerShareBeforeUlaPct: 13,
	institutionalBuyerSharePct: 13,
	institutionalBuyerShareBeforeUlaPct: 16,
	vacancySantaMonica: 8.1,
	vacancyDowntown: 9.5,
	vacancySouthLa: 3.5,
	vacancySoutheastLa: 3.6,
} as const;
