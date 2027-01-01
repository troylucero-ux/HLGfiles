// Slugs of the Spanish Insights articles, shared by every postsEs*.ts file so articles can link to each other.
export const ES = {
	paso: 'como-vender-un-edificio-de-apartamentos-en-los-angeles-paso-a-paso',
	impuestos: 'ganancias-de-capital-recuperacion-de-depreciacion-vender-edificio-los-angeles',
	inquilinos: 'vender-edificio-con-inquilinos-control-de-rentas-los-angeles',
	ula: 'medida-ula-2026-umbrales-vender-edificio-de-apartamentos-los-angeles',
	vender: 'debo-vender-mi-edificio-de-apartamentos-en-los-angeles',
	corredor: 'como-elegir-un-corredor-de-edificios-multifamiliares-en-los-angeles',
	valorar: 'como-valorar-un-edificio-de-apartamentos-en-los-angeles',
	bov: 'opinion-de-valor-vs-avaluo-edificio-de-apartamentos',
	ab1482: 'limite-de-rentas-ab-1482-2026-edificios-los-angeles',
	rso: 'aumentos-de-renta-rso-los-angeles-2026',
	intercambio: 'intercambio-1031-hacia-propiedades-triple-net',
	heredado: 'heredo-un-edificio-de-apartamentos-en-los-angeles-que-hacer',
	findeano: 'vender-edificio-de-apartamentos-antes-de-fin-de-ano',
	fourplex: 'vender-un-fourplex-o-edificio-pequeno-en-los-angeles',
	sb721: 'inspeccion-de-balcones-sb-721-edificios-de-apartamentos-los-angeles',
	fueraDelMercado: 'vender-edificio-de-apartamentos-fuera-del-mercado-o-anunciarlo-los-angeles',
	servicios: 'recibos-de-servicios-fugas-de-agua-valor-edificio-de-apartamentos-los-angeles',
	ab628: 'ley-ab-628-estufa-y-refrigerador-unidades-de-renta-california',
	sb1365: 'sb-1365-limite-de-rentas-de-emergencia-todos-los-contratos-california',
	aire: 'aire-acondicionado-regla-de-82-grados-edificios-de-apartamentos-los-angeles',
	sinCorredor: 'puedo-vender-mi-edificio-de-apartamentos-sin-corredor',
	costos: 'cuanto-cuesta-vender-un-edificio-de-apartamentos-comision-y-costos',
	hijos: 'traspasar-el-edificio-a-mis-hijos-o-venderlo-proposicion-19',
	inquilinosVenta: 'que-pasa-con-mis-inquilinos-si-vendo-el-edificio',
	ulaConservar: 'medida-ula-conservar-o-vender-edificio-de-apartamentos-los-angeles',
	ulaLinea: 'medida-ula-ventas-de-apartamentos-justo-debajo-de-la-linea-que-cambiaria',
	vacancia: 'desocupacion-y-rentas-de-apartamentos-en-los-angeles',
	mesGratis: 'mes-gratis-o-bajar-la-renta-apartamentos-los-angeles',
	ciudadCondado: 'aumento-de-renta-condado-vs-ciudad-de-los-angeles',
	prop13: 'proposicion-13-impuesto-a-la-propiedad-propiedades-de-renta',
	prop19: 'proposicion-19-propiedades-de-renta-edificio-heredado',
};

// Spanish versions of the main pages.
export const PAGES_ES = {
	intercambios: '/es/intercambios-1031/',
	fideicomisos: '/es/ventas-de-fideicomisos-y-herencias/',
	tripleNet: '/es/triple-net-dst/',
	ventas: '/es/ventas-cerradas/',
	propiedades: '/es/propiedades-en-venta/',
	testimonios: '/es/testimonios/',
	// How we sell (twin of the English sell page).
	vender: '/es/como-vendemos-edificios-de-apartamentos/',
	// Troy, the broker who speaks Spanish (twin of the English Spanish-speaking broker page).
	corredor: '/es/vender-edificio-de-apartamentos-los-angeles/',
};

// Link target for the Spanish valuation form.
export const BOV = '/es/vender-edificio-de-apartamentos-los-angeles/#formulario';

export const esUrl = (key: keyof typeof ES) => `/es/insights/${ES[key]}/`;

// Every Spanish page with its English twin, for the language switch in the menu. Articles are paired in their own data files.
export const PAIRS: Record<string, string> = {
	'/es/': '/',
	[PAGES_ES.intercambios]: '/1031-exchanges/',
	[PAGES_ES.fideicomisos]: '/trust-and-estate-sales/',
	[PAGES_ES.tripleNet]: '/triple-net-dst/',
	[PAGES_ES.ventas]: '/closed-sales/',
	[PAGES_ES.propiedades]: '/listings/',
	[PAGES_ES.testimonios]: '/testimonials/',
	[PAGES_ES.vender]: '/sell-apartment-building-los-angeles/',
	[PAGES_ES.corredor]: '/spanish-speaking-apartment-broker-los-angeles/',
	'/es/preguntas-frecuentes/': '/faqs/',
	'/es/insights/': '/insights/',
	'/es/recursos/': '/resources/',
};
