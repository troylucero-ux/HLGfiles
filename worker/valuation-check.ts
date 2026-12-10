// POST /api/valuation-check { address, units } -> { status } for the Property Value Calculator. The page shows an estimate only
// when status is "match" (units within one of the county's record) or "unchecked" (the county service did not answer, so a
// real owner is not blocked by an outage). The county's own numbers are never sent back. See worker/parcel.ts.

import { corsHeaders } from './env';
import { californiaStatus } from './address';
import { checkUnits } from './parcel';

export async function handleValuationCheck(request: Request): Promise<Response> {
	const headers = { ...corsHeaders(), 'Cache-Control': 'no-store' };
	if (request.method === 'OPTIONS') return new Response(null, { headers });
	if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });

	let body: { address?: unknown; units?: unknown };
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: 'Invalid request body.' }), { status: 400, headers });
	}
	const address = typeof body.address === 'string' ? body.address.trim() : '';
	const units = Number(body.units);
	if (!address || address.length > 200 || !Number.isInteger(units) || units < 1 || units > 2000) {
		return new Response(JSON.stringify({ error: 'Please enter the property address and number of units.' }), { status: 400, headers });
	}
	if (californiaStatus(address) === 'outside') return new Response(JSON.stringify({ status: 'not_found' }), { headers });

	const check = await checkUnits(address, units);
	return new Response(JSON.stringify({ status: check.status }), { headers });
}
