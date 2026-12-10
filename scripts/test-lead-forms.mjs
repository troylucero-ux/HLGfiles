// Checks that every website lead form still creates a Pipedrive contact, lead and note.
// Run before publishing any change in worker/:   npm run test:forms
//
// Pipedrive and the address services are faked: nothing leaves this computer and no test records are created.
// Why it exists: in November 2026 the value calculator saved a contact but no lead for weeks, because one import was
// missing. The build did not catch it and the website still told the visitor everything was fine.
//
// It only catches problems in the code it runs, and it cannot tell whether the real Pipedrive account, token or
// field names still work. A live submission is the only proof of that.
//
// Optional argument: a different worker folder to test (it needs src/data beside it, like the project).

import { build } from 'esbuild';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const workerDir = resolve(process.argv[2] ?? join(root, 'worker'));

// Routes that do not create leads, so they are not tested here. A new route must be tested or added to this list.
// (/api/om-open is the link inside the OM email, not a form. The emailed-OM case below clicks it. /api/valuation-check only
// answers whether the unit count matches county records; the calculator lead itself goes to /api/valuation-lead.)
const NOT_LEAD_FORMS = ['/api/chat', '/api/newsletter', '/api/verify-address', '/api/om-open', '/api/valuation-check'];

const source = { landing: '/start/', page: '/form-page/', referrer: '', utm_source: 'facebook', utm_medium: 'social', utm_campaign: 'test-campaign', utm_content: '', utm_term: '', click_id: '', click_id_type: '', cta: '', ctaPage: '' };
const SOURCE_LINES = ['Lead source: facebook / social / campaign test-campaign', 'First page visited: /start/'];
const address = '100 Example St, Los Angeles, CA 90005';
const contact = { name: 'Test Person', email: 'test@example.com', privacyConsent: true, source };

const calculator = { address, submarket: 'Koreatown', monthlyGrossRents: '15000', yearBuilt: '1965', units: '10', estimateLow: '$1.31M', estimateHigh: '$1.91M', compCount: '21', compArea: 'Koreatown (built before 1978)', source };
const calculatorNote = [address, 'Submarket Selected: Koreatown', 'Monthly Gross Rent Entered: 15000', 'Year Built: 1965', 'Units: 10', 'Estimated Range Shown: $1.31M - $1.91M', 'Based on 21 comps'];
const valuationRequest = { ...contact, address, monthlyGrossRents: '15000' };
const saticoy = '15835-15837-saticoy-st-los-angeles-ca-91406';

const cases = [
	{ label: 'Value calculator, Google address', route: '/api/valuation-lead', body: { ...calculator, addressSource: 'google' }, title: 'Valuation Calculator - ', note: calculatorNote },
	{ label: 'Value calculator, typed address', route: '/api/valuation-lead', body: calculator, title: 'Valuation Calculator - ', note: calculatorNote },
	{ label: 'Value calculator, units not confirmed', route: '/api/valuation-lead', body: { ...calculator, estimateLow: undefined, estimateHigh: undefined, compCount: undefined, compArea: undefined, unitCheck: 'mismatch' }, title: '[UNITS NOT CONFIRMED] Valuation Calculator - ', note: [address, 'Units: 10', 'County unit check:', 'No estimate shown: the unit count could not be confirmed'] },
	{ label: 'Valuation request, Google address', route: '/api/bov-lead', body: { ...valuationRequest, addressSource: 'google', language: 'Spanish' }, title: 'BOV Request - Test Person', note: [address, 'test@example.com', 'Monthly Gross Rents: 15000', 'Preferred language: Spanish'] },
	{ label: 'Valuation request, typed address', route: '/api/bov-lead', body: valuationRequest, title: 'BOV Request - Test Person', note: [address, 'test@example.com', 'Monthly Gross Rents: 15000'] },
	{ label: 'Offering memorandum download', route: '/api/om-lead', body: { firstName: 'Test', lastName: 'Person', email: 'test@example.com', property: saticoy, privacyConsent: true, source }, title: 'OM Download: ', note: ['test@example.com', 'Property: '], reply: (r) => (r.omUrl ? null : 'the visitor got no memorandum link') },
	// With RESEND_API_KEY set the memorandum is emailed (no link on the page). The email must carry the fact box, the photo and the
	// tracked PDF link, and clicking that link must note "EMAIL CONFIRMED" on the lead and redirect to the PDF.
	{
		label: 'Offering memorandum download, emailed',
		route: '/api/om-lead',
		env: { RESEND_API_KEY: 'fake-key' },
		body: { firstName: 'Test', lastName: 'Person', email: 'test@example.com', property: saticoy, privacyConsent: true, source },
		title: 'OM Download: ',
		note: ['test@example.com', 'Property: '],
		reply: (r) => (r.emailed && !r.omUrl ? null : 'the visitor should be told to check their email and get no download link'),
		followUp: true,
	},
	{ label: 'Offering memorandum request', route: '/api/om-lead', body: { ...contact, message: 'Please send the memorandum.' }, title: 'OM Request: Test Person', note: ['test@example.com', 'Please send the memorandum.'] },
	{ label: '1031 consult', route: '/api/1031-lead', body: { ...contact, stage: 'Just exploring', interest: 'Apartments', timing: 'Not sure yet' }, title: '1031 Consult: Test Person', note: ['test@example.com', 'Just exploring', 'Apartments', 'Not sure yet'] },
	{ label: 'Buyer list', route: '/api/buyer-list', body: contact, title: 'Buyer List: Test Person', note: ['test@example.com', 'Consent given'] },
];

