// Names, headings and rent-rule labels for each submarket market report (see submarketReport<Area>.ts for the numbers).
// The template (src/pages/insights/[slug].astro) matches article section headings against these, and the chart component
// (src/components/SubmarketReportCharts.astro) reads the labels, so each area describes its own rent rules correctly:
// the City of Los Angeles areas split at 1978, Santa Monica at 1979 and Pasadena at 1995.

// The last day of sales in the submarket reports. Shown on each neighborhood page next to the link to its report, so visitors can see
// how current it is. Update these two when the monthly data is refreshed (the report data files carry the same date as asOf).
export const REPORT_THROUGH = 'November 30, 2026';
export const REPORT_THROUGH_SHORT = 'Nov. 30';

export type ReportArea = 'koreatown' | 'hollywood' | 'west-la' | 'south-la' | 'north-hollywood' | 'van-nuys' | 'santa-monica' | 'pasadena';

export interface ReportAreaInfo {
	name: string;
	groupsHeading: string; // heading of the rent control section, which shows the groups chart
	source: string; // where the data covers, for the "Source:" lines
	cut: number; // buildings built before this year are in the rent-control group
	rentCard: { title: string; sub: string };
	abCard: { title: string; sub: string };
	legendRent: string;
	legendAb: string;
	rentShort: string; // short label for table rows
	abShort: string;
	medianLabel: string;
	cutNote: string; // sentence under the rent control cards
}

const LA_RULES = {
	cut: 1978,
	rentCard: { title: 'Rent control (RSO)', sub: 'Built before 1978' },
	abCard: { title: 'AB 1482', sub: 'Built 1978 or later' },
	legendRent: 'Rent-controlled (built before 1978)',
	legendAb: 'AB 1482 (built 1978 or later)',
	rentShort: 'Rent-controlled',
	abShort: 'AB 1482',
	medianLabel: 'Median for rent-controlled buildings',
	cutNote: 'Year built alone cannot separate buildings from October 1, 1978, so 1978 buildings count under AB 1482.',
};

export const REPORT_AREAS: Record<ReportArea, ReportAreaInfo> = {
	koreatown: { name: 'Koreatown', groupsHeading: 'Rent Control vs. AB 1482 in Koreatown', source: 'Koreatown submarket, City of Los Angeles', ...LA_RULES },
	hollywood: { name: 'Hollywood', groupsHeading: 'Rent Control vs. AB 1482 in Hollywood', source: 'Hollywood submarket, City of Los Angeles', ...LA_RULES },
	'west-la': { name: 'West LA', groupsHeading: 'Rent Control vs. AB 1482 in West LA', source: 'West LA (ZIP codes 90024, 90025, 90064, 90034 and 90066), City of Los Angeles', ...LA_RULES },
	'south-la': { name: 'South LA', groupsHeading: 'Rent Control vs. AB 1482 in South LA', source: 'South LA (South Central LA and Crenshaw submarkets), City of Los Angeles', ...LA_RULES },
	'north-hollywood': { name: 'North Hollywood', groupsHeading: 'Rent Control vs. AB 1482 in North Hollywood', source: 'North Hollywood submarket, City of Los Angeles', ...LA_RULES },
	'van-nuys': { name: 'Van Nuys', groupsHeading: 'Rent Control vs. AB 1482 in Van Nuys', source: 'Van Nuys submarket, City of Los Angeles', ...LA_RULES },
	'santa-monica': {
		name: 'Santa Monica',
		groupsHeading: 'Santa Monica Rent Control vs. Newer Buildings',
		source: 'Santa Monica',
		cut: 1979,
		rentCard: { title: 'Santa Monica rent control', sub: 'Built before 1979' },
		abCard: { title: 'Newer buildings', sub: 'Built 1979 or later (AB 1482 may apply)' },
		legendRent: 'Rent-controlled (built before 1979)',
		legendAb: 'Newer, AB 1482 may apply (built 1979 or later)',
		rentShort: 'Rent-controlled',
		abShort: 'Newer (1979 or later)',
		medianLabel: 'Median for rent-controlled buildings',
		cutNote: 'Year built alone cannot separate buildings from April 1979, so 1979 buildings count in the newer group.',
	},
	pasadena: {
		name: 'Pasadena',
		groupsHeading: 'Pasadena Rent Stabilization vs. AB 1482',
		source: 'Pasadena',
		cut: 1995,
		rentCard: { title: 'Pasadena rent stabilization', sub: 'Built before 1995' },
		abCard: { title: 'AB 1482', sub: 'Built 1995 or later' },
		legendRent: 'Rent-stabilized (built before 1995)',
		legendAb: 'AB 1482 (built 1995 or later)',
		rentShort: 'Rent-stabilized',
		abShort: 'AB 1482',
		medianLabel: 'Median for rent-stabilized buildings',
		cutNote: 'Year built alone cannot separate buildings from February 1, 1995, so 1995 buildings count in the newer group.',
	},
};
