// Makes smaller copies of the property photos so cards and galleries do not download the full-size files.
// Run from the project root after adding or replacing a photo in public/images/listings:
//
//   node scripts/make-photo-sizes.mjs
//
// Originals are never changed. Copies go to public/images/sized/<same path>-<width>.webp and are listed in
// src/data/photoSizes.json, which src/lib/photoSizes.ts reads at build time. Photos that have not changed are skipped.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'public/images/listings';
const OUT = 'public/images/sized';
const MANIFEST = 'src/data/photoSizes.json';
const WIDTHS = [480, 800, 1200];

const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const next = {};
const keep = new Set();
let made = 0;

const files = fs
	.readdirSync(SRC, { recursive: true })
	.map((f) => String(f).replaceAll('\\', '/'))
	.filter((f) => /\.(webp|avif|jpe?g|png)$/i.test(f) && !/-thumb\.|(^|\/)email\.jpg$/.test(f))
	.sort();

for (const f of files) {
	const full = path.join(SRC, f);
	const bytes = fs.statSync(full).size;
	const key = `/images/listings/${f}`;
	const base = f.replace(/\.[^.]+$/, '');
	const file = (w) => path.join(OUT, `${base}-${w}.webp`);
	const prev = old[key];
	if (prev && prev.bytes === bytes && prev.widths.every((w) => fs.existsSync(file(w)))) {
		next[key] = prev;
	} else {
		const { width } = await sharp(full).rotate().toBuffer({ resolveWithObject: true }).then((r) => r.info);
		const widths = [];
		for (const w of WIDTHS.filter((x) => x < width * 0.9)) {
			const buf = await sharp(full).rotate().resize({ width: w }).webp({ quality: 78, effort: 6 }).toBuffer();
			// A copy that is not clearly smaller than the original is not worth serving.
			if (buf.length > bytes * 0.85) continue;
			fs.mkdirSync(path.dirname(file(w)), { recursive: true });
			fs.writeFileSync(file(w), buf);
			widths.push(w);
			made++;
		}
		next[key] = { width, bytes, widths };
	}
	next[key].widths.forEach((w) => keep.add(path.normalize(file(w))));
}

// Remove copies whose original is gone.
if (fs.existsSync(OUT)) {
	for (const f of fs.readdirSync(OUT, { recursive: true })) {
		const p = path.join(OUT, String(f));
		if (fs.statSync(p).isFile() && !keep.has(path.normalize(p))) fs.unlinkSync(p);
	}
}
fs.writeFileSync(MANIFEST, JSON.stringify(next, null, '\t') + '\n');
console.log(`${files.length} photos, ${made} smaller copies made`);
