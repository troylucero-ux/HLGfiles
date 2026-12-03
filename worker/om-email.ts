// Emails the Offering Memorandum to the address the visitor typed, instead of showing the download on the page.
// A wrong or made-up address then never receives the OM, and the click on the emailed link is the proof the address is real.
//
// Needs RESEND_API_KEY (a Cloudflare Worker Secret) and a sending domain verified in Resend. Until the key exists,
// worker/om-lead.ts keeps its old behavior (it shows the download button), so nothing breaks while this is being set up.
//
// The link in the email is /api/om-open?t=<signed token>. The token holds the listing and the Pipedrive lead, is signed with
// the Resend key so it cannot be forged, and expires after 90 days. Opening it adds an "email confirmed" note to the lead and
// then sends the visitor on to the PDF.

import { addNote } from './pipedrive';
import { corsHeaders, type Env } from './env';
import { omFiles } from './om-files';
import { listings, type Listing } from '../src/data/listings';
import { site } from '../src/data/site';

const DEFAULT_FROM = `${site.name} <om@send.highlightreg.com>`;
const TOKEN_DAYS = 90;

export const emailConfigured = (env: Env): boolean => Boolean(env.RESEND_API_KEY);

// ---------------------------------------------------------------------------------------------------------------------
// Is this email address worth sending to?  (Catches typos and made-up domains before anything is sent.)
// ---------------------------------------------------------------------------------------------------------------------

const TYPO_DOMAINS: Record<string, string> = {
	'gmial.com': 'gmail.com',
	'gmal.com': 'gmail.com',
	'gamil.com': 'gmail.com',
	'gnail.com': 'gmail.com',
	'gmail.con': 'gmail.com',
	'gmail.co': 'gmail.com',
	'gmail.cm': 'gmail.com',
	'gmaill.com': 'gmail.com',
	'yahooo.com': 'yahoo.com',
	'yaho.com': 'yahoo.com',
	'yahoo.con': 'yahoo.com',
	'hotmial.com': 'hotmail.com',
	'hotmail.con': 'hotmail.com',
	'outlok.com': 'outlook.com',
	'outlook.con': 'outlook.com',
	'iclould.com': 'icloud.com',
	'icloud.con': 'icloud.com',
};

const THROWAWAY_DOMAINS = new Set([
	'mailinator.com',
	'guerrillamail.com',
	'guerrillamail.net',
	'10minutemail.com',
	'tempmail.com',
	'temp-mail.org',
	'yopmail.com',
	'trashmail.com',
	'sharklasers.com',
	'getnada.com',
	'throwawaymail.com',
	'dispostable.com',
	'maildrop.cc',
]);

type DnsAnswer = { Status?: number; Answer?: unknown[] };

async function dnsLookup(name: string, type: 'MX' | 'A'): Promise<DnsAnswer | null> {
	try {
		const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
			headers: { accept: 'application/dns-json' },
			signal: AbortSignal.timeout(3000),
		});
		if (!res.ok) return null;
		const json = (await res.json()) as DnsAnswer;
		return typeof json.Status === 'number' ? json : null;
	} catch {
		return null;
	}
}

// Returns a message for the visitor when the address is clearly wrong, or null when it looks fine. If the DNS lookup itself
// fails or answers oddly the address is allowed through: the email then simply goes out, and a bad address still gets nothing useful.
export async function emailProblem(email: string): Promise<string | null> {
	const domain = email.split('@')[1]?.toLowerCase() ?? '';
	if (!domain || !domain.includes('.')) return 'That email address does not look right. Please check it and try again.';
	if (TYPO_DOMAINS[domain]) return `Did you mean ${email.split('@')[0]}@${TYPO_DOMAINS[domain]}? Please check your email address and try again.`;
	if (THROWAWAY_DOMAINS.has(domain)) return 'Please use a work or personal email address that you check regularly.';

	const mx = await dnsLookup(domain, 'MX');
	if (!mx) return null;
	if (mx.Status === 3) return 'That email domain does not exist. Please check your email address and try again.';
	if (mx.Status === 0 && !mx.Answer?.length) {
		// No mail server listed. A domain can still take mail on its plain address, so look for one before refusing.
		const a = await dnsLookup(domain, 'A');
		if (a && (a.Status === 3 || (a.Status === 0 && !a.Answer?.length))) return 'That email domain cannot receive mail. Please check your email address and try again.';
	}
	return null;
}

// ---------------------------------------------------------------------------------------------------------------------
// Signed links
// ---------------------------------------------------------------------------------------------------------------------

type TokenData = { s: string; l?: string; p?: number; x: number };

const b64 = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64 = (text: string): Uint8Array => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function sign(key: string, data: string): Promise<string> {
	const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	return b64(new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(data))));
}

async function makeToken(env: Env, data: TokenData): Promise<string> {
	const body = b64(new TextEncoder().encode(JSON.stringify(data)));
	return `${body}.${await sign(env.RESEND_API_KEY as string, body)}`;
}

