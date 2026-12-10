// Confirms the unit count a visitor types into the Property Value Calculator against Los Angeles County's public parcel
// records (the Assessor's parcel layer, about 2.4 million parcels, free, no key). The calculator only shows an estimate when
// the units the visitor typed are within ONE of the county's count, which stops people from typing a random real address
// nearby with their own building's details. Plus or minus one covers non-conforming units and ADUs the county misses.
//
// What the visitor sees never includes the county's numbers: the page only learns "match", "mismatch", "not_found" and so on.
// The Pipedrive note gets the county's figures so a broker can see what happened.
//
// Limits of the data: the county only covers Los Angeles County; a brand-new building can be missing or show no units yet;
// a building on several parcels or with a range address (4412-4414) is added up across the parcels found.

export type UnitCheck =
	| { status: 'match' | 'mismatch'; countyUnits: number; countyYear: number | null; countyAddress: string; apns: string[] }
	| { status: 'no_units'; countyAddress: string; apns: string[] } // parcel found, but the county lists no residential units
	| { status: 'not_found' } // no parcel at that house number and street
	| { status: 'unchecked' }; // the county service did not answer, or the address could not be read

export const UNIT_TOLERANCE = 1;

const PARCEL_URL = 'https://public.gis.lacounty.gov/public/rest/services/LACounty_Cache/LACounty_Parcel/MapServer/0/query';
const DIRECTIONS: Record<string, string> = { N: 'N', S: 'S', E: 'E', W: 'W', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W' };
const SUFFIXES = new Set([
	'ST', 'STREET', 'AVE', 'AVENUE', 'BLVD', 'BOULEVARD', 'DR', 'DRIVE', 'PL', 'PLACE', 'RD', 'ROAD', 'WAY', 'LN', 'LANE', 'CT', 'COURT',
	'TER', 'TERRACE', 'CIR', 'CIRCLE', 'PKWY', 'PARKWAY', 'HWY', 'HIGHWAY', 'TRL', 'TRAIL', 'WALK',
]);

type Parsed = { numbers: string[]; direction: string | null; core: string[]; zip: string | null; cityText: string };

// "1216 N Flores St, West Hollywood, CA 90069, USA" -> numbers ["1216"], direction "N", core ["FLORES"], zip "90069"
export function parseStreetAddress(raw: string): Parsed | null {
	const upper = raw.toUpperCase().replace(/[.#]/g, ' ');
	const [streetPart, ...rest] = upper.split(',');
	const street = streetPart.replace(/\s+/g, ' ').trim();
	const m = street.match(/^(\d+)(?:\s*[-&]\s*(\d+))?\s+(.+)$/);
	if (!m) return null;
	let words = m[3].split(' ');
	// Drop a unit or apartment number at the end ("APT 4", "UNIT B", "#3" became " 3").
	const unitAt = words.findIndex((w) => ['APT', 'UNIT', 'STE', 'SUITE'].includes(w));
	if (unitAt > 0) words = words.slice(0, unitAt);
	let direction: string | null = null;
	if (words.length > 1 && DIRECTIONS[words[0]]) direction = DIRECTIONS[words.shift()!];
	if (words.length > 1 && SUFFIXES.has(words[words.length - 1])) words = words.slice(0, -1);
	// "Saint" and "St" at the start of a street name are written "ST" by the county.
	if (words[0] === 'SAINT') words[0] = 'ST';
	if (!words.length) return null;
	const zip = upper.match(/\b(9\d{4})\b/)?.[1] ?? null;
	return { numbers: [m[1], m[2]].filter((n): n is string => Boolean(n)), direction, core: words, zip, cityText: rest.join(' ') };
}

type ParcelRecord = {
	APN?: string;
	SitusHouseNo?: string;
	SitusDirection?: string;
	SitusStreet?: string;
	SitusCity?: string;
	SitusZIP?: string;
	SitusFullAddress?: string;
	YearBuilt1?: string | null;
	Units1?: number | null;
	Units2?: number | null;
	Units3?: number | null;
	Units4?: number | null;
	Units5?: number | null;
};

async function queryParcels(p: Parsed, numbers: string[], timeoutMs: number): Promise<ParcelRecord[]> {
	const safe = (s: string) => s.replace(/'/g, "''");
	const where = `SitusHouseNo IN (${numbers.map((n) => `'${safe(n)}'`).join(',')}) AND SitusStreet LIKE '${safe(p.core[0])} %'`;
	const url = new URL(PARCEL_URL);
	url.searchParams.set('where', where);
	url.searchParams.set(
		'outFields',
		'APN,SitusHouseNo,SitusDirection,SitusStreet,SitusCity,SitusZIP,SitusFullAddress,YearBuilt1,Units1,Units2,Units3,Units4,Units5'
	);
	url.searchParams.set('resultRecordCount', '200');
	url.searchParams.set('returnGeometry', 'false');
	url.searchParams.set('f', 'json');
	const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
	if (!res.ok) throw new Error(`County parcel service returned ${res.status}`);
	const data = (await res.json()) as { error?: unknown; features?: { attributes: ParcelRecord }[] };
	if (data.error) throw new Error('County parcel query error');
	return (data.features ?? []).map((f) => f.attributes);
}

const trim = (s: string | null | undefined) => (s ?? '').trim();
const mainUnitsOf = (r: ParcelRecord) => Number(r.Units1) || 0;
const unitsOf = (r: ParcelRecord) => [r.Units1, r.Units2, r.Units3, r.Units4, r.Units5].reduce<number>((sum, u) => sum + (Number(u) || 0), 0);

// Keep parcels on the same street (whole street name, not just the first letters), and narrow by direction, ZIP and city
// when the visitor gave them. Each narrowing step is skipped if it would leave nothing, since visitors often type a
// neighborhood name ("Van Nuys") where the county writes "Los Angeles".
function candidates(records: ParcelRecord[], p: Parsed): ParcelRecord[] {
	let list = records.filter((r) => {
		let words = trim(r.SitusStreet).split(/\s+/);
		if (words.length > 1 && SUFFIXES.has(words[words.length - 1])) words = words.slice(0, -1);
		return words.join(' ') === p.core.join(' ');
	});
	const narrow = (keep: (r: ParcelRecord) => boolean) => {
		const next = list.filter(keep);
		if (next.length) list = next;
	};
	if (p.direction) narrow((r) => !trim(r.SitusDirection) || trim(r.SitusDirection) === p.direction);
	if (p.zip) narrow((r) => trim(r.SitusZIP).startsWith(p.zip!));
	if (p.cityText.trim()) narrow((r) => {
		const city = trim(r.SitusCity).replace(/\s+CA$/, '');
		return Boolean(city) && p.cityText.includes(city);
	});
	return list;
}

export async function checkUnits(address: string, typedUnits: number, timeoutMs = 6000): Promise<UnitCheck> {
	const p = parseStreetAddress(address);
	if (!p) return { status: 'unchecked' };
	let list: ParcelRecord[];
	try {
		list = candidates(await queryParcels(p, p.numbers, timeoutMs), p);
		// The county files some buildings under one house number of a range (14652 where the building is also 14654). If
		// nothing is at the typed number, look 2 and 4 numbers either side on the same side of the street, nearest first.
		if (!list.length && p.numbers.length === 1) {
			const n = Number(p.numbers[0]);
			const nearby = [n - 2, n + 2, n - 4, n + 4].filter((x) => x > 0).map(String);
			const found = candidates(await queryParcels(p, nearby, timeoutMs), p);
			for (const num of nearby) {
				const at = found.filter((r) => trim(r.SitusHouseNo) === num);
				if (at.length) {
					list = at;
					break;
				}
			}
		}
	} catch (err) {
		console.error('County parcel lookup failed:', err);
		return { status: 'unchecked' };
	}
	if (!list.length) return { status: 'not_found' };

	// Group parcels into buildings: same street and ZIP, any of the typed house numbers. A range address (4412-4414) or a
	// building split over several parcels is one group whose units are added up. Two different streets with the same name
	// (520 N La Brea in Los Angeles and in Inglewood) stay separate groups.
	const groups = new Map<string, ParcelRecord[]>();
	for (const r of list) {
		const key = `${trim(r.SitusDirection)}|${trim(r.SitusStreet)}|${trim(r.SitusZIP).slice(0, 5)}`;
		groups.set(key, [...(groups.get(key) ?? []), r]);
	}
	const buildings = [...groups.values()].map((parcels) => {
		const units = parcels.reduce((sum, r) => sum + unitsOf(r), 0);
		// The county lists a back house or ADU as a second building; owners often count only the main building.
		const mainUnits = parcels.reduce((sum, r) => sum + mainUnitsOf(r), 0);
		const years = parcels.map((r) => Number(r.YearBuilt1)).filter((y) => y > 1800);
		return {
			units,
			mainUnits,
			year: years.length ? Math.min(...years) : null,
			address: trim(parcels[0].SitusFullAddress),
			apns: parcels.map((r) => trim(r.APN)).filter(Boolean),
		};
	});

	const withUnits = buildings.filter((b) => b.units > 0);
	if (!withUnits.length) return { status: 'no_units', countyAddress: buildings[0].address, apns: buildings.flatMap((b) => b.apns) };
	// Closest building to what was typed decides the answer; either its total or its main building may match.
	const gap = (b: (typeof withUnits)[number]) => Math.min(Math.abs(b.units - typedUnits), Math.abs(b.mainUnits - typedUnits));
	const best = withUnits.reduce((a, b) => (gap(b) < gap(a) ? b : a));
	return {
		status: gap(best) <= UNIT_TOLERANCE ? 'match' : 'mismatch',
		countyUnits: best.units,
		countyYear: best.year,
		countyAddress: best.address,
		apns: best.apns,
	};
}

// One line for the Pipedrive note.
export function describeUnitCheck(check: UnitCheck | null, typedUnits: string | undefined): string {
	if (!check) return 'County unit check: not run.';
	const typed = typedUnits ? `${typedUnits} units entered` : 'no units entered';
	switch (check.status) {
		case 'match':
		case 'mismatch':
			return `County unit check: ${check.status === 'match' ? 'MATCHED' : 'DID NOT MATCH'} (${typed}; county record ${check.countyAddress}, APN ${check.apns.join(', ')}: ${check.countyUnits} units, year built ${check.countyYear ?? 'not listed'}).`;
		case 'no_units':
			return `County unit check: could not confirm (${typed}; county record ${check.countyAddress}, APN ${check.apns.join(', ')} lists no residential units, possibly new construction or not an apartment building).`;
		case 'not_found':
			return `County unit check: address not found in the LA County parcel records (${typed}).`;
		case 'unchecked':
			return `County unit check: county records could not be reached, so the estimate was shown without the check (${typed}).`;
	}
}
