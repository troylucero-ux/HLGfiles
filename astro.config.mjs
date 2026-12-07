// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SALES_FIGURES_CHANGED_DEC7, SALES_FIGURES_CHANGED_DEC7_ISO, REPORTS_CHANGED_DEC7, REPORTS_CHANGED_DEC7_ISO, REPORTS_UPDATED_ISO, SALES_FIGURES_PAGES, SALES_FIGURES_UPDATED_ISO } from './src/data/reportsUpdated';

// Pages whose sitemap entry carries a last-modified date: the reports hub, the submarket reports and the year-to-date update.
const REPORT_PAGES = /\/(submarket-reports|insights\/[a-z-]+-apartment-market-report|insights\/la-apartment-market-update-2026-vs-2025-ytd)\/$/;

// https://astro.build/config
export default defineConfig({
	site: 'https://highlightreg.com',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/links/') && !page.includes('/thank-you/') && !page.includes('/es/gracias/'),
			serialize: (item) => {
				if (REPORT_PAGES.test(item.url)) return { ...item, lastmod: REPORTS_CHANGED_DEC7.includes(new URL(item.url).pathname) ? REPORTS_CHANGED_DEC7_ISO : REPORTS_UPDATED_ISO };
				if (SALES_FIGURES_CHANGED_DEC7.includes(new URL(item.url).pathname)) return { ...item, lastmod: SALES_FIGURES_CHANGED_DEC7_ISO };
				if (SALES_FIGURES_PAGES.includes(new URL(item.url).pathname)) return { ...item, lastmod: SALES_FIGURES_UPDATED_ISO };
				return item;
			},
		}),
	],
	// Small stylesheets are inlined into each page so the first paint does not wait on extra CSS requests.
	build: {
		inlineStylesheets: 'always',
	},
	image: {
		responsiveStyles: true,
	},
});
