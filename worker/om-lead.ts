// Accepts Offering Memorandum requests and pushes them into Pipedrive as a Person + Lead.
// Two shapes are accepted:
//  - the original "request the OM" form: { name, email, message, privacyConsent }, answered with { ok: true }
//    (the team sends the OM by hand);
//  - the instant-download gate on a listing page: { firstName, lastName, email, phone?, company?, property,
//    privacyConsent }, answered with { ok: true, omUrl } when that listing has an OM in om-files.ts. Once RESEND_API_KEY is set
//    (see om-email.ts) the OM is emailed to the visitor instead, and the answer is { ok: true, emailed: true } with no link.
// Requires PIPEDRIVE_API_TOKEN and PIPEDRIVE_DOMAIN as Cloudflare Worker environment variables/secrets.
// Falls back to logging only (still returns success to the visitor) if those aren't set yet.

import { addNote, createLeadWithId, createPerson, pipedriveConfigured } from './pipedrive';
import { emailConfigured, emailProblem, sendOmEmail } from './om-email';
import { corsHeaders, type Env } from './env';
import { omFiles } from './om-files';
import { sourceNote } from './source';
import { listings } from '../src/data/listings';
import { site } from '../src/data/site';

type OmBody = {
	name?: string;
	firstName?: string;
	lastName?: string;
	email?: string;
	phone?: string;
	company?: string;
	message?: string;
	property?: string;
	privacyConsent?: boolean;
	source?: unknown;
};

// Best-effort guard against someone using the form to flood another person's inbox: at most 5 OM emails per visitor (by IP) per hour.
// The counts live in this Worker instance only, so a restart resets them.
const emailHits = new Map<string, number[]>();
function emailLimited(ip: string): boolean {
	const now = Date.now();
	const recent = (emailHits.get(ip) ?? []).filter((t) => now - t < 3600000);
	if (recent.length >= 5) return true;
	recent.push(now);
	emailHits.set(ip, recent);
	if (emailHits.size > 500) for (const [key, times] of emailHits) if (times.every((t) => now - t >= 3600000)) emailHits.delete(key);
	return false;
}

const str = (v: unknown, max = 200): string => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function handleOmLead(request: Request, env: Env): Promise<Response> {
	if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders() });
	if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: corsHeaders() });

	let body: OmBody;
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: 'Invalid request body.' }), { status: 400, headers: corsHeaders() });
	}

	const firstName = str(body.firstName, 80);
	const lastName = str(body.lastName, 80);
	const name = str(body.name) || [firstName, lastName].filter(Boolean).join(' ');
	const email = str(body.email);
	const phone = str(body.phone, 40);
	const company = str(body.company);
	const property = str(body.property, 120);
	const gated = Boolean(property);
	// The gate form sends the listing slug; show the plain address in the CRM instead.
	const propertyName = listings.find((l) => l.slug === property)?.name ?? property;
	// The gate form has no message box; the original form requires one.
	const message = str(body.message, 2000) || (gated ? `Requested the offering memorandum for ${propertyName}.` : '');

	if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message || body.privacyConsent !== true) {
		return new Response(JSON.stringify({ error: 'Please fill out the required fields and accept the privacy policy.' }), {
			status: 400,
			headers: corsHeaders(),
		});
	}

	// With email turned on, the OM goes to the address the visitor typed. Refuse clear typos and made-up domains first, and limit how
	// many emails one visitor can trigger.
	const wantsEmail = gated && Boolean(omFiles[property]) && emailConfigured(env);
	if (wantsEmail) {
		const problem = await emailProblem(email);
		if (problem) return new Response(JSON.stringify({ error: problem }), { status: 400, headers: corsHeaders() });
		if (emailLimited(request.headers.get('CF-Connecting-IP') ?? 'unknown')) {
			return new Response(
				JSON.stringify({ error: `You've requested a lot of memorandums in a short time. Please call us at ${site.phone} and we'll send it right over.` }),
				{ status: 429, headers: corsHeaders() },
			);
		}
	}

	let personId: number | undefined;
	let leadId: string | undefined;
	if (pipedriveConfigured(env)) {
		try {
			const person = await createPerson(env, { name, email, phone: phone || undefined });
			if (person) {
				personId = person.id;
				const lead = await createLeadWithId(env, {
					title: gated ? `OM Download: ${propertyName}, ${name}` : `OM Request: ${name}`,
					personId: person.id,
					note: [
						gated
							? wantsEmail
								? 'Offering Memorandum requested via highlightreg.com listing page and emailed to the address below. A later note says EMAIL CONFIRMED once the link in that email is opened.'
								: 'Offering Memorandum downloaded via highlightreg.com listing page.'
							: 'Offering Memorandum request submitted via highlightreg.com.',
						`Email: ${email}`,
						phone ? `Phone: ${phone}` : '',
						company ? `Company: ${company}` : '',
						`Property: ${propertyName || '(not stated)'}`,
						`Message: ${message}`,
						...sourceNote(body.source),
					]
						.filter(Boolean)
						.join('\n'),
				});
				leadId = lead.leadId;
			} else {
				console.error('Pipedrive person creation failed for OM lead:', { name, email });
			}
		} catch (err) {
			console.error('Pipedrive OM lead sync error:', err);
		}
	} else {
		console.log('OM lead received (Pipedrive not configured):', { name, email, phone, company, property });
	}

	if (wantsEmail) {
		const failure = await sendOmEmail(env, { to: email, firstName: firstName || name.split(' ')[0], property, leadId, personId });
		if (!failure) return new Response(JSON.stringify({ ok: true, emailed: true }), { headers: corsHeaders() });
		// The email could not go out. Tell the team on the lead, and show the visitor the "we'll email it shortly" message.
		console.error('OM email failed:', { property, failure });
		if (pipedriveConfigured(env)) {
			await addNote(env, { leadId, personId }, `WEBSITE LEAD NEEDS ATTENTION. The Offering Memorandum email to ${email} could not be sent (${failure}). Please send it by hand.`);
		}
		return new Response(JSON.stringify({ ok: true }), { headers: corsHeaders() });
	}

	const omUrl = gated ? omFiles[property] : undefined;
	return new Response(JSON.stringify(omUrl ? { ok: true, omUrl } : { ok: true }), { headers: corsHeaders() });
}
