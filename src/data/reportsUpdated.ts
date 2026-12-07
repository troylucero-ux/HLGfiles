// The day the submarket reports and the year-to-date market update were last refreshed. Shown on the reports hub and sent to
// search engines as the sitemap's lastmod for those pages (see astro.config.mjs). Change it only when the reports really change.
export const REPORTS_UPDATED_ISO = '2026-12-04';
export const REPORTS_UPDATED = 'December 7, 2026';
// Dec 7, 2026: sales CoStar had recorded twice were removed, which changed these pages (the others still carry December 4).
export const REPORTS_CHANGED_DEC7_ISO = '2026-12-07';
export const REPORTS_CHANGED_DEC7 = ['/submarket-reports/', '/insights/west-la-apartment-market-report/', '/insights/north-hollywood-apartment-market-report/', '/insights/pasadena-apartment-market-report/', '/insights/la-apartment-market-update-2026-vs-2025-ytd/'];

// Pages whose calculator or neighborhood sales figures last changed on the date below (also sent as sitemap lastmod).
export const SALES_FIGURES_UPDATED_ISO = '2026-12-04';
// Dec 7, 2026: the figures changed again on these pages after double-recorded sales were removed.
export const SALES_FIGURES_CHANGED_DEC7_ISO = '2026-12-07';
export const SALES_FIGURES_CHANGED_DEC7 = ['/property-value/', '/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/', '/submarkets/north-hollywood/', '/submarkets/west-la/', '/submarkets/pasadena/'];
export const SALES_FIGURES_PAGES = [
	'/property-value/',
	'/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/',
	...['pico-union', 'east-hollywood', 'north-hollywood', 'van-nuys', 'west-la', 'hollywood', 'south-la', 'sherman-oaks', 'studio-city', 'pasadena', 'burbank', 'glendale', 'long-beach', 'inglewood'].map((slug) => `/submarkets/${slug}/`),
];
