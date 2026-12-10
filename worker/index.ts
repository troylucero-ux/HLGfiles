import { handleChat } from './chat';
import { handleBovLead } from './bov-lead';
import { handleOmLead } from './om-lead';
import { handleOmOpen } from './om-email';
import { handleExchangeLead } from './exchange-lead';
import { handleValuationLead } from './valuation-lead';
import { handleNewsletter } from './newsletter';
import { handleBuyerList } from './buyer-list';
import { handleVerifyAddress } from './verify-address';
import { handleValuationCheck } from './valuation-check';
import { redirects } from './redirects';
import type { Env } from './env';

// Form endpoints only accept POST. Google picks these addresses out of page scripts and reports
// a plain visit as a 4xx error, so a GET goes to the page the form lives on instead.
const formPages: Record<string, string> = {
	'/api/bov-lead': '/broker-opinion-of-value/',
	'/api/om-lead': '/listings/',
	'/api/1031-lead': '/1031-exchanges/',
	'/api/valuation-lead': '/property-value/',
	'/api/valuation-check': '/property-value/',
	'/api/newsletter': '/',
	'/api/buyer-list': '/listings/',
	'/api/chat': '/contact/',
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		const formPage = formPages[url.pathname];
		if (formPage && (request.method === 'GET' || request.method === 'HEAD')) {
			return Response.redirect(new URL(formPage, url).toString(), 301);
		}

		if (url.pathname === '/api/chat') return handleChat(request, env);
		if (url.pathname === '/api/bov-lead') return handleBovLead(request, env);
		if (url.pathname === '/api/om-lead') return handleOmLead(request, env);
		if (url.pathname === '/api/om-open') return handleOmOpen(request, env);
		if (url.pathname === '/api/1031-lead') return handleExchangeLead(request, env);
		if (url.pathname === '/api/valuation-lead') return handleValuationLead(request, env);
		if (url.pathname === '/api/valuation-check') return handleValuationCheck(request);
		if (url.pathname === '/api/newsletter') return handleNewsletter(request, env);
		if (url.pathname === '/api/buyer-list') return handleBuyerList(request, env);
		if (url.pathname === '/api/verify-address') return handleVerifyAddress(request);

		// Old highlightreg.com (WordPress) URLs — redirect before falling through to ASSETS so
		// existing Google rankings and shared links survive the migration.
		const pathnameNoSlash = url.pathname.replace(/\/$/, '') || '/';
		const redirectTarget = redirects[pathnameNoSlash];
		if (redirectTarget) {
			return Response.redirect(new URL(redirectTarget, url).toString(), 301);
		}

		// Everything else (pages, CSS, images, sitemap, etc.) is served from the Astro build via
		// the [assets] binding configured in wrangler.toml.
		return env.ASSETS.fetch(request);
	},
};
