// Which "Los Angeles at dusk" photo sits behind each page's header, and the cover picture of each article.
// The pictures come from scripts/make-scenes.mjs (source photos and crops in src/data/scenes.json).
import data from '../data/scenes.json';

const byPath: [RegExp, keyof typeof data.scenes][] = [
	[/^\/$/, 'clouds'],
	[/^\/about\//, 'downtown'],
	[/^\/(josh-kaplan|troy-lucero)\//, 'wilshire'],
	[/^\/contact\//, 'clouds'],
	[/^\/(es\/testimonios|testimonials)\//, 'burlington'],
	[/^\/case-studies\/$/, 'gramercy'],
	[/^\/listings\/$/, 'valley'],
	[/^\/closed-sales\/map\//, 'city'],
	[/^\/land-for-development\//, 'site'],
	[/^\/broker-opinion-of-value\//, 'harvard'],
	[/^\/(es\/intercambios-1031|1031-exchanges)\//, 'avenue'],
	[/^\/(es\/ventas-de-fideicomisos-y-herencias|trust-and-estate-sales)\//, 'courtyard'],
	[/^\/(es\/)?triple-net-dst\//, 'ocean'],
	[/^\/(es\/vender-edificio.*|es\/como-vendemos.*|sell-apartment-building.*)\//, 'towers'],
	[/^\/submarkets\//, 'towers'],
	[/^\/submarket-reports\//, 'valley'],
	[/^\/market-report\//, 'downtown'],
	[/^\/property-value\//, 'harvard'],
	[/^\/measure-ula-calculator\//, 'city'],
	[/^\/rent-increase-calculator\//, 'morrison'],
	[/^\/(es\/recursos|resources)\//, 'wilshire'],
	[/^\/owner-guides\//, 'lockwood'],
	[/^\/(es\/)?insights\/$/, 'clouds'],
	[/^\/(es\/preguntas-frecuentes|faqs)\//, 'stairs'],
	[/^\/spanish-speaking.*\//, 'westmoreland'],
	[/^\/(thank-you|es\/gracias|404)/, 'downtown'],
];

export function sceneFor(pathname: string): { large: string; small: string } | undefined {
	const name = byPath.find(([re]) => re.test(pathname))?.[1];
	// Phones get a lighter copy (-phone) made by scripts/make-scenes.mjs.
	// The land page moves its camera across the whole photo, so phones get the whole picture too, in a lighter copy
	// (site.webp at 1300 px wide, made by hand with sharp; redo it if site.webp changes).
	return name && { large: `/images/scenes/${name}.webp`, small: `/images/scenes/${name}-phone.webp` };
}

// Spanish articles share the cover of the English article they mirror; the four written in Spanish first borrow one.
const spanishOnly: Record<string, string> = {
	'puedo-vender-mi-edificio-de-apartamentos-sin-corredor': 'how-to-choose-a-multifamily-broker-in-los-angeles',
	'cuanto-cuesta-vender-un-edificio-de-apartamentos-comision-y-costos': 'how-to-value-an-apartment-building-in-los-angeles',
	'traspasar-el-edificio-a-mis-hijos-o-venderlo-proposicion-19': 'prop-19-inherited-rental-property-apartment-building',
	'que-pasa-con-mis-inquilinos-si-vendo-el-edificio': 'selling-la-apartment-building-with-tenants-rent-control',
};

export function coverFor(slug: string, enSlug?: string): { src: string; srcset: string } | undefined {
	const key = [enSlug, slug, spanishOnly[slug]].find((k) => k && k in data.covers);
	return key ? { src: `/images/covers/${key}-sm.webp`, srcset: `/images/covers/${key}-sm.webp 560w, /images/covers/${key}.webp 1200w` } : undefined;
}