const outDir = await mkdtemp(join(tmpdir(), 'lead-forms-'));
const failures = [];
const realConsole = { log: console.log, error: console.error };

try {
	const built = await build({ entryPoints: [join(workerDir, 'index.ts')], bundle: true, format: 'esm', platform: 'node', nodePaths: [join(root, 'node_modules')], write: false, logLevel: 'silent' });
	const bundle = join(outDir, 'worker.mjs');
	await writeFile(bundle, built.outputFiles[0].text);
	const worker = (await import(pathToFileURL(bundle).href)).default;

	const routes = [...(await readFile(join(workerDir, 'index.ts'), 'utf8')).matchAll(/['"](\/api\/[\w-]+)['"]/g)].map((m) => m[1]);
	for (const route of routes) {
		if (!NOT_LEAD_FORMS.includes(route) && !cases.some((c) => c.route === route)) failures.push(`${route} is a new route with no test. Add one to scripts/test-lead-forms.mjs.`);
	}

	// A plain visit to a form address (what Google does) goes to the form's page, not an error.
	for (const route of new Set(cases.map((c) => c.route))) {
		const visit = await worker.fetch(new Request(`https://test.invalid${route}`), {});
		if (visit.status !== 301) failures.push(`visiting ${route} answered ${visit.status} instead of redirecting`);
	}

	// Sends one submission with a fake Pipedrive. rejectLead imitates Pipedrive refusing to create the lead.
	function fakeNetwork(rejectLead) {
		const posts = [];
		const errors = [];
		globalThis.fetch = async (url, options = {}) => {
			const { pathname, host } = new URL(url);
			const method = options.method ?? 'GET';
			if (method === 'POST') posts.push({ path: pathname, host, body: JSON.parse(options.body) });
			if (pathname.endsWith('/search')) return new Response(JSON.stringify({ data: { items: [] } }));
			if (pathname.endsWith('/persons')) return new Response(JSON.stringify({ data: { id: 5 } }), { status: 201 });
			if (pathname.endsWith('/leads') && rejectLead) return new Response(JSON.stringify({ error: 'test rejection' }), { status: 400 });
			return new Response(JSON.stringify({ data: { id: 'test-lead-id' } }), { status: 201 });
		};
		console.log = () => {};
		console.error = (...parts) => errors.push(parts.map((p) => (p instanceof Error ? String(p) : typeof p === 'object' ? JSON.stringify(p) : String(p))).join(' '));
		return { posts, errors };
	}

	const envFor = (testCase) => ({ PIPEDRIVE_API_TOKEN: 'fake', PIPEDRIVE_DOMAIN: 'fake', ...(testCase.env ?? {}) });

	async function submit(testCase, rejectLead) {
		const { posts, errors } = fakeNetwork(rejectLead);
		try {
			const request = new Request(`https://test.invalid${testCase.route}`, { method: 'POST', body: JSON.stringify(testCase.body) });
			const response = await worker.fetch(request, envFor(testCase));
			return { status: response.status, reply: await response.json(), posts, errors };
		} finally {
			Object.assign(console, realConsole);
		}
	}

	// For the emailed memorandum: checks the email that went out, then clicks its link.
	async function checkEmail(testCase, normal) {
		const problems = [];
		const email = normal.posts.find((p) => p.host === 'api.resend.com');
		if (!email) return ['no email was sent'];
		const html = email.body.html ?? '';
		if (email.body.to?.[0] !== 'test@example.com') problems.push(`the email went to ${JSON.stringify(email.body.to)}`);
		for (const text of ['Open the Offering Memorandum', '15835-15837 Saticoy St', '$6,400,000', '7.43%', '/images/listings/', 'email.jpg', '/listings/15835']) {
			if (!html.includes(text)) problems.push(`the email is missing: ${text}`);
		}
		const link = html.match(/https:\/\/highlightreg\.com\/api\/om-open\?t=[\w.-]+/)?.[0];
		if (!link) return [...problems, 'the email has no tracked PDF link'];

		const { posts } = fakeNetwork(false);
		try {
			const click = await worker.fetch(new Request(link), envFor(testCase));
			if (click.status !== 302 || !(click.headers.get('location') ?? '').includes('/om/15835-15837-saticoy-st-om-')) problems.push(`the link did not lead to the PDF (${click.status})`);
			const note = posts.find((p) => p.path.endsWith('/notes'));
			if (!note || note.body.lead_id !== 'test-lead-id' || !note.body.content.includes('EMAIL CONFIRMED')) problems.push('opening the link did not add an EMAIL CONFIRMED note to the lead');
			const forged = await worker.fetch(new Request(link.slice(0, -3) + 'abc'), envFor(testCase));
			if (forged.status !== 410) problems.push(`a tampered link was accepted (${forged.status})`);
		} finally {
			Object.assign(console, realConsole);
		}
		return problems;
	}

	for (const testCase of cases) {
		const problems = [];
		const wanted = [...testCase.note, ...SOURCE_LINES];
		const missingFrom = (content) => wanted.filter((text) => !content.includes(text));

		const normal = await submit(testCase, false);
		const sent = (result, end) => result.posts.filter((p) => p.path.endsWith(end));
		if (normal.status !== 200 || !normal.reply.ok) problems.push(`the website answered ${normal.status} ${JSON.stringify(normal.reply)}`);
		if (sent(normal, '/persons').length !== 1) problems.push('no contact was created');
		const lead = sent(normal, '/leads')[0];
		if (!lead) problems.push('no lead was created');
		else if (!lead.body.title.includes(testCase.title) || lead.body.person_id !== 5) problems.push(`the lead is wrong: ${JSON.stringify(lead.body)}`);
		const note = sent(normal, '/notes').find((p) => p.body.lead_id === 'test-lead-id');
		if (!note) problems.push('no note was added to the lead');
		else if (missingFrom(note.body.content).length) problems.push(`the note is missing: ${missingFrom(note.body.content).join(' | ')}`);
		if (testCase.reply?.(normal.reply)) problems.push(testCase.reply(normal.reply));
		if (testCase.followUp) problems.push(...(await checkEmail(testCase, normal)));
		for (const error of normal.errors) problems.push(`the code logged an error: ${error}`);

		const rejected = await submit(testCase, true);
		const backup = sent(rejected, '/notes').find((p) => p.body.person_id === 5);
		if (!backup || !backup.body.content.includes('WEBSITE LEAD NEEDS ATTENTION') || !backup.body.content.includes('test rejection') || missingFrom(backup.body.content).length) {
			problems.push('when Pipedrive refuses the lead, the details are not saved as a backup note on the contact');
		}

		console.log(`${problems.length ? 'FAIL' : 'pass'}  ${testCase.label}`);
		for (const problem of problems) console.log(`        ${problem}`);
		if (problems.length) failures.push(testCase.label);
	}
} catch (err) {
	Object.assign(console, realConsole);
	failures.push(`The test could not run: ${err?.message ?? err}`);
} finally {
	await rm(outDir, { recursive: true, force: true });
}

if (failures.length) {
	console.log(`\nDO NOT PUBLISH. Problems:\n- ${failures.join('\n- ')}`);
	process.exitCode = 1;
} else {
	console.log(`\nAll ${cases.length} form checks passed.`);
}
