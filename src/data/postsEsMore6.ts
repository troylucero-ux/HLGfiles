// Spanish Insights articles, part 7 (see postsEs.ts for the format). Mirrors an English post in posts.ts.
import type { PostEs } from './postsEs';
import { ES, BOV } from './esSlugs';

const p = (key: keyof typeof ES) => `/es/insights/${ES[key]}/`;

export const postsEsMore6: PostEs[] = [
	{
		slug: ES.ulaLinea,
		author: 'troy-lucero',
		enSlug: 'measure-ula-price-line-la-apartment-sales-what-to-change',
		title: 'Las ventas de apartamentos en Los Ángeles se amontonan justo debajo de la línea de la Medida ULA, y lo que yo cambiaría',
		seoTitle: 'Medida ULA: Las Ventas se Amontonan Bajo la Línea',
		description: 'En 12 meses, 17 ventas de apartamentos en la Ciudad de LA cerraron justo debajo de la línea de la Medida ULA y ninguna justo arriba. Los datos y lo que cambiaría.',
		date: '2026-12-07',
		image: {
			src: '/images/insights/es/medida-ula-ventas-bajo-la-linea.webp',
			alt: 'Gráfica: de julio de 2025 a junio de 2026, 17 ventas de apartamentos en la Ciudad de Los Ángeles cerraron de $5.1 millones a $5.3 millones, justo debajo de la línea de la Medida ULA, y ninguna cerró de $5.3 millones a $5.52 millones, justo arriba. Fuente: CoStar.',
			width: 1200,
			height: 900,
		},
		related: [ES.ula, ES.ulaConservar, ES.impuestos],
		sections: [
			{
				heading: 'Lo más importante',
				visual: 'ulaResumen',
				paragraphs: [
					'De julio de 2025 a junio de 2026, 17 ventas de apartamentos (5 unidades o más) en la Ciudad de Los Ángeles cerraron a precios de unos $5.1 millones a $5.3 millones, justo debajo de la línea de la Medida ULA. Ninguna cerró de $5.3 millones a unos $5.52 millones, el tramo justo arriba. En el resto del condado de Los Ángeles, donde la ULA no aplica, los mismos dos rangos tuvieron 10 ventas debajo y 7 arriba.',
					'Es un patrón, no una prueba. Es un año de datos de CoStar y los números son pequeños, pero es lo que se esperaría si los vendedores fijan el precio para quedar debajo del impuesto.',
					'La Medida ULA se cobra sobre el precio de venta, no sobre su ganancia. Un dueño que compró en $10 millones y vende en $7 millones igual debe unos $280,000.',
					'Mi opinión: el impuesto debería eliminarse. Si se queda, debería cobrarse sobre la ganancia, no sobre todo el precio. Las razones están abajo, y son mi opinión, no una opinión legal ni de impuestos.',
				],
			},
			{
				heading: 'Qué cobra la Medida ULA',
				visual: 'ulaLinea53',
				paragraphs: [
					'La Medida ULA es un impuesto de transferencia de la Ciudad de Los Ángeles sobre las ventas por encima de cierto precio, que se paga además del impuesto de transferencia regular de la Ciudad, de 0.45%. La aprobaron los votantes de la ciudad en 2022 y, según la Oficina de Finanzas de la Ciudad, financia vivienda asequible y recursos para inquilinos. El impuesto se aplica a todo el precio de venta, no solo a la parte que pasa de la línea, así que un dólar de más puede costarle al vendedor unos $212,000 cuando la línea es de $5.3 millones.',
					`Para los cierres del 1 de julio de 2025 al 30 de junio de 2026, la primera línea fue de $5.3 millones (4%) y la segunda de $10.6 millones (5.5%). Para los cierres después del 30 de junio de 2026, son $5.4 millones y $10.9 millones. Nuestra [guía de la Medida ULA](${p('ula')}) explica los umbrales, y la [calculadora](/measure-ula-calculator/) (en inglés) muestra lo que se queda un vendedor a cualquier precio.`,
					'Como el impuesto es sobre todo el precio, hay un tramo de precios justo arriba de la línea donde un precio más alto le deja al vendedor menos dinero que una venta en la línea. Con una línea de $5.3 millones, ese tramo va de $5.3 millones a unos $5.52 millones.',
				],
			},
			{
				heading: 'Qué muestran las ventas',
				visual: 'ulaVentas',
				paragraphs: [
					'Revisamos los registros de ventas de CoStar de edificios de apartamentos de cinco unidades o más que cerraron del 1 de julio de 2025 al 30 de junio de 2026. Son los 12 meses en que la primera línea se mantuvo en $5.3 millones todo el tiempo.',
					'En la Ciudad de Los Ángeles, 17 edificios se vendieron a precios de unos $5.1 millones a $5.3 millones, justo debajo de la línea. Ninguno se vendió de $5.3 millones a $5.52 millones, justo arriba. Fuera de la ciudad, donde la ULA no aplica, los mismos dos rangos de precio tuvieron 10 ventas debajo y 7 arriba. Una diferencia tan grande como la de la Ciudad sería poco probable si los vendedores ignoraran la línea.',
					'Sí se venden edificios por encima de la línea. En esos 12 meses, 121 ventas en la Ciudad de Los Ángeles cerraron por encima de $5.3 millones, pero 119 de ellas cerraron más de 10% por encima, a unos $5.8 millones o más, donde un precio más alto le deja otra vez más dinero al vendedor. No están en el tramo donde el impuesto se lleva más.',
					'La línea superior muestra la misma tendencia, con muchas menos ventas. A menos de 10% de la línea de $10.6 millones, 9 ventas en la Ciudad de Los Ángeles cerraron debajo y ninguna igual o arriba, frente a 7 y 7 en el resto del condado. Esa muestra es pequeña, así que tómela como un indicio.',
				],
			},
			{
				heading: 'Cómo leer estos datos',
				paragraphs: [
					'Es un patrón, no una prueba. Cubre un año, los conteos son pequeños y CoStar todavía está agregando ventas que se reportan tarde. No podemos saber por qué un edificio en particular se vendió al precio que se vendió.',
					'Cómo contamos: cinco unidades o más, cerradas del 1 de julio de 2025 al 30 de junio de 2026, sin registros duplicados ni ventas marcadas con precio aproximado o asignado, y sin las propiedades en códigos postales que cruzan el límite de la Ciudad. El grupo de comparación es el de las demás ciudades del condado de Los Ángeles, excepto Santa Mónica y Culver City, que tienen sus propios impuestos de transferencia.',
				],
			},
			{
				heading: 'Una pérdida también paga: un ejemplo',
				visual: 'ulaPerdida',
				paragraphs: [
					'Este es un ejemplo con números redondos, no una propiedad real. Un dueño compra un edificio de apartamentos en la Ciudad de Los Ángeles por $10,000,000. Unos años después el edificio vale $7,000,000, después de perder 30% de su valor. El dueño decide vender.',
					'Para un cierre después del 30 de junio de 2026, $7,000,000 está por encima de $5.4 millones y por debajo de $10.9 millones, así que el impuesto ULA es 4% de todo el precio: $280,000. El impuesto de transferencia regular de la Ciudad, de 0.45%, suma $31,500, y el impuesto del condado de Los Ángeles, de $1.10 por cada $1,000, suma $7,700, para un total de $319,200 en impuestos de transferencia.',
					'El dueño ya perdió $3,000,000 de valor y el impuesto se cobra de todos modos, antes del pago del préstamo, la comisión y otros costos de cierre. La Oficina de Finanzas de la Ciudad dice que el impuesto se calcula sobre el valor del interés en la propiedad que se transfiere. No encontramos en sus preguntas frecuentes ninguna exención que dependa de si el vendedor ganó o perdió dinero. Las exenciones que enumera dependen de quién es el comprador, como las organizaciones de vivienda asequible que califiquen y las agencias de gobierno. La única excepción nueva, la Medida TE para propiedades del incendio de Palisades, depende del daño por el incendio y de quién era dueño de la propiedad el 7 de enero de 2025, no de si el dueño ganó o perdió dinero.',
				],
			},
			{
				heading: 'Mi primera recomendación: eliminar el impuesto',
				visual: 'ulaIngresos',
				paragraphs: [
					'Estas secciones son mi opinión, como corredor de apartamentos en Los Ángeles.',
					'El impuesto cambia lo que hacen los dueños. Antes de una venta, un dueño tiene que sopesar un impuesto adicional muy grande, además del pago del préstamo, la comisión y los costos de cierre. Para algunos dueños, las cuentas dicen que no vendan. Cuando necesitan efectivo del edificio, puede convenir más conservarlo y refinanciar, lo cual no genera un impuesto de transferencia.',
					'También creo que el impuesto puede costarle ingresos a Los Ángeles con el tiempo, por la Proposición 13. Bajo la Proposición 13, el valor catastral de una propiedad se actualiza a su valor de mercado cuando cambia de manos, y de lo contrario puede subir no más de 2% al año (vea la [Junta Estatal de Igualación de California](https://www.boe.ca.gov/proptaxes/supplemental-assessment/), en inglés). Un edificio que se conserva por muchos años a menudo tiene un valor catastral muy por debajo de lo que se vendería. Cada venta que no ocurre es una revaluación que no ocurre, y el impuesto predial adicional que habría generado se pierde cada año hasta que el edificio cambie de manos. El impuesto predial se reparte entre el condado, las escuelas, la Ciudad y otras agencias locales.',
					'No he calculado qué tan grande es este efecto, y el impuesto sí recauda dinero para programas de vivienda que mucha gente valora. Pero un impuesto que desalienta las ventas puede recaudar una vez y perder ingresos cada año después, y creo que los legisladores y los votantes deberían sopesarlo. Por eso mi primera recomendación es eliminar la Medida ULA.',
				],
			},
			{
				heading: 'Por lo menos, cobre sobre la ganancia, no sobre el precio',
				visual: 'ulaGanancia',
				paragraphs: [
					'Si eliminarlo no es realista, mi segunda recomendación es que el impuesto se aplique solo a la ganancia de una venta, no a todo el precio. Así funciona un impuesto sobre las ganancias de capital.',
					'Volvamos al ejemplo. El dueño que compró en $10,000,000 y vende en $7,000,000 no tiene ganancia, así que el impuesto sería cero. Con la regla actual, ese mismo dueño paga $280,000 encima de una pérdida de $3,000,000. Un impuesto sobre la ganancia alcanzaría a los dueños que vendieron por más de lo que pagaron y dejaría en paz a los que no.',
					'Los votantes aprobaron la Medida ULA, así que un cambio de este tamaño probablemente tendría que volver a los votantes. Es una razón para empezar la conversación ahora, no para dejar la regla como está.',
				],
			},
			{
				heading: 'Qué hacer hoy',
				paragraphs: [
					`La ley tal como está es lo que importa para una venta que usted planea. Si su edificio podría tener un precio cerca de $5.4 millones o $10.9 millones, pruebe su precio en la [calculadora de la Medida ULA](/measure-ula-calculator/) (en inglés) antes de anunciarlo, y lea nuestra guía sobre [conservar o vender bajo la Medida ULA](${p('ulaConservar')}).`,
					`Una [opinión de valor](${BOV}) gratis le muestra cuánto recibiría neto a varios precios y fechas de cierre. Este artículo es información general, no asesoría legal ni de impuestos. Confirme con su contador o abogado de impuestos cómo aplica la Medida ULA a su venta.`,
				],
			},
			{
				heading: 'Fuentes',
				paragraphs: [
					'Datos de ventas de CoStar, análisis de Highlight Multifamily Group, ventas de apartamentos de 5+ unidades cerradas del 1 de julio de 2025 al 30 de junio de 2026.',
					'[Oficina de Finanzas de la Ciudad de Los Ángeles: Impuesto de transferencia de bienes raíces y preguntas frecuentes sobre la Medida ULA](https://finance.lacity.gov/faq/measure-ula) (en inglés)',
					'[Junta Estatal de Igualación de California: Avalúos suplementarios (revaluación al cambiar de propietario)](https://www.boe.ca.gov/proptaxes/supplemental-assessment/) (en inglés)',
				],
			},
		],
		faqs: [
			{
				q: '¿De verdad se amontonan las ventas de apartamentos de Los Ángeles justo debajo de la línea de la Medida ULA?',
				a: 'En los 12 meses de julio de 2025 a junio de 2026, CoStar registró 17 ventas de apartamentos (5+ unidades) en la Ciudad de Los Ángeles a unos $5.1 millones a $5.3 millones, justo debajo de la línea de $5.3 millones, y ninguna de $5.3 millones a unos $5.52 millones, justo arriba. En el resto del condado de Los Ángeles, donde la ULA no aplica, los mismos rangos tuvieron 10 y 7. Es un patrón, no una prueba: un año, conteos pequeños.',
			},
			{
				q: '¿La Medida ULA se cobra sobre la ganancia o sobre todo el precio de venta?',
				a: 'Sobre todo el precio de venta. La Oficina de Finanzas de la Ciudad dice que el impuesto se calcula sobre el valor del interés en la propiedad que se transfiere, así que un dueño que vende con pérdida igual lo debe. Por ejemplo, una venta en $7,000,000 después de una compra en $10,000,000 debe unos $280,000 de impuesto ULA, con la tasa de 4%.',
			},
			{
				q: '¿Por qué recomienda eliminar la Medida ULA, o cobrarla solo sobre la ganancia?',
				a: 'Es la opinión de Troy Lucero, no asesoría legal ni de impuestos. Un impuesto grande sobre todo el precio desalienta las ventas, y cada venta que no ocurre es una revaluación de la Proposición 13 que no ocurre. Si el impuesto se queda, él lo cobraría sobre la ganancia y no sobre el precio, para que un dueño con pérdida no lo debiera.',
			},
			{
				q: '¿Cómo averiguo cuánto me quedaría después de la Medida ULA?',
				a: `Use nuestra [calculadora de la Medida ULA](/measure-ula-calculator/) (en inglés) para ver los impuestos de transferencia y lo que recibiría neto a cualquier precio, y pida una [opinión de valor](${BOV}) gratis para ver los números de su edificio.`,
			},
		],
	},
];
