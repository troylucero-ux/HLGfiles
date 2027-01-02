// Makes the "Los Angeles at dusk" pictures: page headers (public/images/scenes) and article covers (public/images/covers).
// Each one is one of our own photos, listed in src/data/scenes.json (crop = left, top, width, height as fractions). The photo's
// light and dark areas are mapped to the colors of the homepage skyline and mixed with some of its original color.
//
//   node scripts/make-scenes.mjs          makes the missing ones
//   node scripts/make-scenes.mjs --all    remakes everything
import fs from 'node:fs';
import sharp from 'sharp';

const ALL = process.argv.includes('--all');
const { covers, scenes } = JSON.parse(fs.readFileSync('src/data/scenes.json', 'utf8'));
const stops = [[0, [6, 18, 38]], [0.22, [18, 38, 72]], [0.45, [72, 66, 112]], [0.65, [158, 98, 122]], [0.84, [236, 168, 132]], [1, [255, 232, 206]]];
const lut = Array.from({ length: 256 }, (_, i) => {
	const t = i / 255;
	let k = 1;
	while (t > stops[k][0]) k++;
	const [a, A] = stops[k - 1];
	const [b, B] = stops[k];
	return A.map((v, c) => v + ((B[c] - v) * (t - a)) / (b - a));
});

async function dusk({ src, crop }, w, h, mix) {
	let img = sharp(`public${src}`);
	const m = await sharp(`public${src}`).metadata();
	if (crop) img = img.extract({ left: Math.round(crop[0] * m.width), top: Math.round(crop[1] * m.height), width: Math.floor(crop[2] * m.width), height: Math.floor(crop[3] * m.height) });
	const { data, info } = await img.resize(w, h, { fit: 'cover', kernel: 'lanczos3' }).removeAlpha().normalise({ lower: 1, upper: 99 }).raw().toBuffer({ resolveWithObject: true });
	for (let i = 0; i < data.length; i += 3) {
		const light = Math.pow((0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255, 1.25);
		const tone = lut[Math.min(255, Math.round(light * 255))];
		for (let c = 0; c < 3; c++) data[i + c] = tone[c] * mix + data[i + c] * (1 - mix) * (0.78 + 0.22 * light);
	}
	return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).modulate({ saturation: 1.08 }).png().toBuffer();
}

async function make(kind, name, spec, w, h, small, mix, quality) {
	const out = `public/images/${kind}/${name}.webp`;
	if (!ALL && fs.existsSync(out)) return;
	const full = await dusk(spec, w, h, mix);
	await sharp(full).webp({ quality }).toFile(out);
	await sharp(full).resize(...small).webp({ quality }).toFile(out.replace('.webp', '-sm.webp'));
	// The phone copy behind page headers. Very slightly softened, which saves a third of the weight and does not show under the header's shading.
	if (kind === 'scenes' && name !== 'site') await sharp(full).resize(720, 810, { fit: 'cover' }).blur(0.4).webp({ quality: 40, effort: 6, smartSubsample: true }).toFile(out.replace('.webp', '-phone.webp'));
	console.log(kind, name, Math.round(fs.statSync(out).size / 1024) + ' KB');
}

fs.mkdirSync('public/images/scenes', { recursive: true });
fs.mkdirSync('public/images/covers', { recursive: true });
await Promise.all([
	...Object.entries(scenes).map(([n, s]) => make('scenes', n, s, 1800, 1000, [800, 900, { fit: 'cover' }], 0.72, 42)),
	...Object.entries(covers).map(([n, s]) => make('covers', n, s, 1200, 800, [560, 373], 0.62, 68)),
]);
