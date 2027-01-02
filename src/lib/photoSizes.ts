// Adds srcset and sizes to a property photo, so the browser downloads a copy that fits the space it fills.
// The copies come from scripts/make-photo-sizes.mjs. If an original was added or replaced without rerunning that
// script, its copies are ignored and the original is served, so a page never shows an outdated photo.
import fs from 'node:fs';
import path from 'node:path';
import manifest from '../data/photoSizes.json';

const photos = manifest as Record<string, { width: number; bytes: number; widths: number[] }>;

const entryFor = (src?: string) => {
	const entry = src ? photos[src] : undefined;
	if (!src || !entry || entry.widths.length === 0) return undefined;
	const file = path.join(process.cwd(), 'public', src);
	return fs.existsSync(file) && fs.statSync(file).size === entry.bytes ? entry : undefined;
};

const copy = (src: string, w: number) => src.replace('/images/listings/', '/images/sized/').replace(/\.[^.]+$/, `-${w}.webp`);

// The newest phones ask for three dots per point, which triples a photo's weight for a difference nobody can see. They get two.
const forPhones = (sizes: string) => {
	const phone = sizes.match(/^(?:\(max-width: \d+px\) )?(\d+)vw/);
	return phone ? `(max-width: 700px) and (min-resolution: 2.5dppx) ${Math.round(Number(phone[1]) * 0.67)}vw, ${sizes}` : sizes;
};

// Use as <img src={src} {...photoSizes(src, '(max-width: 640px) 100vw, 400px')} />
export function photoSizes(src: string | undefined, sizes: string): { srcset?: string; sizes?: string } {
	const entry = entryFor(src);
	if (!src || !entry) return {};
	return { srcset: [...entry.widths.map((w) => `${copy(src, w)} ${w}w`), `${src} ${entry.width}w`].join(', '), sizes: forPhones(sizes) };
}

// The smallest copy, for thumbnails.
export function smallPhoto(src?: string): string | undefined {
	const entry = entryFor(src);
	return src && entry ? copy(src, entry.widths[0]) : src;
}