async function readToken(env: Env, token: string): Promise<TokenData | null> {
	if (!env.RESEND_API_KEY) return null;
	const [body, signature] = token.split('.');
	if (!body || !signature || signature !== (await sign(env.RESEND_API_KEY, body))) return null;
	try {
		const data = JSON.parse(new TextDecoder().decode(unb64(body))) as TokenData;
		return typeof data.s === 'string' && typeof data.x === 'number' && data.x > Date.now() ? data : null;
	} catch {
		return null;
	}
}

// ---------------------------------------------------------------------------------------------------------------------
// The email
// ---------------------------------------------------------------------------------------------------------------------

const esc = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const money = (n: number): string => '$' + Math.round(n).toLocaleString('en-US');

function keyFacts(l: Listing): { label: string; value: string }[] {
	const facts: { label: string; value: string | null }[] = [
		{ label: 'Asking price', value: l.askingPrice ? money(l.askingPrice) : 'Contact for pricing' },
		{ label: 'Units', value: l.units ? String(l.units) : null },
		{ label: 'Cap rate', value: l.capRate ? `${l.capRate.toFixed(2)}%` : null },
		{ label: 'GRM', value: l.grm ? l.grm.toFixed(2) : null },
		{ label: 'Price per unit', value: l.pricePerUnit ? money(l.pricePerUnit) : null },
		{ label: 'Year built', value: l.yearBuilt ? String(l.yearBuilt) : null },
	];
	return facts.filter((f): f is { label: string; value: string } => Boolean(f.value));
}

const photoUrl = (l: Listing): string => `${site.url}/images/listings/${l.slug}/email.jpg`;

