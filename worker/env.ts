import type { PipedriveEnv } from './pipedrive';

export interface Env extends PipedriveEnv {
	ANTHROPIC_API_KEY: string;
	// Offering Memorandum emails (worker/om-email.ts). Add RESEND_API_KEY as a Cloudflare Secret to switch the OM form from
	// "show the download button" to "email the OM". The rest are optional Secrets: OM_FROM_EMAIL overrides the sender,
	// OM_REPLY_TO is where replies go, OM_BCC gets a copy of every OM email sent.
	RESEND_API_KEY?: string;
	OM_FROM_EMAIL?: string;
	OM_REPLY_TO?: string;
	OM_BCC?: string;
	// The [assets] binding configured in wrangler.toml — serves the Astro-built static site.
	ASSETS: { fetch(request: Request): Promise<Response> };
}

export function corsHeaders(): HeadersInit {
	return {
		'Content-Type': 'application/json',
		'Access-Control-Allow-Origin': '*',
		'Access-Control-Allow-Methods': 'POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
	};
}
