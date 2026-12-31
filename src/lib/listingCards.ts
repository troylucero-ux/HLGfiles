// What the Listings page shows for each building: photos, price and the key figures.
import { listings, type Listing } from '../data/listings';
import { formatPriceFull } from './format';

// "New" for 21 days after a listing's listedOn date.
const isNew = (d?: string) => Boolean(d) && Date.now() - new Date(d as string).getTime() < 21 * 864e5;
const flag = (l: Listing) => (l.status === 'in-escrow' ? 'In escrow' : l.status === 'pending' ? 'Pending' : isNew(l.listedOn) ? 'New' : '');

// Available (and pending) first, in escrow last. Within each group the order in listings.ts is kept, newest first.
const rank = (l: Listing) => (l.status === 'in-escrow' ? 1 : 0);
export const cards = listings
	.filter((l) => l.status !== 'off-market')
	.sort((a, b) => rank(a) - rank(b))
	.map((l) => ({
		...l,
		escrow: l.status === 'in-escrow',
		flag: flag(l),
		href: `/listings/${l.slug}/`,
		place: l.neighborhood ?? l.city,
		price: l.askingPrice ? formatPriceFull(l.askingPrice) : 'Contact for pricing',
		// The first gallery photo is usually the same view as the main one, so it is left out.
		photos: [
			...(l.image ? [{ src: l.image, caption: '' }] : []),
			...(l.gallery ?? []).slice(1, 6).map((g) => ({ src: `/images/listings/${l.slug}/gallery/${g.file}.webp`, caption: g.caption })),
		],
		figures: [
			l.units && [String(l.units), 'units'],
			l.capRate && [`${l.capRate}%`, 'cap rate'],
			l.pricePerUnit && [formatPriceFull(l.pricePerUnit), 'per unit'],
			l.grm && [String(l.grm), 'GRM'],
			!l.capRate && l.pricePerSqft && [`$${l.pricePerSqft}`, 'per square foot'],
			l.yearBuilt && [String(l.yearBuilt), 'built'],
		]
			.filter((f): f is string[] => Boolean(f))
			.slice(0, 4),
	}));