export function buildOmEmail(listing: Listing, firstName: string, link: string): { subject: string; html: string; text: string } {
	const facts = keyFacts(listing);
	const highlights = (listing.highlights ?? []).slice(0, 3);
	const where = [listing.neighborhood ?? listing.city, listing.type === 'apartment' && listing.units ? `${listing.units} units` : null].filter(Boolean).join(' | ');
	const page = `${site.url}/listings/${listing.slug}/`;
	const greeting = firstName ? `Hi ${esc(firstName)},` : 'Hello,';
	const navy = '#14467a';
	const gold = '#c8a24a';

	// Two fact boxes per row, because three across is too tight on a phone.
	const factRows: string[] = [];
	for (let i = 0; i < facts.length; i += 2) {
		const cell = (f?: { label: string; value: string }) =>
			f
				? `<td width="50%" style="padding:6px;"><div style="background:#eef1f6;border-radius:6px;padding:12px 14px;"><div style="font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#5b6b7d;">${esc(f.label)}</div><div style="font-size:20px;font-weight:700;color:${navy};margin-top:2px;">${esc(f.value)}</div></div></td>`
				: '<td width="50%"></td>';
		factRows.push(`<tr>${cell(facts[i])}${cell(facts[i + 1])}</tr>`);
	}

	const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f4f1ea;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f1ea;"><tr><td align="center" style="padding:20px 10px;">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1d2a38;">
<tr><td style="background:${navy};padding:16px 24px;color:#ffffff;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;"><strong>${esc(site.name)}</strong> <span style="color:${gold};">&nbsp;|&nbsp;</span> ${esc(site.brokerage)}</td></tr>
<tr><td><img src="${photoUrl(listing)}" width="600" alt="${esc(listing.name)}, ${esc(listing.city)}" style="display:block;width:100%;height:auto;border:0;"></td></tr>
<tr><td style="padding:24px 24px 8px;">
<p style="margin:0 0 14px;font-size:16px;line-height:1.5;">${greeting}</p>
<p style="margin:0 0 18px;font-size:16px;line-height:1.5;">Thank you for your interest. Your Offering Memorandum for <strong>${esc(listing.name)}</strong> is ready, and the quick facts are below.</p>
<h1 style="margin:0;font-size:24px;line-height:1.25;color:${navy};">${esc(listing.name)}</h1>
<p style="margin:4px 0 0;font-size:14px;color:#5b6b7d;">${esc(listing.city)}, ${esc(listing.state)} ${esc(listing.zip)}${where ? ` &nbsp;|&nbsp; ${esc(where)}` : ''}</p>
</td></tr>
<tr><td style="padding:10px 18px 0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${factRows.join('')}</table></td></tr>
<tr><td align="center" style="padding:22px 24px 8px;"><a href="${link}" style="display:inline-block;background:${navy};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;letter-spacing:0.05em;text-transform:uppercase;padding:15px 28px;border-radius:6px;">Open the Offering Memorandum (PDF)</a></td></tr>
<tr><td align="center" style="padding:0 24px 18px;font-size:13px;color:#5b6b7d;">Button not working? Copy this link into your browser:<br><a href="${link}" style="color:${navy};word-break:break-all;">${link}</a></td></tr>
${
	highlights.length
		? `<tr><td style="padding:6px 24px 4px;"><h2 style="margin:0 0 8px;font-size:17px;color:${navy};">Highlights</h2><ul style="margin:0;padding-left:20px;font-size:15px;line-height:1.55;">${highlights.map((h) => `<li style="margin-bottom:8px;">${esc(h)}</li>`).join('')}</ul></td></tr>`
		: ''
}
<tr><td style="padding:8px 24px 22px;font-size:15px;line-height:1.55;">More photos, the location and the full list of highlights are on the <a href="${page}" style="color:${navy};font-weight:700;">listing page</a>.</td></tr>
<tr><td style="padding:0 24px 24px;font-size:15px;line-height:1.55;border-top:1px solid #e3e7ee;"><p style="margin:18px 0 6px;">Questions about the property, or want to talk through an offer? Call <a href="tel:+1${site.phone.replace(/\D/g, '')}" style="color:${navy};font-weight:700;">${esc(site.phone)}</a> or just reply to this email.</p>
<p style="margin:12px 0 0;font-size:14px;color:#5b6b7d;">${esc(site.name)} | ${esc(site.brokerage)} | DRE ${esc(site.officeDRE)}</p></td></tr>
<tr><td style="background:#eef1f6;padding:14px 24px;font-size:11px;line-height:1.5;color:#5b6b7d;">You received this email because a request for this Offering Memorandum was made on highlightreg.com using this address. Information is believed to be accurate but is not guaranteed; buyers should independently verify all information.</td></tr>
</table>
</td></tr></table>
</body></html>`;

	const text = [
		firstName ? `Hi ${firstName},` : 'Hello,',
		'',
		`Thank you for your interest. Your Offering Memorandum for ${listing.name} is ready.`,
		'',
		`${listing.name}, ${listing.city}, ${listing.state} ${listing.zip}`,
		...facts.map((f) => `- ${f.label}: ${f.value}`),
		'',
		`Open the Offering Memorandum (PDF): ${link}`,
		'',
		...(highlights.length ? ['Highlights:', ...highlights.map((h) => `- ${h}`), ''] : []),
		`More photos and details: ${page}`,
		'',
		`Questions? Call ${site.phone} or reply to this email.`,
		`${site.name} | ${site.brokerage} | DRE ${site.officeDRE}`,
		'',
		'Information is believed to be accurate but is not guaranteed; buyers should independently verify all information.',
	].join('\n');

	return { subject: `Offering Memorandum: ${listing.name}`, html, text };
}

// Sends the OM email. Returns null on success, or a short reason on failure (the caller logs it and tells the team).
export async function sendOmEmail(env: Env, input: { to: string; firstName: string; property: string; leadId?: string; personId?: number }): Promise<string | null> {
	const listing = listings.find((l) => l.slug === input.property);
	if (!listing || !omFiles[input.property]) return 'no listing or no OM file for that property';

	const token = await makeToken(env, { s: input.property, l: input.leadId, p: input.personId, x: Date.now() + TOKEN_DAYS * 86400000 });
	const link = `${site.url}/api/om-open?t=${token}`;
	const { subject, html, text } = buildOmEmail(listing, input.firstName, link);

	const body: Record<string, unknown> = { from: env.OM_FROM_EMAIL || DEFAULT_FROM, to: [input.to], subject, html, text };
	if (env.OM_REPLY_TO) body.reply_to = env.OM_REPLY_TO;
	if (env.OM_BCC) body.bcc = [env.OM_BCC];

	try {
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		});
		if (res.ok) return null;
		return `Resend answered HTTP ${res.status} ${(await res.text().catch(() => '')).slice(0, 300)}`;
	} catch (err) {
		return String(err).slice(0, 300);
	}
}

// ---------------------------------------------------------------------------------------------------------------------
// The link in the email: record that the address is real, then send the visitor to the PDF.
// ---------------------------------------------------------------------------------------------------------------------

export async function handleOmOpen(request: Request, env: Env): Promise<Response> {
	if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: corsHeaders() });
	const token = new URL(request.url).searchParams.get('t') ?? '';
	const data = await readToken(env, token);
	const pdf = data ? omFiles[data.s] : undefined;
	if (!data || !pdf) {
		return new Response(
			`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Link expired</title><body style="font-family:Arial,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1rem;line-height:1.5"><h1>This link has expired</h1><p>Please request the Offering Memorandum again from the <a href="/listings/">listing page</a>, or call us at ${esc(site.phone)}.</p></body>`,
			{ status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
		);
	}

	// Only a real person's click counts: skip HEAD requests, then note it on the lead.
	if (request.method === 'GET' && env.PIPEDRIVE_API_TOKEN && env.PIPEDRIVE_DOMAIN) {
		const when = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
		await addNote(env, { leadId: data.l, personId: data.p }, `EMAIL CONFIRMED: the visitor opened the Offering Memorandum link we emailed (${when}). This is a real, working email address.`);
	}
	return Response.redirect(new URL(pdf, request.url).toString(), 302);
}
