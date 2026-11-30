// Minimal Pipedrive client for pushing website leads into the CRM.
// Requires PIPEDRIVE_API_TOKEN and PIPEDRIVE_DOMAIN (the subdomain before .pipedrive.com) as
// Cloudflare Worker environment variables/secrets. Auth docs: https://pipedrive.readme.io/docs/core-api-concepts-authentication

export interface PipedriveEnv {
	PIPEDRIVE_API_TOKEN?: string;
	PIPEDRIVE_DOMAIN?: string;
}

function baseUrl(env: PipedriveEnv): string {
	return `https://${env.PIPEDRIVE_DOMAIN}.pipedrive.com/api`;
}

function headers(env: PipedriveEnv): HeadersInit {
	return {
		'Content-Type': 'application/json',
		'x-api-token': env.PIPEDRIVE_API_TOKEN as string,
	};
}

export function pipedriveConfigured(env: PipedriveEnv): boolean {
	return Boolean(env.PIPEDRIVE_API_TOKEN && env.PIPEDRIVE_DOMAIN);
}

async function findPersonByEmail(env: PipedriveEnv, email: string): Promise<{ id: number } | null> {
	try {
		const url = `${baseUrl(env)}/v2/persons/search?term=${encodeURIComponent(email)}&fields=email&exact_match=true`;
		const res = await fetch(url, { headers: headers(env) });
		if (!res.ok) return null;
		const json = (await res.json()) as { data?: { items?: { item?: { id?: number } }[] } };
		const id = json.data?.items?.[0]?.item?.id;
		return typeof id === 'number' ? { id } : null;
	} catch {
		return null;
	}
}

// Looks up an existing Person by email first so repeat submissions (e.g. the same visitor
// signing up for the newsletter and later requesting a BOV) update one CRM record instead of
// creating duplicates. Falls through to creating a new Person if no match is found or the
// lookup itself fails.
export async function createPerson(
	env: PipedriveEnv,
	input: { name: string; email?: string; phone?: string }
): Promise<{ id: number } | null> {
	if (input.email) {
		const existing = await findPersonByEmail(env, input.email);
		if (existing) return existing;
	}

	const body: Record<string, unknown> = { name: input.name };
	if (input.email) body.emails = [{ value: input.email, primary: true, label: 'work' }];
	if (input.phone) body.phones = [{ value: input.phone, primary: true, label: 'work' }];

	const res = await fetch(`${baseUrl(env)}/v2/persons`, {
		method: 'POST',
		headers: headers(env),
		body: JSON.stringify(body),
	});

	if (!res.ok) return null;
	const json = (await res.json()) as { data?: { id: number } };
	return json.data ? { id: json.data.id } : null;
}

type LeadInput = { title: string; personId: number; note?: string };

// POSTs to Pipedrive and reports a failure as text instead of failing silently.
async function post(env: PipedriveEnv, path: string, body: unknown): Promise<{ res: Response; error: null } | { res: null; error: string }> {
	try {
		const res = await fetch(`${baseUrl(env)}${path}`, { method: 'POST', headers: headers(env), body: JSON.stringify(body) });
		if (res.ok) return { res, error: null };
		const detail = await res.text().catch(() => '');
		return { res: null, error: `HTTP ${res.status} ${detail.slice(0, 600)}` };
	} catch (err) {
		return { res: null, error: String(err).slice(0, 600) };
	}
}

// If the lead or its note cannot be saved, keep what the visitor submitted as a note on the contact, with the reason.
async function saveBackupNote(env: PipedriveEnv, input: LeadInput, problem: string): Promise<void> {
	console.error('Pipedrive lead sync problem:', { title: input.title, personId: input.personId, problem });
	const content = [`WEBSITE LEAD NEEDS ATTENTION. ${problem}`, `Lead title: ${input.title}`, input.note ?? ''].filter(Boolean).join('\n');
	const backup = await post(env, '/v1/notes', { content, person_id: input.personId });
	if (backup.error) console.error('Pipedrive backup note failed:', { personId: input.personId, error: backup.error });
}

export async function createLead(env: PipedriveEnv, input: LeadInput): Promise<boolean> {
	const lead = await post(env, '/v1/leads', { title: input.title, person_id: input.personId });
	if (!lead.res) {
		await saveBackupNote(env, input, `The lead was not created. Pipedrive said: ${lead.error}`);
		return false;
	}
	if (!input.note) return true;

	const json = (await lead.res.json().catch(() => ({}))) as { data?: { id: string } };
	const leadId = json.data?.id;
	if (!leadId) {
		await saveBackupNote(env, input, 'The lead was created, but Pipedrive returned no lead ID for its note.');
		return true;
	}

	const note = await post(env, '/v1/notes', { content: input.note, lead_id: leadId });
	if (note.error) await saveBackupNote(env, input, `The lead was created, but its note failed. Pipedrive said: ${note.error}`);

	return true;
}
