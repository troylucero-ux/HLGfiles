// Explanatory graphics for the Spanish Insights articles. An article section points to one of these by id
// (`visual: 'ulaTabla'` in postsEs*.ts), and src/components/ArticleVisual.astro draws it. Figures here restate
// facts in the matching article, so edit them together.
export type Tone = 'navy' | 'gold' | 'light';

export type Visual =
	| { type: 'table'; title: string; headers: string[]; rows: { cells: string[]; sub?: string; highlight?: boolean }[]; note?: string }
	| { type: 'steps'; title: string; steps: { label: string; desc?: string; badge?: string }[]; numbered?: boolean; note?: string }
	| { type: 'formula'; title: string; parts: { value: string; label: string; accent?: boolean }[]; ops: string[]; note?: string }
	| {
			type: 'bars';
			title: string;
			max: number;
			rows: { label: string; total: string; segments: { label: string; pct: number; tone: Tone }[] }[];
			legend: { label: string; tone: Tone }[];
			note?: string;
	  }
	| { type: 'columns'; title: string; columns: { heading: string; tone: Tone; items: string[] }[]; note?: string }
	| { type: 'split'; title: string; intro?: string; segments: { label: string; amount: string; pct: number; tone: Tone; desc: string }[]; note?: string }
	// Line chart of what a seller keeps after a transfer tax charged on the whole price once it passes `line` (prices in $M).
	| {
			type: 'netLine';
			title: string;
			line: number;
			rate: number;
			from: number;
			to: number;
			decimals?: number;
			labels: { full: string; drop: string; even: string; x: string; y: string; alt: string };
			note?: string;
	  }
	| { type: 'timeline1031' };

