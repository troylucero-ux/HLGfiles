// Makes the small JPG photo used at the top of the Offering Memorandum email, one per listing that has an OM.
// Email programs such as Outlook cannot show the site's WebP/AVIF photos, so the email uses public/images/listings/<slug>/email.jpg.
// Run after adding a listing with an OM:   node scripts/make-om-email-photos.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = await readFile(join(root, 'src/data/listings.ts'), 'utf8');
const omSource = await readFile(join(root, 'worker/om-files.ts'), 'utf8');

const slugs = [...omSource.matchAll(/^\s*'([a-z0-9-]+)':/gm)].map((m) => m[1]);
for (const slug of slugs) {
	const block = source.slice(source.indexOf(`slug: '${slug}'`));
	const image = block.match(/image:\s*'([^']+)'/)?.[1];
	if (!image) {
		console.log(`skip  ${slug}: no image`);
		continue;
	}
	const out = join(root, 'public/images/listings', slug, 'email.jpg');
	await sharp(join(root, 'public', image)).resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
	console.log(`made  ${slug}/email.jpg`);
}
