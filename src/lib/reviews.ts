import { testimonials } from '../data/site';

// Reviews ready to show: the name on its own, and the quote split around its key phrase so the phrase can be marked.
export const reviews = testimonials.map((t) => {
	const i = t.attribution.indexOf(', ');
	const name = i > 0 ? t.attribution.slice(0, i) : t.attribution;
	const at = t.quote.indexOf(t.pull);
	return {
		...t,
		name,
		// Keeps "9-unit" on one line.
		shown: t.pull.replace(/(\d)-/g, '$1\u2011'),
		isGoogle: t.attribution.endsWith('Google Review'),
		before: t.quote.slice(0, at),
		after: t.quote.slice(at + t.pull.length),
	};
});

export const pick = (names: string[]) => names.map((n) => reviews.find((r) => r.name === n)!).filter(Boolean);
export const STAR = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z';