export const visuals: Record<string, Visual> = {
	vacResumen: {"type":"formula","title":"Apartamentos en el condado, diciembre de 2026","parts":[{"value":"5.4%","label":"unidades vacías"},{"value":"$2,365","label":"renta pedida promedio","accent":true},{"value":"+0.4%","label":"cambio de la renta en 12 meses"}],"ops":["·","·"]},
	vacTipo: {"type":"bars","title":"Unidades vacías por tipo de edificio","max":100,"rows":[{"label":"Nuevos, de lujo (4-5 estrellas)","total":"9.0%","segments":[{"label":"","pct":90,"tone":"gold"}]},{"label":"Intermedios (3 estrellas)","total":"5.4%","segments":[{"label":"","pct":54,"tone":"navy"}]},{"label":"Antiguos, económicos (1-2 estrellas)","total":"4.6%","segments":[{"label":"","pct":46,"tone":"navy"}]},{"label":"Todos los edificios","total":"5.4%","segments":[{"label":"","pct":54,"tone":"navy"}]}],"legend":[],"note":"Fuente: CoStar, 12 de diciembre de 2026. Condado de Los Ángeles."},
	vacZonas: {"type":"table","title":"Unidades vacías y rentas por zona","headers":["Zona (según CoStar)","Unidades vacías","Renta pedida promedio","Cambio en 12 meses"],"rows":[{"cells":["Downtown (centro)","9.3%","$2,788","+0.6%"]},{"cells":["Santa Monica","7.6%","$3,530","-0.5%"]},{"cells":["Hollywood","6.6%","$2,394","-0.3%"]},{"cells":["Koreatown","6.4%","$1,975","-0.6%"]},{"cells":["Mid-Wilshire","6.2%","$2,824","-0.8%"]},{"cells":["East Hollywood","6.0%","$2,030","-0.5%"]},{"cells":["Sherman Oaks","4.9%","$2,505","+1.3%"]},{"cells":["Studio City / North Hollywood","4.8%","$2,257","-0.2%"]},{"cells":["Long Beach / Puertos","4.6%","$2,046","+1.4%"]},{"cells":["Van Nuys","4.6%","$1,882","+1.4%"]},{"cells":["Pasadena","4.3%","$2,539","+1.6%"]},{"cells":["South Bay","3.9%","$2,115","+1.5%"]},{"cells":["North Hills / Panorama City","3.5%","$1,780","+0.2%"]},{"cells":["Sur de Los Ángeles","3.0%","$2,101","+1.7%"]}],"note":"Fuente: CoStar, 12 de diciembre de 2026. Condado de Los Ángeles."},
	vacGratis: {"type":"formula","title":"Renta gratis en contratos nuevos","parts":[{"value":"1–2 meses","label":"oferta común en muchas zonas"},{"value":"2–3 meses","label":"algunos edificios del centro y Santa Monica","accent":true},{"value":"8.7%","label":"diferencia en el centro después de concesiones"}],"ops":["·","·"]},
	vacPronostico: {"type":"bars","title":"Pronóstico de CoStar: aumento de la renta pedida","max":100,"rows":[{"label":"2026","total":"0.4%","segments":[{"label":"","pct":20,"tone":"navy"}]},{"label":"2027 (pronóstico)","total":"1.6%","segments":[{"label":"","pct":80,"tone":"gold"}]},{"label":"2028 (pronóstico)","total":"1.8%","segments":[{"label":"","pct":90,"tone":"gold"}]}],"legend":[],"note":"Es un pronóstico, no una garantía. Fuente: CoStar, 12 de diciembre de 2026. Condado de Los Ángeles."},
	gVacio: {"type":"bars","title":"Renta perdida y lo que suma un aumento, unidad de $1,886","max":100,"rows":[{"label":"1 mes vacío","total":"$1,886","segments":[{"label":"","pct":31,"tone":"gold"}]},{"label":"2 meses vacío","total":"$3,772","segments":[{"label":"","pct":63,"tone":"gold"}]},{"label":"3 meses vacío","total":"$5,658","segments":[{"label":"","pct":94,"tone":"gold"}]},{"label":"Un año de aumento de 3%","total":"$679","segments":[{"label":"","pct":11,"tone":"navy"}]}],"legend":[],"note":"Según la renta pedida promedio de CoStar en edificios antiguos."},
	gComparacion: {"type":"table","title":"Un mes gratis o una renta más baja","headers":["","Un mes gratis","Renta rebajada a $1,729"],"rows":[{"cells":["Renta en el contrato","$1,886","$1,729"]},{"cells":["Cobrado el año 1","$20,746","$20,748"]},{"cells":["Renta del año 2 con aumento de 3%","$1,943","$1,781"]},{"cells":["Cobrado el año 2","$23,311","$21,370"]},{"cells":["Total en dos años","$44,057","$42,118"]}],"note":"Ilustración: unidad de $1,886, aumento de 3% el año 2, el inquilino se queda."},
	gEsperar: {"type":"formula","title":"Cobrado el primer año","parts":[{"value":"$20,746","label":"rentada un mes tarde en $1,886"},{"value":"Más","label":"rentada hoy en más de $1,729","accent":true}],"ops":["vs."]},
	gLimites: {"type":"columns","title":"Qué hace una concesión","columns":[{"heading":"AB 1482","tone":"navy","items":["No baja la renta base","Debe aparecer por separado en el contrato"]},{"heading":"RSO (ciudad)","tone":"gold","items":["No confirmado","Consulte antes de ofrecer un mes gratis"]},{"heading":"Inquilino nuevo","tone":"light","items":["La renta acordada es el punto de partida"]}]},
	gValor: {"type":"formula","title":"Rentar una unidad en $157 menos al mes","parts":[{"value":"$1,900","label":"menos ingreso al año"},{"value":"$34,000","label":"menos valor con cap rate de 5.5% (ilustración)","accent":true}],"ops":["→"]},
	gPasos: {"type":"steps","title":"Cinco revisiones antes de decidir","numbered":true,"steps":[{"label":"Compare unidades parecidas cerca de la suya, incluido lo que regalan."},{"label":"Calcule lo que cobrará en dos años, no solo el primer mes."},{"label":"Ponga la renta completa y la concesión en líneas separadas en el contrato."},{"label":"Revise qué límite de renta cubre la unidad."},{"label":"Piense cómo se verá su registro de rentas (rent roll) si planea vender pronto."}]},
	// ---- Cómo vender, paso a paso
	pasos8: {
		type: 'steps',
		title: 'Las ocho etapas de una venta',
		steps: [
			{ label: 'Decida su meta', desc: 'Precio, fecha, intercambio 1031 o venta discreta' },
			{ label: 'Averigüe el valor', desc: 'Calculadora y opinión de valor' },
			{ label: 'Elija un corredor', desc: 'Y firme el contrato de listado' },
			{ label: 'Reúna documentos', desc: 'Rentas, contratos, ingresos y gastos' },
			{ label: 'Promueva el edificio', desc: 'Memorando de oferta y compradores' },
			{ label: 'Revise las ofertas', desc: 'Compare por lo que recibe neto y por su seguridad' },
			{ label: 'Escrow y revisión', desc: 'Inspecciones y estoppels' },
			{ label: 'El cierre', desc: 'La escritura y su dinero neto' },
		],
		note: 'Del anuncio al cierre: de unos 2 a 3 meses y medio, con unas semanas de mercadeo y de 60 a 75 días desde que se abre el escrow. La preparación antes de anunciar se suma a ese tiempo.',
	},

	// ---- Vender con inquilinos bajo control de rentas
	checklistInquilinos: {
		type: 'steps',
		title: 'Cinco pasos antes de vender con inquilinos',
		steps: [
			{ label: 'Lista de rentas exacta', desc: 'Cada renta, fecha de inicio y unidad' },
			{ label: 'Expedientes de contratos', desc: 'Contratos, anexos, avisos y depósitos' },
			{ label: 'Cumplimiento con la Ciudad', desc: 'Registro de la RSO y cuotas al día' },
			{ label: 'Estoppels', desc: 'Confirmaciones por escrito de los inquilinos' },
			{ label: 'Prácticas normales', desc: 'Reparaciones y avisos por escrito' },
		],
	},

	// ---- Ganancias de capital
	recuperacion: {
		type: 'split',
		title: 'Ejemplo: un edificio comprado en $1,000,000 y vendido en $2,000,000',
		intro: 'Con los años, usted dedujo $400,000 de depreciación, así que su base ajustada es de $600,000. Así divide el IRS el precio de venta de $2,000,000 (después de los costos de venta):',
		segments: [
			{ label: 'Su base de regreso', amount: '$600,000', pct: 30, tone: 'light', desc: 'No paga impuesto. Es la parte de su inversión que todavía no ha deducido.' },
			{ label: 'Recuperación de la depreciación', amount: '$400,000', pct: 20, tone: 'gold', desc: 'Las deducciones que tomó regresan como ganancia, con un impuesto federal de hasta 25% (máximo $100,000).' },
			{ label: 'Aumento del precio', amount: '$1,000,000', pct: 50, tone: 'navy', desc: 'Ganancia de capital a largo plazo, con un impuesto federal de 0%, 15% o 20% (máximo $200,000).' },
		],
		note: 'Ganancia total sujeta a impuestos: $1,400,000. Solo cifras federales: puede aplicar también el impuesto de 3.8% sobre los ingresos netos de inversión, y California grava toda la ganancia como ingreso ordinario. Ilustración simplificada, no es asesoría de impuestos.',
	},
	formasImpuesto: {
		type: 'columns',
		title: 'Cuatro formas de manejar el impuesto',
		columns: [
			{ heading: 'Intercambio 1031', tone: 'navy', items: ['Difiere el impuesto y la recuperación de la depreciación', '45 días para identificar, 180 para cerrar'] },
			{ heading: 'El momento de la venta', tone: 'gold', items: ['Cerrar en diciembre o enero cambia el año fiscal', 'Hable con su contador antes de anunciar'] },
			{ heading: 'Planeación patrimonial', tone: 'navy', items: ['La herencia recibe una base actualizada', 'Puede eliminar gran parte de la ganancia'] },
			{ heading: 'Registros', tone: 'gold', items: ['Guarde las mejoras de capital', 'Aumentan su base y reducen la ganancia'] },
		],
	},

	// ---- Medida ULA
	ulaTabla: {
		type: 'table',
		title: 'Impuesto de la Medida ULA en cada umbral (cierres después del 30 de junio de 2026)',
		headers: ['Precio de venta', 'Tasa ULA', 'Impuesto ULA', 'Le queda después de ULA'],
		rows: [
			{ cells: ['$5,400,000', 'Ninguna', '$0', '$5,400,000'], sub: 'En el primer umbral' },
			{ cells: ['$5,500,000', '4%', '$220,000', '$5,280,000'], sub: 'Apenas arriba', highlight: true },
			{ cells: ['$5,625,000', '4%', '$225,000', '$5,400,000'], sub: 'Equilibrio con $5.4 millones' },
			{ cells: ['$10,800,000', '4%', '$432,000', '$10,368,000'], sub: 'Apenas debajo del segundo umbral' },
			{ cells: ['$10,900,000', '5.5%', '$599,500', '$10,300,500'], sub: 'En el segundo umbral', highlight: true },
			{ cells: ['$10,975,000', '5.5%', '$603,625', '$10,371,375'], sub: 'Casi equilibrio con $10.8 millones' },
		],
		note: 'Ilustración. Muestra solo el impuesto ULA, antes del impuesto de transferencia regular de la Ciudad, las comisiones y otros costos de cierre. Tasas y umbrales de la Oficina de Finanzas de la Ciudad de Los Ángeles.',
	},
	ulaPrecios: {
		type: 'bars',
		title: 'Impuestos de transferencia a tres precios (Ciudad de Los Ángeles)',
		max: 6.06,
		rows: [
			{
				label: '$5,400,000',
				total: '0.56% · $30,240',
				segments: [
					{ label: 'Condado', pct: 0.11, tone: 'light' },
					{ label: 'Ciudad', pct: 0.45, tone: 'gold' },
				],
			},
			{
				label: '$6,000,000',
				total: '4.56% · $273,600',
				segments: [
					{ label: 'Condado', pct: 0.11, tone: 'light' },
					{ label: 'Ciudad', pct: 0.45, tone: 'gold' },
					{ label: 'ULA', pct: 4, tone: 'navy' },
				],
			},
			{
				label: '$12,000,000',
				total: '6.06% · $727,200',
				segments: [
					{ label: 'Condado', pct: 0.11, tone: 'light' },
					{ label: 'Ciudad', pct: 0.45, tone: 'gold' },
					{ label: 'ULA', pct: 5.5, tone: 'navy' },
				],
			},
		],
		legend: [
			{ label: 'Condado ($1.10 por cada $1,000)', tone: 'light' },
			{ label: 'Ciudad (0.45%)', tone: 'gold' },
			{ label: 'Medida ULA (4% o 5.5%)', tone: 'navy' },
		],
		note: 'Son cifras antes de la comisión, otros costos de cierre e impuestos sobre la renta.',
	},
	ulaLinea: {
		type: 'netLine',
		title: 'Lo que recibe el vendedor al cruzar la línea de $5.4 millones',
		line: 5.4,
		rate: 0.04,
		from: 4.9,
		to: 6.2,
		decimals: 3,
		labels: {
			full: 'Línea de $5.4M: recibe todo',
			drop: 'Un dólar más: unos $216,000 menos',
			even: 'Se iguala en unos $5.625M',
			x: 'Precio de venta',
			y: 'Lo que recibe después de ULA',
			alt: 'Hasta un precio de $5.4 millones, el vendedor se queda con todo el precio. Un dólar arriba, el impuesto de 4% sobre todo el precio le deja unos $216,000 menos, y recibe menos que con $5.4 millones hasta que el precio llega a unos $5.625 millones.',
		},
		note: 'El impuesto de 4% es sobre todo el precio, antes de comisiones, del impuesto de transferencia regular y de otros costos de cierre.',
	},
	ulaLinea53: {
		type: 'netLine',
		title: 'Lo que recibe el vendedor al cruzar la línea de $5.3 millones',
		line: 5.3,
		rate: 0.04,
		from: 4.9,
		to: 6.1,
		decimals: 2,
		labels: {
			full: 'Línea de $5.3M: recibe todo',
			drop: 'Un dólar más: unos $212,000 menos',
			even: 'Se iguala en unos $5.52M',
			x: 'Precio de venta',
			y: 'Lo que recibe después de ULA',
			alt: 'Hasta un precio de $5.3 millones, el vendedor se queda con todo el precio. Un dólar arriba, el impuesto de 4% sobre todo el precio le deja unos $212,000 menos, y recibe menos que con $5.3 millones hasta que el precio llega a unos $5.52 millones.',
		},
		note: 'El impuesto de 4% es sobre todo el precio, antes de comisiones, del impuesto de transferencia regular y de otros costos de cierre. La línea fue de $5.3 millones de julio de 2025 a junio de 2026 y hoy es de $5.4 millones.',
	},
	ulaResumen: {
		type: 'formula',
		title: 'Julio de 2025 a junio de 2026, apartamentos de 5+ unidades (CoStar)',
		parts: [
			{ value: '17', label: 'Ventas en la Ciudad de LA justo debajo de la línea ($5.1M a $5.3M)', accent: true },
			{ value: '0', label: 'Ventas en la Ciudad de LA justo arriba ($5.3M a $5.52M)' },
			{ value: '10 y 7', label: 'Los mismos rangos en el resto del condado (sin ULA)' },
		],
		ops: ['', ''],
	},
	ulaVentas: {
		type: 'table',
		title: 'Ventas justo debajo de la línea frente a justo arriba',
		headers: ['', 'Apenas debajo', 'Apenas arriba'],
		rows: [
			{ cells: ['Línea de $5.3M, Ciudad de LA', '17', '0'], sub: '$5.1M a $5.3M frente a $5.3M a $5.52M', highlight: true },
			{ cells: ['Línea de $5.3M, resto del condado', '10', '7'], sub: 'Donde la ULA no aplica' },
			{ cells: ['A menos de 10% de $10.6M, Ciudad de LA', '9', '0'], sub: 'Debajo frente a igual o arriba' },
			{ cells: ['A menos de 10% de $10.6M, resto del condado', '7', '7'], sub: 'Debajo frente a igual o arriba' },
		],
		note: 'Resto del condado: otras ciudades del condado de Los Ángeles donde la ULA no aplica. Un año de datos de CoStar y conteos pequeños: un patrón, no una prueba. En la Ciudad de Los Ángeles, 121 ventas cerraron por encima de $5.3 millones en esos 12 meses, y 119 de ellas más de 10% por encima.',
	},
	ulaPerdida: {
		type: 'formula',
		title: 'Solo un ejemplo: comprado en $10,000,000, hoy vale $7,000,000',
		parts: [
			{ value: '-$3,000,000', label: 'Valor que ya se perdió (30%)' },
			{ value: '$280,000', label: 'Impuesto de la Medida ULA, 4% de $7,000,000', accent: true },
			{ value: '$319,200', label: 'Total de impuestos de transferencia con los de la Ciudad y el condado' },
		],
		ops: ['', ''],
	},
	ulaIngresos: {
		type: 'steps',
		title: 'Cómo una venta que no ocurre le cuesta ingresos a la Ciudad (mi opinión)',
		steps: [
			{ label: 'El dueño decide conservar', desc: 'El impuesto hace muy cara la venta, o un refinanciamiento le da el efectivo.' },
			{ label: 'No hay cambio de propietario', desc: 'Bajo la Proposición 13 el edificio no se revalúa.' },
			{ label: 'El valor catastral se queda bajo', desc: 'Puede subir no más de 2% al año.' },
			{ label: 'Se pierden ingresos cada año', desc: 'No se cobra el impuesto predial adicional hasta que el edificio cambie de manos.' },
		],
	},
	ulaGanancia: {
		type: 'columns',
		title: 'El mismo ejemplo, dos formas de cobrar el impuesto',
		columns: [
			{ heading: 'Impuesto sobre la ganancia (mi propuesta)', tone: 'navy', items: ['Comprado en $10,000,000 y vendido en $7,000,000: no hay ganancia, así que no hay impuesto', 'Alcanza a los dueños que vendieron por más de lo que pagaron', 'No toca a los dueños que vendieron con pérdida'] },
			{ heading: 'Impuesto sobre todo el precio (hoy)', tone: 'gold', items: ['$280,000 que se deben encima de una pérdida de $3,000,000', 'Se debe sin importar si el dueño ganó o perdió dinero', 'Se cobra antes del pago del préstamo, la comisión y los costos de cierre'] },
		],
	},
	ulaOpciones: {
		type: 'steps',
		title: 'Cuatro cosas que considerar antes de anunciar',
		steps: [
			{ label: 'Fije el precio teniendo en cuenta el umbral', desc: 'Calcule lo que recibiría neto con varios precios antes de anunciar.' },
			{ label: 'Observe el calendario', desc: 'Los umbrales se ajustan cada año por inflación.' },
			{ label: 'No cuente con un intercambio 1031', desc: 'Difiere el impuesto sobre ganancias de capital, pero no exime una venta de la Medida ULA.' },
			{ label: 'Sepa quién es el comprador', desc: 'En casos limitados, las ventas a ciertas organizaciones de vivienda asequible y a agencias de gobierno están exentas.' },
		],
	},
	ulaRazones: {
		type: 'columns',
		title: 'Tres razones para conservar',
		columns: [
			{ heading: 'El ingreso continúa', tone: 'navy', items: ['Sigue cobrando el ingreso operativo neto', 'El impuesto no vence hasta que usted venda'] },
			{ heading: 'Los umbrales suben', tone: 'gold', items: ['La Ciudad ajusta las dos líneas cada año por inflación'] },
			{ heading: 'Un traspaso planeado', tone: 'navy', items: ['El impuesto sobre la renta de un heredero suele ser pequeño', 'Consulte a su contador y a su abogado'] },
		],
	},
	ulaPreguntas: {
		type: 'steps',
		title: 'Cinco preguntas',
		steps: [
			{ label: '¿Cuánto recibiría neto al precio de hoy, y a un precio apenas por debajo de la línea más cercana?' },
			{ label: '¿Cuánto produce el edificio, y qué reparaciones o costos de cumplimiento vienen?' },
			{ label: '¿Qué haré con el dinero?' },
			{ label: '¿Mi precio está lo bastante cerca de una línea como para que un cambio modesto me deje más dinero?' },
			{ label: '¿Qué asesor de impuestos y qué abogado confirmarán cómo me aplican la ULA y mis impuestos sobre la renta?' },
		],
	},
	ula87: {
		type: 'formula',
		title: 'El impuesto en términos de ingreso',
		parts: [
			{ value: '$240,000', label: 'Impuesto ULA en una venta de $6,000,000' },
			{ value: '$27,500 al mes', label: 'Ingreso del edificio ($330,000 al año, con una tasa de 5.5%)' },
			{ value: '≈ 8.7 meses', label: 'De ingreso del edificio, pagados una sola vez el día que vende', accent: true },
		],
		ops: ['÷', '='],
	},

	// ---- ¿Debo vender? 7 preguntas
	sieteQ: {
		type: 'steps',
		title: 'Las siete preguntas',
		steps: [
			{ label: 'Sus metas', desc: '¿Qué quiere que haga el edificio por usted?' },
			{ label: 'Valor hoy', desc: 'Un número realista' },
			{ label: 'Neto después de impuestos', desc: 'Y de costos' },
			{ label: 'Costos futuros', desc: 'Los próximos cinco años' },
			{ label: 'Rentas frente al mercado', desc: 'El efecto del control de rentas' },
			{ label: 'Sus opciones', desc: 'Además de vender' },
			{ label: 'Su calendario', desc: 'Año fiscal y plazos del 1031' },
		],
	},

	// ---- Cómo elegir un corredor
	sieteCosas: {
		type: 'steps',
		title: 'Siete cosas que revisar antes de contratar',
		steps: [
			{ label: 'Una trayectoria verificable', desc: 'Direcciones, unidades y precios' },
			{ label: 'Su vecindario', desc: 'Ventas recientes cerca de su edificio' },
			{ label: 'Un precio honesto', desc: 'Con comparables y su neto' },
			{ label: 'Plan para compradores', desc: 'Inversionistas, corredores y más' },
			{ label: 'Reglas e impuestos', desc: 'Rentas, ULA, 1031, herencias' },
			{ label: 'Quién hace el trabajo', desc: 'Y con qué frecuencia lo llamarán' },
			{ label: 'Referencias', desc: 'Antiguos vendedores a quienes llamar' },
		],
	},
	alertas: {
		type: 'columns',
		title: 'Señales de confianza y señales de alerta',
		columns: [
			{
				heading: 'Señales de confianza',
				tone: 'navy',
				items: [
					'Ventas recientes que usted puede verificar',
					'Ventas comparables cerca de su edificio',
					'Un precio explicado con comparables y su neto',
					'Un plan claro para llegar a compradores',
					'Referencias de antiguos vendedores',
				],
			},
			{
				heading: 'Señales de alerta',
				tone: 'gold',
				items: [
					'Un precio muy por encima de todas las demás opiniones',
					'Presión para firmar rápido',
					'Respuestas vagas sobre su trayectoria',
					'Un contrato de listado largo y sin salida',
					'Resistencia a dar referencias',
				],
			},
		],
	},

	// ---- Cómo valorar un edificio
	formulaValor: {
		type: 'formula',
		title: 'Cómo se calcula el valor de un edificio',
		parts: [
			{ value: '$100,000', label: 'Ingreso operativo neto (NOI)' },
			{ value: '5.5%', label: 'Tasa de capitalización de mercado' },
			{ value: '≈ $1.8 millones', label: 'Valor del edificio', accent: true },
		],
		ops: ['÷', '='],
		note: 'Una tasa de capitalización más baja significa que los compradores pagan más por cada dólar de ingreso.',
	},
	pfTabla: {
		type: 'table',
		title: 'Ejemplo real: 3815 Don Tomaso Dr, rentas actuales frente a rentas de mercado',
		headers: ['', 'Con las rentas actuales', 'Con rentas de mercado'],
		rows: [
			{ cells: ['Ingreso operativo neto (NOI)', '$79,148', '$129,826'] },
			{ cells: ['Tasa de capitalización', '6.33%', '10.39%'], highlight: true },
			{ cells: ['Diferencia de renta (loss to lease)', '47% por debajo del mercado', '$4,904 al mes'] },
		],
		note: 'Los compradores pagan por ese potencial, pero solo en parte, porque con control de rentas no pueden aprovecharlo hasta que las unidades se desocupen.',
	},

	// ---- Opinión de valor frente a avalúo
	bovTabla: {
		type: 'table',
		title: 'Opinión de valor frente a avalúo',
		headers: ['', 'Opinión de valor (BOV)', 'Avalúo'],
		rows: [
			{ cells: ['Quién lo prepara', 'Un corredor', 'Un valuador con licencia'] },
			{ cells: ['Para qué existe', 'Fijar el precio y promover la venta', 'Respaldar un préstamo u otra necesidad formal'] },
			{ cells: ['Cuánto cuesta', 'Normalmente sin cargo con un corredor', 'Se paga, por lo general quien lo necesita'] },
			{ cells: ['Cómo se usa', 'Herramienta de planeación, sin validez formal', 'El documento en que se apoyan los prestamistas'] },
			{ cells: ['Cuándo lo necesita', 'Antes de vender', 'Lo pide el prestamista del comprador'] },
		],
	},

	// ---- AB 1482
	ab1482Tabla: {
		type: 'table',
		title: 'Aumento anual máximo de la AB 1482 por región, vigente desde el 1 de agosto de 2026',
		headers: ['Región', 'Cambio del CPI', 'Máximo (5% + CPI)'],
		rows: [
			{ cells: ['Región Oeste (Western)', '3.5%', '8.5%'] },
			{ cells: ['California', '3.6%', '8.6%'] },
			{ cells: ['Los Ángeles-Long Beach-Anaheim', '3.7%', '8.7%'], highlight: true },
			{ cells: ['San Francisco-Oakland-Hayward', '3.8%', '8.8%'] },
			{ cells: ['San Diego-Carlsbad', '3.2%', '8.2%'] },
			{ cells: ['Riverside-San Bernardino-Ontario', '3.1%', '8.1%'] },
		],
		note: 'Fuente: Apartment Association of Greater Los Angeles (AAGLA), que cita a la Oficina de Estadísticas Laborales de Estados Unidos y al Departamento de Relaciones Industriales de California. El máximo es 5% más el cambio del CPI, con un techo general de 10%.',
	},

	// ---- RSO
	rentaComparacion: {
		type: 'table',
		title: 'Ejemplo: una renta de $2,000 al mes',
		headers: ['', 'Edificio RSO (3%)', 'Edificio AB 1482 (8.7%)'],
		rows: [
			{ cells: ['Aumento por mes', '$60', '$174'] },
			{ cells: ['Aumento por año, por unidad', '$720', '$2,088'], highlight: true },
		],
		note: 'Por esta diferencia, los dos tipos de edificios se valoran de forma distinta.',
	},
	formulaRso: {
		type: 'formula',
		title: 'Qué vale un aumento permitido que todavía no se ha usado',
		parts: [
			{ value: '$7,200 al año', label: 'Aumento de 3% en 10 unidades de $2,000' },
			{ value: '6%', label: 'Tasa de capitalización' },
			{ value: '≈ $120,000', label: 'Valor para un comprador', accent: true },
		],
		ops: ['÷', '='],
		note: 'Es un ejemplo, no una cotización para su edificio.',
	},

	// ---- Intercambio 1031
	timeline1031: { type: 'timeline1031' },

	// ---- Heredado
	primeros30: {
		type: 'steps',
		title: 'Sus primeros 30 días',
		steps: [
			{ label: 'Confirme el seguro', desc: 'Y avise a la aseguradora' },
			{ label: 'Separe el dinero', desc: 'Las rentas van a una cuenta de la herencia o del fideicomiso' },
			{ label: 'Avise a los inquilinos', desc: 'A quién pagar y a quién llamar' },
			{ label: 'Reúna los documentos', desc: 'Acta, fideicomiso, contratos, lista de rentas' },
			{ label: 'Llame a un abogado y a un contador', desc: 'Antes de anunciar el edificio' },
		],
	},
	fideicomisoProbate: {
		type: 'columns',
		title: 'Quién puede vender un edificio heredado',
		columns: [
			{
				heading: 'Estaba en un fideicomiso en vida',
				tone: 'navy',
				items: [
					'El fideicomisario sucesor generalmente puede vender',
					'Sigue los términos del fideicomiso',
					'Normalmente no necesita la aprobación de la corte',
				],
			},
			{
				heading: 'No estaba en un fideicomiso (sucesión o probate)',
				tone: 'gold',
				items: [
					'La corte nombra a un albacea o administrador',
					'Esa persona maneja la venta, no los herederos directamente',
					'Con autoridad plena: avisa a los herederos y la corte interviene solo si alguien se opone',
					'Con autoridad limitada: la venta va a la corte para su confirmación',
				],
			},
		],
	},

	// ---- Fin de año
	findeanoPasos: {
		type: 'steps',
		title: 'El calendario de una venta de fin de año',
		steps: [
			{ label: 'Mediados de septiembre', desc: 'Anunciar el edificio' },
			{ label: 'Septiembre a diciembre', desc: 'Ofertas, escrow y revisión del comprador' },
			{ label: 'Diciembre', desc: 'Cierre antes del 31' },
		],
		note: 'Es una guía para planear, no una garantía. Si anuncia en noviembre o después, es probable que cierre el año siguiente.',
	},
	findeanoCols: {
		type: 'columns',
		title: 'Cierre en diciembre o cierre en enero',
		columns: [
			{ heading: 'Cierre en diciembre', tone: 'navy', items: ['La ganancia va a su declaración de 2026', 'En un intercambio 1031, los 180 días pasarían de abril: pregunte por una prórroga'] },
			{ heading: 'Cierre en enero', tone: 'gold', items: ['El impuesto se aplaza un año completo', 'Depende de sus ingresos de este año y del próximo'] },
		],
	},

	// ---- Fourplex
	fourplexTabla: {
		type: 'table',
		title: 'Un edificio pequeño frente a uno grande',
		headers: ['', 'De 2 a 4 unidades', 'De 5 unidades o más'],
		rows: [
			{ cells: ['Compradores típicos', 'Quienes vivirán en una unidad e inversionistas pequeños', 'Inversionistas'] },
			{ cells: ['Financiamiento', 'Muchas veces hipoteca residencial', 'Préstamo comercial'] },
			{ cells: ['Qué mira el prestamista', 'Ingresos y crédito del comprador', 'El ingreso operativo neto del edificio'] },
			{ cells: ['Cómo se fija el precio', 'Ventas cercanas, precio por unidad y por pie cuadrado, GRM', 'Sobre todo ingreso operativo neto y tasa de capitalización'] },
		],
	},

	// ---- SB 721
	sb721Pasos: {
		type: 'steps',
		title: 'Los plazos después de la inspección de la SB 721',
		steps: [
			{ label: 'Informe escrito', desc: 'Dentro de 45 días de terminar la inspección' },
			{ label: 'Permiso de reparación', desc: 'Solicítelo dentro de 120 días de recibir el informe' },
			{ label: 'Terminar el trabajo', desc: '120 días después de aprobado el permiso' },
			{ label: 'Si pasan 180 días', desc: 'El inspector avisa a usted y a la agencia local' },
			{ label: '30 días después', desc: 'Multa de $100 a $500 por día hasta terminar' },
		],
		note: 'Si el inspector dice que un elemento es una amenaza inmediata, actúe de inmediato: mantener a las personas fuera del balcón o de la escalera hasta terminar las reparaciones cuenta como cumplimiento.',
	},

	// ---- Off-market
	opcionesTabla: {
		type: 'table',
		title: 'Tres formas de vender',
		headers: ['', 'Fuera del mercado', 'Anuncio público', 'Mercadeo dirigido'],
		rows: [
			{ cells: ['Quién ve el edificio', 'Un grupo pequeño de compradores', 'Todo el grupo de compradores', 'Una lista selecta de compradores activos'] },
			{ cells: ['Privacidad', 'Alta', 'Baja', 'Alta'] },
			{ cells: ['Competencia entre compradores', 'Poca', 'Mucha', 'Alguna'] },
			{ cells: ['Cuándo conviene', 'Si la privacidad es lo más importante', 'Si quiere el precio más alto', 'Si quiere confidencialidad y algo de competencia'], highlight: true },
		],
	},

	// ---- Recibos de servicios
	fugaFormula: {
		type: 'formula',
		title: 'Cómo un gasto extra reduce el valor del edificio',
		parts: [
			{ value: '$8,000 al año', label: 'Gasto extra por una fuga sin detectar' },
			{ value: '7%', label: 'Tasa de capitalización' },
			{ value: '≈ $114,000', label: 'Valor perdido del edificio', accent: true },
		],
		ops: ['÷', '='],
		note: 'Con el mismo cálculo, $4,000 al año equivalen a unos $57,000.',
	},

	// ---- AB 628
	ab628Pasos: {
		type: 'steps',
		title: 'Antes de anunciar: revise sus aparatos',
		steps: [
			{ label: 'Recorra las unidades', desc: 'Anote cada estufa y cada refrigerador' },
			{ label: 'Anote de quién es', desc: 'Y su antigüedad' },
			{ label: 'Revise retiros del mercado', desc: 'Compare marca y modelo' },
			{ label: 'Reemplace lo descompuesto', desc: 'Antes de que lo descuente un comprador' },
			{ label: 'Documente los refrigeradores de inquilinos', desc: 'Con el lenguaje del contrato que exige la ley' },
		],
	},

	// ---- SB 1365
	sb1365Tabla: {
		type: 'table',
		title: 'Qué cambia la SB 1365',
		headers: ['', 'Antes', 'Con la SB 1365'],
		rows: [
			{ cells: ['Contratos cubiertos', 'Solo viviendas con un contrato inicial de un año o menos', 'Viviendas de renta con un contrato de cualquier duración'], highlight: true },
			{ cells: ['Las excepciones', 'Eximían ciertos aumentos', 'Son defensas afirmativas: usted tiene que probarlas'] },
			{ cells: ['Defensas', 'No eran defensas', 'Acuerdo del inquilino antes de la emergencia, o costos de reparaciones del año anterior'] },
			{ cells: ['Sanciones', 'Delito menor y práctica comercial ilegal', 'Sin cambios'] },
			{ cells: ['Vigencia', 'Ya vigente', '1 de enero de 2027'] },
		],
	},

	// ---- Aire acondicionado
	aireTabla: {
		type: 'table',
		title: 'Tres cosas que se mezclan, y ninguna es una orden de instalar aire acondicionado',
		headers: ['', 'SB 655 (estatal)', 'Condado de Los Ángeles', 'Ciudad de Los Ángeles'],
		rows: [
			{ cells: ['Qué es', 'Política estatal: las viviendas deben poder mantener una temperatura máxima segura', 'Ordenanza: máximo de 82°F en unidades de renta', 'Moción del Concejo para adoptar una norma de 82°F'] },
			{ cells: ['¿Obliga a un dueño?', 'No', 'Sí, donde aplica', 'Todavía no'] },
			{ cells: ['Dónde aplica', 'Orienta a las agencias estatales desde 2027', 'Áreas no incorporadas del condado', 'Dentro de la Ciudad, cuando se adopte'] },
			{ cells: ['Estado', 'Firmada en 2025', 'Aplicación desde el 1 de enero de 2027', 'Moción aprobada el 17 de febrero de 2026'], highlight: true },
		],
		note: 'Ninguna dice “instale aire acondicionado”: dicen que la unidad tiene que mantenerse lo bastante fresca.',
	},

	// ---- Sin corredor
	sinCorredorTabla: {
		type: 'table',
		title: 'Quién hace cada tarea en la venta de un edificio',
		headers: ['Tarea', 'Con un corredor', 'Si vende solo'],
		rows: [
			{ cells: ['Calcular el valor con ventas comparables', 'El corredor', 'Usted'] },
			{ cells: ['Memorando de oferta, fotos y video', 'El corredor', 'Usted o personas que contrate'] },
			{ cells: ['Llamar a inversionistas y a otros corredores', 'El corredor', 'Usted'] },
			{ cells: ['Comparar ofertas por lo que recibiría neto', 'El corredor, con usted', 'Usted'] },
			{ cells: ['Negociar el contrato', 'El corredor, con su abogado', 'Usted y su abogado'] },
			{ cells: ['Escrow y revisión del comprador', 'El corredor lo acompaña', 'Usted'] },
			{ cells: ['Coordinar un intercambio 1031', 'El corredor, con su intermediario', 'Usted'] },
		],
	},

	// ---- Cuánto cuesta vender
	costosPasos: {
		type: 'steps',
		title: 'Del precio de venta a lo que usted recibe',
		steps: [
			{ label: 'Precio de venta', badge: '+' },
			{ label: 'Pago de su préstamo', badge: '−' },
			{ label: 'Comisión del corredor', badge: '−' },
			{ label: 'Impuestos de transferencia', desc: 'Y la Medida ULA, si aplica', badge: '−' },
			{ label: 'Escrow, título y otros costos', badge: '−' },
			{ label: 'Lo que llega del escrow', badge: '=' },
			{ label: 'Aparte: impuestos sobre la renta', desc: 'Salen de su declaración, no del escrow', badge: '*' },
		],
		numbered: false,
	},

	// ---- Hijos o vender
	hijosTabla: {
		type: 'table',
		title: 'Heredarlo, regalarlo o venderlo: las diferencias de impuestos',
		headers: ['', 'Heredarlo', 'Regalarlo en vida', 'Venderlo usted'],
		rows: [
			{ cells: ['Base fiscal', 'Se actualiza al valor al fallecer', 'Generalmente la suya', 'Se usa para calcular su ganancia'], highlight: true },
			{ cells: ['Depreciación tomada', 'Generalmente no se transmite', 'Acompaña a sus hijos', 'Regresa como ganancia (hasta 25%)'] },
			{ cells: ['Impuesto a la propiedad', 'Se reevalúa a valor de mercado', 'Se reevalúa a valor de mercado', 'Se reevalúa para el comprador'] },
			{ cells: ['Proposición 19', 'No protege una propiedad de renta', 'No protege una propiedad de renta', 'No aplica'] },
			{ cells: ['Si se vende poco después', 'Poca o ninguna ganancia', 'Ganancia calculada con su base', 'Un 1031 puede diferir el impuesto'] },
		],
		note: 'Resumen general. Hable con un abogado de herencias y con un contador antes de decidir.',
	},

	// ---- Inquilinos si vendo
	inquilinosColumnas: {
		type: 'columns',
		title: 'Qué cambia y qué sigue igual cuando se vende un edificio ocupado',
		columns: [
			{
				heading: 'Lo que sigue igual',
				tone: 'navy',
				items: [
					'Los contratos de renta',
					'La renta de cada inquilino',
					'Las reglas de control de rentas (RSO o AB 1482)',
					'Los depósitos de seguridad, que pasan al comprador',
				],
			},
			{
				heading: 'Lo que cambia',
				tone: 'gold',
				items: [
					'A quién se le paga la renta',
					'Las visitas, las inspecciones y los estoppels durante la venta',
					'El dueño del edificio',
				],
			},
		],
	},

	// ---- Ciudad de LA vs. Condado de LA, límites de renta
	ccPasos: {
		type: 'steps',
		title: 'Tres revisiones antes de entregar un aumento de renta',
		numbered: true,
		steps: [
			{ label: '¿Ciudad o zona no incorporada?', desc: 'Use District Map Look Up By Address o el mapa Z-Net del Condado' },
			{ label: 'Ciudad de LA: revise ZIMAS', desc: 'La pestaña Housing muestra si la propiedad está bajo la RSO' },
			{ label: 'Condado: revise el Registro de Rentas', desc: 'Busque por dirección o número de parcela (APN)' },
		],
	},
	ccCondado: {
		type: 'formula',
		title: 'Zonas no incorporadas del Condado, 1 de julio de 2026 al 30 de junio de 2027',
		parts: [
			{ value: '1.919%', label: 'La mayoría de las unidades cubiertas', accent: true },
			{ value: '2.919%', label: 'Pequeños dueños que califican' },
			{ value: '3.919%', label: 'Unidades de lujo que califican' },
		],
		ops: ['', ''],
		note: 'Cuota anual de registro: $90 por unidad totalmente cubierta, con vencimiento el 30 de septiembre. Fuente: boletín del DCBA.',
	},
	ccTabla: {
		type: 'table',
		title: 'Del 1 de julio de 2026 al 30 de junio de 2027',
		headers: ['', 'Ciudad de LA (RSO)', 'Zonas no incorporadas del Condado'],
		rows: [
			{ cells: ['Aumento permitido', '3%', '1.919%'], sub: 'Condado: 2.919% pequeño dueño, 3.919% lujo', highlight: true },
			{ cells: ['Edificios con límite de renta', 'Construidos el 1 oct. 1978 o antes', '2+ unidades, certificado el 1 feb. 1995 o antes'] },
			{ cells: ['Fórmula', '90% del IPC, de 1% a 4%', '60% del IPC, máximo 3%, sin mínimo'] },
			{ cells: ['Aumentos', 'Uno cada 12 meses', 'Uno cada 12 meses'] },
			{ cells: ['Aviso (10% o menos)', '30 días', '30 días'] },
			{ cells: ['Cuotas anuales por unidad', '$38.75 RSO + $67.94 SCEP', '$90 cubierta, $30 solo desalojos'], sub: 'Ciudad: la mitad se puede pasar al inquilino' },
			{ cells: ['Vencimiento de cuotas', 'Fines de febrero', '30 de septiembre'] },
			{ cells: ['Edificios más nuevos', 'AB 1482 (8.7%) y Causa Justa', 'AB 1482 (8.7%) y reglas de desalojo del Condado'] },
		],
		note: 'Fuentes: LAHD y DCBA del Condado de LA. La cifra de la AB 1482 es para aumentos desde el 1 de agosto de 2026. Hay excepciones; confirme antes de entregar un aviso.',
	},

	// ---- Proposición 13
	p13Resumen: {
		type: 'formula',
		title: 'La Proposición 13 en cifras',
		parts: [
			{ value: '1%', label: 'Tasa base sobre el valor tasado', accent: true },
			{ value: '2%', label: 'Lo máximo que sube el valor tasado al año' },
			{ value: '1.25%', label: 'Tasa total que casi no se supera en la mayor parte del Condado de LA' },
		],
		ops: ['', ''],
		note: 'Aprobada por los votantes el 6 de junio de 1978, con el 64.8% de los votos.',
	},
	p13Ejemplo: {
		type: 'table',
		title: 'Ejemplo: un edificio comprado en $2,000,000',
		headers: ['', 'Valor tasado', 'Impuesto base de 1%'],
		rows: [
			{ cells: ['Año de compra', '$2,000,000', '$20,000'] },
			{ cells: ['5 años después, 2% al año', '$2,208,162', '$22,082'] },
			{ cells: ['10 años después, 2% al año', '$2,437,989', '$24,380'] },
			{ cells: ['El siguiente dueño compra en $3,000,000', '$3,000,000', '$30,000'], highlight: true },
		],
		note: 'Solo un ejemplo. Los bonos y las tasaciones directas se suman encima, y en algunos años el aumento fue menor a 2%.',
	},
	p13Reinicio: {
		type: 'steps',
		title: 'Qué provoca un valor tasado nuevo',
		steps: [
			{ label: 'Una venta', desc: 'Se reinicia al precio, con una cuenta suplementaria' },
			{ label: 'Una venta parcial', desc: 'Solo se vuelve a tasar la parte que cambia de manos' },
			{ label: 'Construcción nueva', desc: 'Solo la parte nueva, como una ADU, recibe un valor nuevo' },
			{ label: 'Más del 50% de una LLC o sociedad cambia de manos', desc: 'Presente el formulario BOE-100-B dentro de 90 días' },
			{ label: 'Una transferencia a sus hijos', desc: 'Desde el 16 feb. 2021, las propiedades de renta se vuelven a tasar' },
		],
	},
	p13NoReinicio: {
		type: 'columns',
		title: 'Generalmente no se vuelve a tasar (hay condiciones)',
		columns: [
			{ heading: 'Familia', tone: 'navy', items: ['Entre esposos y parejas de hecho registradas', 'A su propio fideicomiso revocable (cuidado cuando se vuelve irrevocable)'] },
			{ heading: 'Entidades', tone: 'gold', items: ['A una LLC que usted tiene en los mismos porcentajes', 'Transferencias posteriores de más del 50% sí la provocan'] },
			{ heading: 'Trámites', tone: 'navy', items: ['Refinanciar', 'Corregir un nombre o el título, o sustituir a un fiduciario', 'Agregar un copropietario en tenencia conjunta si usted sigue en el título'] },
		],
	},
	p13Estados: {
		type: 'table',
		title: 'Cómo valoran los edificios de apartamentos algunos estados',
		headers: ['Estado', 'Cada cuánto cambia el valor', 'Límite a los aumentos'],
		rows: [
			{ cells: ['California', 'Solo con una venta o construcción nueva', '2% al año, o la inflación si es menor'], highlight: true },
			{ cells: ['Texas', 'Al menos cada 3 años; muchos distritos cada año', '20% al año para propiedades que no son la vivienda del dueño, hasta $5.32M (2026, temporal)'] },
			{ cells: ['Florida', 'Cada año', '10% al año para propiedades que no son la vivienda del dueño, salvo impuestos escolares'] },
			{ cells: ['Washington', 'Cada año, a valor de mercado', 'Sin límite al valor; lo que cobra cada distrito sube 1% al año'] },
		],
		note: 'Simplificado. Los votantes de Florida aprobaron una enmienda sobre impuestos a la propiedad en noviembre de 2026; revise las reglas vigentes.',
	},
	p13Historia: {
		type: 'steps',
		title: 'Fechas clave',
		steps: [
			{ label: '1978', desc: 'Se aprueba la Proposición 13; la Proposición 8 permite bajas temporales de valor' },
			{ label: '1986', desc: 'La Proposición 58 excluye las transferencias de padres a hijos' },
			{ label: '1992', desc: 'La Corte Suprema de EE. UU. confirma la Proposición 13 (Nordlinger v. Hahn)' },
			{ label: '1996', desc: 'La Proposición 193 agrega a los nietos; la Proposición 218 limita impuestos y cuotas locales' },
			{ label: '2020', desc: 'El “split roll” (Proposición 15) pierde 48% a 52%; la Proposición 19 limita las transferencias familiares' },
			{ label: '2024', desc: 'Pierde la Proposición 5; se quita de la boleta la Ley de Protección al Contribuyente' },
		],
	},

	// ---- Proposición 19 y propiedades de renta
	p19Ejemplo: {
		type: 'table',
		title: 'Ejemplo: un edificio de renta de 8 unidades que pasa a los hijos',
		headers: ['', 'Antes del fallecimiento', 'Después de la herencia'],
		rows: [
			{ cells: ['Valor tasado', '$900,000', '$2,800,000'] },
			{ cells: ['Impuesto base de 1%', '$9,000 al año', '$28,000 al año'], highlight: true },
			{ cells: ['Exclusión de la Proposición 19', '—', 'Ninguna (propiedad de renta)'] },
		],
		note: 'Solo un ejemplo. Los bonos aprobados por los votantes y las tasaciones locales se suman encima del 1%.',
	},
	p19Fourplex: {
		type: 'formula',
		title: 'Ejemplo: un fourplex de $2,000,000 donde el padre vivía en una unidad',
		parts: [
			{ value: '$400,000', label: 'Valor tasado antes del fallecimiento' },
			{ value: '$1,600,000', label: 'Valor tasado nuevo si un hijo se muda a la unidad del padre y presenta a tiempo', accent: true },
			{ value: '$2,000,000', label: 'Valor tasado nuevo sin exclusión' },
		],
		ops: ['', ''],
		note: 'Supone que el Asesor divide el valor en partes iguales por unidad; puede que no lo haga.',
	},
	p19Plazos: {
		type: 'steps',
		title: 'Exclusión de vivienda familiar: el reloj empieza en la fecha del fallecimiento',
		numbered: true,
		steps: [
			{ label: 'Dentro de 1 año', desc: 'El hijo la convierte en su residencia principal' },
			{ label: 'Dentro de 1 año', desc: 'El hijo solicita la exención de propietario (sin excepciones)' },
			{ label: 'Dentro de 3 años', desc: 'Presente el formulario BOE-19-P, o antes de cualquier venta a otra persona si es antes' },
			{ label: 'Después', desc: 'Si el hijo se muda, nueva tasación al siguiente 1 de enero' },
		],
	},
};
