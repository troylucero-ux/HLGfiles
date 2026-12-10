// Silently logs every Property Value Calculator submission into Pipedrive, whether or not the
// visitor goes on to request a full Broker Opinion of Value. No name/email/phone is collected by
// the free calculator, so the Person record is keyed by the property address itself, enough to
// look the owner up and follow up directly. Requires PIPEDRIVE_API_TOKEN and PIPEDRIVE_DOMAIN as
// Cloudflare Worker environment variables/secrets. Falls back to logging only (still returns
// success to the visitor) if those aren't set yet.

import { createLead, createPerson, pipedriveConfigured } from './pipedrive';
import { corsHeaders, type Env } from './env';
import { californiaStatus, checkAddress, describeAddressCheck, type AddressCheck } from './address';
import { sourceNote } from './source';
import { checkUnits, describeUnitCheck, type UnitCheck } from './parcel';

interface ValuationLeadBody {
	address?: string;
	addressSource?: string;
	submarket?: string;
	monthlyGrossRents?: string;
	yearBuilt?: string;
	units?: string;
	estimateLow?: string;
	estimateHigh?: string;
	compCount?: string;
	compArea?: string;
	// What the page was told by /api/valuation-check: match, mismatch, no_units, not_found or unchecked.
	unitCheck?: string;
	source?: unknown;
}

export async function handleValuationLead(request: Request, env: Env): Promise<Response> {
	if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders() });
	if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: corsHeaders() });

	let body: ValuationLeadBody;
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: 'Invalid request body.' }), { status: 400, headers: corsHeaders() });
	}

	const { address, submarket, monthlyGrossRents, yearBuilt, units, estimateLow, estimateHigh, compCount, compArea } = body;

	if (!address || typeof address !== 'string' || !monthlyGrossRents) {
		return new Response(JSON.stringify({ error: 'Please enter a property address and monthly gross rent.' }), {
			status: 400,
			headers: corsHeaders(),
		});
	}

	if (californiaStatus(address) === 'outside') {
		return new Response(JSON.stringify({ error: 'This calculator only covers properties in California.' }), { status: 400, headers: corsHeaders() });
	}

	// An address the visitor picked from Google's suggestions has already been confirmed by Google.
	const addressCheck: AddressCheck =
		body.addressSource === 'google' ? { status: 'verified', matched: address, source: 'google' } : await checkAddress(address);

	// Look the building up again here, so the note shows the county's numbers (the page is never given them).
	const typedUnits = Number(units);
	const unitCheck: UnitCheck | null = Number.isInteger(typedUnits) && typedUnits > 0 ? await checkUnits(address, typedUnits) : null;
	const blocked = body.unitCheck === 'mismatch' || body.unitCheck === 'no_units' || body.unitCheck === 'not_found';

	if (pipedriveConfigured(env)) {
		try {
			const person = await createPerson(env, { name: `${address} (Valuation Calculator)` });
			if (person) {
				const noteLines = [
					'Property Value Calculator submission on highlightreg.com. No contact info was collected.',
					`Property Address: ${address}`,
					describeAddressCheck(addressCheck),
					submarket ? `Submarket Selected: ${submarket}` : null,
					`Monthly Gross Rent Entered: ${monthlyGrossRents}`,
					yearBuilt ? `Year Built: ${yearBuilt}` : null,
					units ? `Units: ${units}` : null,
					describeUnitCheck(unitCheck, units),
					blocked
						? 'No estimate shown: the unit count could not be confirmed, so the visitor was asked to request a Broker Opinion of Value.'
						: estimateLow && estimateHigh
							? `Estimated Range Shown: ${estimateLow} - ${estimateHigh}`
							: 'No estimate shown (not enough sales data for this neighborhood and building age).',
					compCount && compArea ? `Based on ${compCount} comps in ${compArea}` : null,
					...sourceNote(body.source),
				].filter((line): line is string => Boolean(line));

				await createLead(env, {
					title: `${blocked ? '[UNITS NOT CONFIRMED] ' : addressCheck.status === 'not_found' ? '[CHECK ADDRESS] ' : ''}Valuation Calculator - ${address}`,
					personId: person.id,
					note: noteLines.join('\n'),
				});
			} else {
				console.error('Pipedrive person creation failed for valuation lead:', { address });
			}
		} catch (err) {
			console.error('Pipedrive valuation lead sync error:', err);
		}
	} else {
		console.log('Valuation calculator lead received (Pipedrive not configured):', body);
	}

	return new Response(JSON.stringify({ ok: true }), { headers: corsHeaders() });
}
