// The day the submarket reports and the year-to-date market update were last refreshed. Shown on the reports hub and sent to
// search engines as the sitemap's lastmod for those pages (see astro.config.mjs). Change it only when the reports really change.
export const REPORTS_UPDATED_ISO = '2026-12-04';
export const REPORTS_UPDATED = 'December 4, 2026';

// Pages whose calculator or neighborhood sales figures last changed on the date below (also sent as sitemap lastmod).
export const SALES_FIGURES_UPDATED_ISO = '2026-12-04';
export const SALES_FIGURES_PAGES = [
	'/property-value/',
	'/insights/la-apartment-cap-rates-and-prices-by-neighborhood-2026/',
	...['pico-union', 'east-hollywood', 'north-hollywood', 'van-nuys', 'west-la', 'hollywood', 'south-la', 'sherman-oaks', 'studio-city', 'pasadena', 'burbank', 'glendale', 'long-beach', 'inglewood'].map((slug) => `/submarkets/${slug}/`),
];
