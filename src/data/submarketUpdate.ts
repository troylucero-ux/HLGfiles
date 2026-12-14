// The article lists (Insights, Owner Guides, Links, Resources) show this one entry for the monthly submarket reports, so the
// reports do not crowd out the other articles. It leads to /submarket-reports/, where a reader picks a neighborhood. The reports
// themselves stay live. The date and title follow the monthly refresh; after one, also rerun
// scripts/submarket-reports/make-update-cover.mjs so the cover image shows the new month.
import { REPORT_AREAS, REPORT_THROUGH, REPORT_THROUGH_SHORT } from './submarketReportAreas';
import { REPORTS_UPDATED_ISO } from './reportsUpdated';

const throughDay = REPORT_THROUGH.replace(/,.*/, '');
const areas = Object.values(REPORT_AREAS).map((a) => a.name);

export const SUBMARKET_UPDATE = {
	href: '/submarket-reports/',
	title: `LA Apartment Submarket Update: 2026 vs 2025 Through ${throughDay}`,
	description: `New sales data is in. View it by submarket: choose your neighborhood from ${areas.length} reports on sales, price per unit and cap rates.`,
	short: `New sales data for ${areas.length} neighborhoods.`, // for narrow lists that cut text at two lines
	cta: 'View data by submarket',
	date: REPORTS_UPDATED_ISO,
	image: {
		src: '/images/insights/la-submarket-update.webp',
		alt: `LA apartment submarket update, 2026 vs 2025 through ${REPORT_THROUGH_SHORT}, with reports for ${areas.join(', ')}`,
		width: 1200,
		height: 900,
	},
	// Words the Insights search box should match.
	search: `la apartment submarket update market report 2026 vs 2025 sales price per unit cap rate rent control ${areas.join(' ')}`.toLowerCase(),
};
