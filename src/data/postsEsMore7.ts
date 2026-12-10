// Spanish Insights articles, part 8 (see postsEs.ts for the format). Each mirrors an English post in postsOwnerGuides.ts,
// so edit the two together whenever a fact changes. A paragraph that starts with **Label** shows the label in bold on its own line.
import type { PostEs } from './postsEs';
import { ES, BOV } from './esSlugs';

const p = (key: keyof typeof ES) => `/es/insights/${ES[key]}/`;

export const postsEsMore7: PostEs[] = [
	{
		slug: ES.ciudadCondado,
		author: 'troy-lucero',
		enSlug: 'la-city-vs-la-county-rent-increase-limits',
		title: 'Aumento de renta 2026-2027 en el Condado de Los Ángeles vs. la Ciudad de Los Ángeles: qué límite aplica a su edificio',
		seoTitle: 'Aumento de Renta 2026-27: Condado vs. Ciudad de LA',
		description:
			'En las zonas no incorporadas del Condado de LA el aumento es de 1.919% (2.919% para pequeños dueños); en la RSO de la Ciudad, 3% hasta junio de 2027. Cómo saber cuál aplica.',
		date: '2026-12-10',
		image: {
			src: '/images/insights/es/renta-ciudad-vs-condado.webp',
			alt: 'Gráfica: del 1 de julio de 2026 al 30 de junio de 2027, la RSO de la Ciudad de Los Ángeles permite 3%, las zonas no incorporadas del Condado permiten 1.919% (2.919% para pequeños dueños que califican) y la AB 1482 permite 8.7% en edificios más nuevos cubiertos.',
			width: 1200,
			height: 900,
		},
		related: [ES.rso, ES.ab1482, ES.inquilinos],
		highlights: [
			'Una dirección postal de “Los Angeles” no le dice qué ley de rentas aplica. La Ciudad de LA, las zonas no incorporadas del Condado y otras ciudades tienen cada una sus propias reglas.',
			'Del 1 de julio de 2026 al 30 de junio de 2027, las unidades de la RSO de la Ciudad pueden subir 3%. Las unidades cubiertas en zonas no incorporadas del Condado pueden subir 1.919%, o 2.919% para pequeños dueños que califican.',
			'Las fechas de corte son distintas: la RSO de la Ciudad cubre edificios del 1 de octubre de 1978 o antes, y el límite del Condado cubre edificios del 1 de febrero de 1995 o antes.',
			'Los edificios más nuevos, en cualquiera de los dos lugares, normalmente quedan bajo el límite estatal de la AB 1482: 8.7% para aumentos desde el 1 de agosto de 2026.',
		],
		sections: [
			{
				heading: 'Por qué su dirección no es suficiente',
				paragraphs: [
					'Muchos edificios con dirección postal de “Los Angeles” no están dentro de la Ciudad de Los Ángeles. Algunos están en otra ciudad, como Inglewood o Culver City. Otros están en una zona no incorporada del Condado de Los Ángeles, es decir, un área que no pertenece a ninguna ciudad y donde el Condado funciona como gobierno local.',
					'Eso importa para la renta. La Ciudad de Los Ángeles tiene su Ordenanza de Estabilización de Rentas (RSO). Las zonas no incorporadas del Condado tienen su propia Ordenanza de Estabilización de Rentas y Protección de Inquilinos, en el Capítulo 8.52 del Código del Condado, administrada por el Departamento de Asuntos del Consumidor y Negocios (DCBA). Las dos tienen porcentajes distintos, fechas de corte distintas, registros distintos y cuotas distintas.',
					'El Condado dice que tiene más de 120 zonas no incorporadas con cerca de 1 millón de habitantes, más o menos uno de cada diez residentes del Condado. Algunos ejemplos cerca de la Ciudad son East Los Angeles, Florence-Firestone, Willowbrook, Athens-Westmont, Lennox, View Park-Windsor Hills, Ladera Heights, Marina del Rey, Walnut Park y Altadena.',
				],
			},
			{
				heading: 'Cómo saber qué reglas aplican',
				visual: 'ccPasos',
				paragraphs: [
					'Primero confirme la jurisdicción y después revise el edificio. Estas herramientas oficiales toman unos minutos (están en inglés).',
					'**¿Ciudad o zona no incorporada?** El programa de rentas del Condado recomienda la herramienta [District Map Look Up By Address](https://lavote.net/apps/precinctsmaps). El [mapa Z-Net del Condado](https://lacounty.maps.arcgis.com/apps/webappviewer/index.html?id=7700eea9d54d46b18efb615f86cba25c) también muestra los límites de las ciudades y las zonas no incorporadas.',
					'**Ciudad de Los Ángeles** Escriba la dirección en [ZIMAS](https://zimas.lacity.org/) y abra la pestaña Housing, que muestra si la propiedad está bajo la RSO.',
					'**Zona no incorporada del Condado** Busque la dirección o el número de parcela (APN) en el [Registro de Rentas del Condado](https://www.rentregistry.dcba.lacounty.gov/), que muestra cómo está cubierta la propiedad.',
					'**Otra ciudad** Si la propiedad está en otra ciudad, revise las reglas de esa ciudad. Varias ciudades del Condado tienen sus propios límites de renta, como explicamos más abajo.',
				],
			},
			{
				heading: 'Ciudad de Los Ángeles: el límite de la RSO es 3%',
				paragraphs: [
					'El Departamento de Vivienda de Los Ángeles (LAHD) indica que el aumento permitido para unidades de la RSO es de 3% del 1 de julio de 2026 al 30 de junio de 2027, igual que el año anterior.',
					'**Qué edificios** Según LAHD, la RSO generalmente cubre unidades de renta construidas por primera vez el 1 de octubre de 1978 o antes, incluidos apartamentos, dúplex, dos o más casas en la misma parcela y unidades de vivienda accesoria (ADU).',
					'**La fórmula** Desde el 2 de febrero de 2026, LAHD indica que la fórmula se basa en el 90% del promedio del Índice de Precios al Consumidor, con un mínimo de 1% y un máximo de 4%. Con las reglas anteriores, el mínimo era 3% y el máximo 8%. También desde el 2 de febrero de 2026 ya no se puede agregar un porcentaje extra por servicios públicos ni por un dependiente adicional.',
					'**Frecuencia y aviso** Un aumento cada 12 meses, con al menos 30 días de aviso por escrito para un aumento de 10% o menos.',
					`**Registro** LAHD indica cuotas anuales de $38.75 por unidad para la RSO y $67.94 por unidad para el Programa de Inspección Sistemática de Código (SCEP), que vencen a fines de febrero. La mitad de cada cuota se puede pasar al inquilino en pagos mensuales. Nuestra [guía de aumentos de renta de la RSO](${p('rso')}) explica los años que no subió la renta, los depósitos, las unidades vacías y los aumentos que requieren aprobación de la Ciudad.`,
				],
			},
			{
				heading: 'Zonas no incorporadas del Condado: 1.919%, o 2.919% para pequeños dueños',
				visual: 'ccCondado',
				paragraphs: [
					'El boletín del DCBA fija tres cifras para el período del 1 de julio de 2026 al 30 de junio de 2027: 1.919% para la mayoría de las unidades cubiertas, 2.919% para un pequeño dueño que califica y 3.919% para una unidad de lujo que califica. Del 1 de julio de 2025 al 30 de junio de 2026, las cifras fueron 1.930%, 2.930% y 3.930%.',
					'**Qué edificios** El límite de renta aplica a propiedades de dos o más unidades cuyo certificado de ocupación se emitió el 1 de febrero de 1995 o antes. Las unidades más nuevas, y las que se pueden vender por separado como casas y condominios, tienen las protecciones contra desalojo del Condado pero no su límite de renta.',
					'**La fórmula** El Código del Condado fija el aumento en el 60% del cambio en el Índice de Precios al Consumidor local, con un máximo de 3%. No tiene mínimo, por eso la cifra puede quedar por debajo de 2%.',
					'**Pequeños dueños** El 1% adicional solo aplica si el dueño califica y lo certifica ante el Condado cada año, y si el aviso al inquilino lo indica. Según el boletín, un dueño califica si tiene la exención de propietario de vivienda (Homeowners’ Property Tax Exemption) en la propiedad, si tiene una sola propiedad de no más de 10 unidades, o si tiene no más de tres propiedades que sumen no más de 10 unidades, contando propiedades fuera del Condado de Los Ángeles.',
					'**Unidades de lujo** El boletín las define como unidades de dos recámaras o menos, en un edificio de 25 unidades o más, que se rentaban en al menos $4,000 al mes al 11 de septiembre de 2018.',
					'**Primero el registro** El Código del Condado permite subir la renta solo cuando la unidad está registrada, la cuota anual está pagada y el dueño cumple con la ordenanza. El DCBA indica una cuota de $90 por unidad totalmente cubierta y $30 por unidad cubierta solo por las reglas de desalojo, con vencimiento el 30 de septiembre de cada año.',
					'**Frecuencia y aviso** Un aumento cada 12 meses, con al menos 30 días de aviso por escrito. Un aumento que usted no aplicó no se puede sumar después en el mismo contrato, y cuando un inquilino se va por su cuenta o es desalojado por su culpa, el Código del Condado permite que el dueño fije la renta del siguiente inquilino.',
				],
			},
			{
				heading: 'Edificios más nuevos: el límite estatal de la AB 1482',
				paragraphs: [
					'Los edificios que no están bajo ninguno de los dos límites locales normalmente quedan bajo la Ley de Protección al Inquilino de California, la AB 1482 (Código Civil, sección 1947.12). El límite es 5% más el cambio en el costo de vida, o 10%, lo que sea menor. El Procurador General indica 8.7% para el área de Los Ángeles en aumentos del 1 de agosto de 2026 al 31 de julio de 2027, y 8.0% para el año anterior.',
					`La AB 1482 no aplica a viviendas ocupadas por primera vez en los últimos 15 años, un plazo que avanza cada año, ni a algunas casas y condominios cuando el dueño da el aviso requerido. Nuestra [guía de la AB 1482](${p('ab1482')}) explica las excepciones.`,
					'Las fechas de corte distintas crean una diferencia que conviene conocer. Un edificio terminado en 1985 dentro de la Ciudad de LA no está bajo la RSO, así que normalmente aplica la AB 1482. El mismo edificio en una zona no incorporada del Condado está bajo el límite de 1.919% del Condado.',
					'En la Ciudad de Los Ángeles, las unidades que no son de la RSO también están cubiertas por la Ordenanza de Causa Justa (Just Cause Ordinance), que limita los desalojos pero no la renta. La ley estatal exige 90 días de aviso para un aumento de más de 10% en 12 meses.',
				],
			},
			{
				heading: 'Lado a lado: Ciudad de LA vs. zonas no incorporadas del Condado',
				visual: 'ccTabla',
				paragraphs: [
					'Estas son las principales diferencias del 1 de julio de 2026 al 30 de junio de 2027. Cada programa tiene más detalles y excepciones, así que úsela como punto de partida y confirme con la agencia antes de entregar un aviso.',
				],
			},
			{
				heading: 'Otras ciudades del Condado tienen sus propios límites',
				paragraphs: [
					'Ni las reglas de la Ciudad ni las del Condado aplican dentro de otras ciudades. Santa Monica, West Hollywood, Beverly Hills, Culver City, Inglewood, Pasadena, Baldwin Park, Bell Gardens, Maywood, Cudahy, Huntington Park y Pomona están entre las ciudades del Condado con sus propias reglas de renta, cada una con su porcentaje, fechas y cobertura.',
					'El Procurador General de California mantiene una [tabla de límites de renta locales](https://oag.ca.gov/rentcaps) (en inglés). Nuestra [calculadora de aumentos de renta](/rent-increase-calculator/) (en inglés) cubre la Ciudad de LA, el límite estatal, Santa Monica, Pasadena y West Hollywood.',
				],
			},
			{
				heading: 'Lo que significa cuando usted vende',
				paragraphs: [
					'Los compradores ponen precio a un edificio según las rentas actuales y la rapidez con la que la ley permite que suban. Un límite de 3% en la Ciudad y uno de 1.919% en el Condado llevan a proyecciones distintas para edificios que por lo demás se parecen, y un comprador que suponga el límite equivocado le pondrá un precio equivocado al edificio.',
					`Espere que el comprador revise la jurisdicción, el registro y el historial de aumentos de renta. Una unidad del Condado sin registrar, o aumentos por encima de lo permitido, pueden convertirse en un crédito o en un precio más bajo al final del escrow (el proceso en que un tercero neutral guarda el dinero y los documentos hasta cerrar la venta). Reúna sus registros y avisos anteriores antes de anunciar el edificio. Nuestra guía sobre [vender con inquilinos bajo control de rentas](${p('inquilinos')}) explica lo que piden los compradores.`,
				],
			},
			{
				heading: 'Hable con nosotros',
				paragraphs: [
					`Si tiene un edificio en la Ciudad o en una zona no incorporada del Condado y quiere saber cuánto vale con las reglas que realmente le aplican, pida una [opinión de valor gratuita](${BOV}). Troy habla español.`,
					'Este artículo es información general, no asesoría legal. Las reglas y las cuotas cambian, así que confirme las cifras vigentes con LAHD, el DCBA o un abogado antes de entregar cualquier aviso.',
				],
			},
			{
				heading: 'Fuentes',
				paragraphs: [
					'[DCBA del Condado de LA: boletín de aumentos de renta, 1 de julio de 2026 al 30 de junio de 2027 (revisado el 2 de marzo de 2026) (en inglés)](https://dcba.lacounty.gov/wp-content/uploads/2026/03/Rent-Increase-Bulletin-RSTPO-June2026-July2027.pdf)',
					'[DCBA del Condado de LA: Programa de Estabilización de Rentas (en inglés)](https://dcba.lacounty.gov/rentstabilizationprogram/)',
					'[DCBA del Condado de LA: Registro de Rentas (en inglés)](https://dcba.lacounty.gov/rentregistry/)',
					'[Código del Condado de LA, Capítulo 8.52 (en inglés)](https://library.municode.com/ca/los_angeles_county/codes/code_of_ordinances?nodeId=TIT8COPRBUWARE_DIV3HO_CH8.52RESTTEPR)',
					'[Condado de LA: zonas no incorporadas (en inglés)](https://lacounty.gov/muas/)',
					'[Departamento de Vivienda de Los Ángeles: protecciones para inquilinos (en inglés)](https://housing.lacity.gov/renter-protections-2)',
					'[Departamento de Vivienda de Los Ángeles: resumen de la RSO (en inglés)](https://housing.lacity.gov/residents/renters/rso-overview)',
					'[Departamento de Vivienda de Los Ángeles: tabla de cuotas (en inglés)](https://housing.lacity.gov/rental-property-owners/billing-fee-schedule)',
					'[Código Civil de California, sección 1947.12 (AB 1482) (en inglés)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12)',
					'[Código Civil de California, sección 827 (aviso de aumento de renta) (en inglés)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827)',
					'[Procurador General de California: límites de renta (en inglés)](https://oag.ca.gov/rentcaps)',
				],
			},
		],
		faqs: [
			{
				q: '¿Cuánto puedo subir la renta en una zona no incorporada del Condado de Los Ángeles en 2026?',
				a: 'Del 1 de julio de 2026 al 30 de junio de 2027, las unidades cubiertas pueden subir 1.919%. Un pequeño dueño que califica y lo certifica ante el Condado puede subir 2.919%, y las unidades de lujo que califican 3.919%, según el boletín del Condado.',
			},
			{
				q: '¿Cuánto puedo subir la renta en la Ciudad de Los Ángeles en 2026?',
				a: 'Para unidades bajo la RSO de la Ciudad, el aumento permitido es de 3% del 1 de julio de 2026 al 30 de junio de 2027, según LAHD. Desde el 2 de febrero de 2026 no se puede agregar un porcentaje extra por servicios públicos.',
			},
			{
				q: '¿Cómo sé si mi edificio está en la Ciudad de LA o en una zona no incorporada del Condado?',
				a: 'La dirección postal no basta. Use la herramienta District Map Look Up By Address del Condado o su mapa Z-Net para ver si la propiedad está en una ciudad o en una zona no incorporada. Para la Ciudad de LA, ZIMAS muestra si aplica la RSO en la pestaña Housing; para el Condado, busque en el Registro de Rentas.',
			},
			{
				q: '¿Qué edificios cubre el control de rentas del Condado de Los Ángeles?',
				a: 'El límite de renta del Condado aplica a propiedades en zonas no incorporadas con dos o más unidades cuyo certificado de ocupación se emitió el 1 de febrero de 1995 o antes. Las unidades más nuevas, y las casas y condominios que se pueden vender por separado, tienen las protecciones contra desalojo pero no el límite de renta.',
			},
			{
				q: '¿Quién cuenta como pequeño dueño en el Condado de Los Ángeles?',
				a: 'Según el boletín del Condado, califica un dueño con la exención de propietario de vivienda en la propiedad, con una sola propiedad de no más de 10 unidades, o con no más de tres propiedades que sumen no más de 10 unidades, incluidas propiedades fuera del Condado. Debe certificarlo cada año e indicarlo en el aviso de aumento.',
			},
			{
				q: '¿Y si mi edificio no está bajo la RSO ni bajo el control de rentas del Condado?',
				a: 'Normalmente queda bajo el límite estatal de la AB 1482, que el Procurador General fija en 8.7% para el área de Los Ángeles en aumentos del 1 de agosto de 2026 al 31 de julio de 2027. Las viviendas ocupadas por primera vez en los últimos 15 años están exentas, igual que algunas casas y condominios.',
			},
		],
	},
	{
		slug: ES.prop13,
		author: 'troy-lucero',
		enSlug: 'prop-13-property-taxes-california-apartment-owners',
		title: 'La Proposición 13 explicada para dueños de propiedades de renta y edificios de apartamentos: cómo se calcula su impuesto y las batallas a su alrededor',
		seoTitle: 'Proposición 13 Explicada para Dueños de Propiedades de Renta',
		description:
			'Cómo fija la Proposición 13 el impuesto a la propiedad de una propiedad de renta: 1% del valor tasado, hasta 2% al año, y se reinicia al vender. Qué provoca una nueva tasación y ambos lados del debate.',
		date: '2026-12-10',
		image: {
			src: '/images/insights/es/proposicion-13.webp',
			alt: 'Gráfica: con la Proposición 13, el impuesto base es 1% del valor tasado, el valor tasado puede subir como máximo 2% al año y se reinicia al valor de mercado cuando el edificio se vende.',
			width: 1200,
			height: 900,
		},
		related: [ES.prop19, ES.hijos, ES.valorar],
		highlights: [
			'La Proposición 13 limita el impuesto base a la propiedad al 1% del valor tasado. Encima se suman los bonos aprobados por los votantes y las tasaciones locales; el Condado de LA dice que en la mayor parte del condado la tasa total no pasa de 1.25%.',
			'Su valor tasado empieza en lo que usted pagó y puede subir como máximo 2% al año, aunque el valor de mercado suba mucho más. Se reinicia cuando la propiedad se vende o cuando se agrega construcción nueva.',
			'Desde el 16 de febrero de 2021, un edificio de apartamentos que pasa a sus hijos se vuelve a tasar al valor de mercado. La antigua exclusión entre padres e hijos ahora solo cubre la vivienda familiar.',
			'El “split roll”, un plan para gravar las propiedades comerciales a valor de mercado, perdió en 2020 por cerca de 52% a 48% y no incluía la vivienda. Quienes la apoyan destacan impuestos predecibles; sus críticos señalan que desanima las ventas y crea cuentas desiguales.',
		],
		sections: [
			{
				heading: '¿Qué es la Proposición 13?',
				visual: 'p13Resumen',
				paragraphs: [
					'La Proposición 13 es una enmienda a la Constitución de California que los votantes aprobaron el 6 de junio de 1978, con el 64.8% de los votos. La impulsaron Howard Jarvis y Paul Gann, y sigue siendo la base de cada cuenta de impuesto a la propiedad en el estado.',
					'En pocas palabras, hace tres cosas. Limita la tasa general del impuesto a la propiedad al 1% del valor tasado. Fija ese valor tasado en lo que valía la propiedad cuando usted la compró, o cuando se construyó, no en lo que vale hoy. Y permite que ese valor suba como máximo 2% al año mientras usted sea el dueño.',
					'Antes de la Proposición 13, los tasadores de cada condado podían revalorar las propiedades cada año a valor de mercado, y las tasas se fijaban localmente. Los valores al alza en los años setenta significaban cuentas cada vez más altas, y eso fue lo que llevó a la votación.',
				],
			},
			{
				heading: 'Cómo se calcula su impuesto a la propiedad',
				visual: 'p13Ejemplo',
				paragraphs: [
					'**Paso 1: el valor inicial** Cuando usted compra un edificio, su valor tasado se reinicia al precio de compra. Ese es su “valor del año base”. Para propiedades que se tienen desde antes de la Proposición 13, la base es su valor de 1975-76.',
					'**Paso 2: el aumento anual** Cada año el valor tasado puede subir según la inflación o 2%, lo que sea menor. La Junta de Igualación de California (Board of Equalization) publica el factor cada año. Para 2026-27 es el 2% completo, porque la inflación en California fue de cerca de 3.3%. Ha sido menor: en 2010-11 los valores tasados bajaron 0.237%, y en 2021-22 subieron apenas 1.036%.',
					'**Paso 3: el impuesto** Multiplique el valor tasado por 1% y después sume la tasa de los bonos aprobados por los votantes y las tasaciones directas de su zona.',
					'**Un ejemplo** Digamos que usted compró un edificio en $2,000,000. El impuesto base de 1% es $20,000 el primer año. Si el valor tasado sube el 2% completo cada año, a los 10 años es de unos $2,437,989 y el impuesto base es de unos $24,380. Eso es así aunque el edificio ya valga $3,000,000. Cuando usted lo venda en $3,000,000, el impuesto base del comprador empieza en $30,000.',
					'Si el valor de mercado baja por debajo de su valor tasado, usted no se queda con el número más alto. Con la Proposición 8, también aprobada en 1978, el tasador registra temporalmente el valor de mercado más bajo y lo revisa cada año. Cuando el mercado se recupera, el valor puede subir más de 2% en un año, pero nunca por encima de su base original más los aumentos anuales.',
				],
			},
			{
				heading: '¿Por qué mi vecino paga menos impuesto a la propiedad?',
				paragraphs: [
					'Porque con la Proposición 13 su impuesto depende de cuándo compró, no de lo que vale la propiedad hoy. Dos edificios iguales en la misma calle pueden tener valores tasados muy distintos.',
					'Con el ejemplo anterior: el dueño que compró en $2,000,000 hace diez años tiene un valor tasado de unos $2,437,989 y un impuesto base de unos $24,380. Un vecino que compra hoy un edificio idéntico en $3,000,000 paga un impuesto base de $30,000, cerca de 23% más, por la misma propiedad. Mientras más tiempo se conserva, mayor suele ser la diferencia.',
					'Esto es legal y es parte del diseño. La Corte Suprema de Estados Unidos lo confirmó en 1992, como explicamos más abajo. Si usted cree que su valor tasado está por encima de lo que vale su propiedad hoy, puede pedirle al Asesor del Condado una revisión por baja de valor bajo la Proposición 8.',
				],
			},
			{
				heading: 'Lo que se suma encima del 1%',
				paragraphs: [
					'El 1% es el piso, no toda la cuenta. Los bonos aprobados por los votantes, como los de escuelas y de la ciudad, agregan una tasa aparte. A nivel estatal, la Oficina del Analista Legislativo (LAO) calculó que la deuda aprobada por los votantes agrega en promedio cerca de 0.1%. El Auditor-Contralor del Condado de LA indica que en la mayor parte del condado la tasa total no pasa de 1.25%.',
					'Las tasaciones directas y los impuestos especiales aparecen por separado en la cuenta. Algunos ejemplos son los impuestos por parcela, los cargos de alumbrado y drenaje, y los impuestos Mello-Roos en algunas zonas más nuevas. Como son cargos fijos o ligados a distritos específicos, dos edificios con el mismo valor tasado pueden recibir cuentas distintas.',
					'La Proposición 13 también hizo más difícil subir los impuestos locales. Los impuestos especiales necesitan el voto de dos tercios de los electores locales. Medidas posteriores siguieron esa línea: la Proposición 218 (1996) puso reglas de aprobación de los votantes en la constitución y limitó las cuotas ligadas a la propiedad, y la Proposición 26 (2010) trató algunas cuotas como impuestos que necesitan aprobación de los votantes.',
				],
			},
			{
				heading: 'Qué provoca una nueva tasación',
				visual: 'p13Reinicio',
				paragraphs: [
					'**Una venta** Comprar un edificio reinicia el valor tasado al precio de compra a la fecha del cambio. En el Condado de LA, la propiedad se vuelve a tasar a partir del primer día del mes siguiente a la venta, y el Condado envía una cuenta suplementaria por la diferencia, prorrateada al 30 de junio. Una compra entre el 1 de enero y el 31 de mayo trae dos cuentas suplementarias. El Condado indica que los dueños normalmente las pagan directamente, no a través de la cuenta de reserva (impound) del prestamista, así que inclúyalas en su presupuesto.',
					'**Una venta parcial** Si solo cambia de manos una parte de la propiedad, solo esa parte se vuelve a tasar. El ejemplo de la Junta de Igualación: cuando uno de dos copropietarios iguales vende su mitad, el Asesor vuelve a tasar el 50% de la propiedad a valor de mercado y el otro 50% conserva su base anterior. Comprarle su parte a un socio funciona igual.',
					'**Construcción nueva** Solo la parte nueva recibe un valor nuevo; el edificio existente conserva su base. Una unidad de vivienda accesoria (ADU) agregada a un lote de apartamentos, por ejemplo, se tasa como construcción nueva, y el resto de la propiedad no se vuelve a tasar.',
					'**Cambios dentro de una LLC o sociedad** Vender participaciones de la entidad dueña del edificio también puede contar como cambio de dueño. Con la sección 64(c) del Código de Ingresos e Impuestos, si una persona o entidad obtiene más del 50% del control, todas las propiedades de la entidad se vuelven a tasar. Con la sección 64(d), si se transfiere más del 50% de las participaciones de los copropietarios originales, sumadas con el tiempo, se vuelve a tasar la propiedad que ellos aportaron a la entidad. La Junta de Igualación exige una Declaración de Cambio de Control y Propiedad (formulario BOE-100-B) dentro de 90 días, con multa si no se presenta.',
					'Estas reglas son técnicas, y el conteo acumulado sorprende a muchos dueños. Hable con un abogado de impuestos o un contador público (CPA) antes de reorganizar la propiedad, agregar socios o comprarle su parte a un copropietario.',
				],
			},
			{
				heading: 'Qué no provoca una nueva tasación',
				visual: 'p13NoReinicio',
				paragraphs: [
					'No todo cambio en la escritura o el título cuenta como cambio de dueño. Según las reglas de impuestos a la propiedad de la Junta de Igualación, estos casos generalmente no se vuelven a tasar:',
					'Transferencias entre esposos, y entre parejas de hecho registradas.',
					'Pasar el edificio a su propio fideicomiso en vida revocable. Cuidado con el paso posterior: cuando el fideicomiso se vuelve irrevocable, normalmente al fallecer, eso es un cambio de dueño a menos que aplique una exclusión, por ejemplo que quien creó el fideicomiso siga siendo el único beneficiario actual.',
					'Pasar el edificio a una LLC o sociedad que usted tiene exactamente en los mismos porcentajes, lo que se llama una transferencia de participación proporcional. El detalle: los dueños pasan a ser “copropietarios originales”, y si después se transfiere más del 50% de sus participaciones, sumadas con el tiempo, la propiedad se vuelve a tasar.',
					'Refinanciar. Registrar una escritura de fideicomiso (deed of trust) u otra garantía de un préstamo no cambia el dueño.',
					'Corregir un nombre o un error en el título, perfeccionar el título o sustituir a un fiduciario.',
					'Agregar a alguien como copropietario en tenencia conjunta (joint tenancy) cuando usted sigue en el título como copropietario.',
					'Cada exclusión tiene condiciones y algunas requieren un reclamo o un formulario. Confírmelo con el Asesor del Condado, un abogado de impuestos o un contador público antes de registrar cualquier documento.',
				],
			},
			{
				heading: 'Pasar un edificio a sus hijos: Proposiciones 58, 193 y 19',
				paragraphs: [
					'Durante años, las transferencias familiares podían conservar la base baja. La Proposición 58 (1986) excluía las transferencias de padres a hijos de la residencia principal, más el primer $1 millón de valor tasado de otras propiedades por cada padre. La Proposición 193 (1996) lo extendió a los nietos cuyos padres habían fallecido.',
					`La Proposición 19, aprobada por los votantes en noviembre de 2020, cambió eso para transferencias a partir del 16 de febrero de 2021. La exclusión ahora solo cubre una vivienda familiar o una granja familiar que el hijo convierta en su residencia principal, y solo hasta un límite de valor (la base más $1,044,586 para transferencias del 16 de febrero de 2025 al 15 de febrero de 2027). La Junta de Igualación indica que una casa de renta no califica. En la práctica, un edificio de apartamentos que hoy pasa a los hijos se vuelve a tasar a valor de mercado. Nuestra [guía de la Proposición 19 para propiedades de renta](${p('prop19')}) explica lo que pagan los herederos y la excepción de una unidad.`,
					'La Proposición 19 también permite que los dueños de 55 años o más, con una discapacidad severa o víctimas de un incendio o desastre natural lleven el valor tasado de su residencia principal a una vivienda de reemplazo en cualquier parte de California, comprada dentro de dos años de la venta. Los dueños de 55 años o más o con discapacidad severa pueden hacerlo hasta tres veces, y si el reemplazo cuesta más, se suma la diferencia. Esto aplica solo a la residencia principal, así que no ayuda con un edificio de apartamentos que se tiene como renta.',
					`Eso puede cambiar los números de conservar un edificio para la siguiente generación. Nuestra guía sobre [qué hacer si heredó un edificio de apartamentos](${p('heredado')}) explica las decisiones de los herederos.`,
				],
			},
			{
				heading: 'Regalar el edificio o dejarlo en herencia: el lado del impuesto sobre la renta',
				paragraphs: [
					'El impuesto a la propiedad es solo la mitad de la historia cuando usted pasa un edificio a otra persona. Las reglas federales del impuesto sobre la renta tratan muy distinto un regalo en vida y una herencia.',
					'**Un regalo conserva su base** Con la sección 1015 del Código de Rentas Internas, un hijo que recibe un edificio como regalo generalmente toma su base ajustada, es decir, lo que usted pagó más las mejoras, menos la depreciación que usted tomó. Si lo vende, puede deber impuesto sobre la ganancia de capital por toda la ganancia desde que usted compró, y también la recuperación de la depreciación.',
					'**Una herencia normalmente se actualiza** Con la sección 1014, una propiedad recibida de una persona que falleció generalmente recibe una base nueva igual a su valor de mercado a la fecha del fallecimiento. La ley federal también dice que la recuperación de la depreciación no aplica a una transferencia por fallecimiento. Un heredero que vende poco después puede deber poco o nada de impuesto sobre la ganancia de capital.',
					`En resumen: desde la Proposición 19, un edificio de apartamentos que pasa a los hijos se vuelve a tasar de cualquier forma, pero dejarlo en herencia puede evitar un impuesto sobre la renta grande que un regalo en vida sí traería. La planeación de una herencia tiene otros factores, así que revísela con un contador público y un abogado de herencias. Nuestra guía de [ganancias de capital y recuperación de depreciación](${p('impuestos')}) lo explica con más detalle.`,
				],
			},
			{
				heading: 'Por qué importa la Proposición 13 al comprar o vender un edificio',
				paragraphs: [
					'Para el dueño, la Proposición 13 hace predecible el gasto fijo más grande. Su impuesto puede subir como máximo cerca de 2% al año, más los cambios en bonos y tasaciones, y eso facilita los presupuestos a largo plazo y la planeación de las rentas.',
					'Para el comprador, el impuesto empieza de nuevo. Un edificio que se ha tenido por 25 años puede mostrar un impuesto a la propiedad que es una fracción de lo que pagará el siguiente dueño. Los compradores y los prestamistas calculan el impuesto sobre el precio de compra, no sobre la cuenta del vendedor, así que el ingreso neto operativo que usan es menor que el que muestra el estado del vendedor. Espere ese ajuste en cada oferta.',
					`Cuando valore un edificio que ha tenido por mucho tiempo, empiece por los gastos como los verá el comprador. Nuestra guía sobre [cómo valorar un edificio de apartamentos en Los Ángeles](${p('valorar')}) muestra cómo los compradores rehacen los números.`,
				],
			},
			{
				heading: 'Cómo cobran otros estados el impuesto cada año',
				visual: 'p13Estados',
				paragraphs: [
					'La mayoría de los estados no funcionan como California. Revaloran las propiedades con regularidad a valor de mercado, así que la cuenta sube y baja con el mercado, y los dueños con frecuencia apelan para bajar el valor.',
					'Texas valora las propiedades a valor de mercado al 1 de enero. La ley exige una revaloración al menos cada tres años, y muchos distritos lo hacen cada año. Para 2026, los aumentos en propiedades que no son la vivienda del dueño con valor de hasta $5,320,000, lo que incluye muchos edificios de apartamentos, tienen un límite de 20% al año, con una regla temporal que vence a fines de 2026. Los dueños que no estén de acuerdo presentan una protesta ante una junta de revisión.',
					'Florida tasa las propiedades cada año a su “valor justo”. Los aumentos en la vivienda del dueño tienen un límite de 3% o la inflación, lo que sea menor, y los aumentos en otras propiedades, incluidos los edificios de apartamentos, tienen un límite de 10% al año para la mayoría de los impuestos, pero no para los impuestos escolares. Una venta, o un cambio de control de la entidad dueña, reinicia el valor al de mercado. Los votantes de Florida aprobaron una enmienda constitucional sobre impuestos a la propiedad en noviembre de 2026, así que revise las reglas vigentes.',
					'Washington revalora las propiedades cada año al 100% de su valor de mercado, sin límite sobre el valor. En cambio, lo que cobra cada distrito en total solo puede crecer 1% al año. El Condado de Cook, Illinois, donde está Chicago, revalora en un ciclo de tres años, un tercio del condado cada año.',
					'Para un dueño de apartamentos, la diferencia está en el presupuesto. En un estado que revalora cada año, un buen año para los valores puede traer una cuenta mucho más alta al año siguiente, hayan subido o no las rentas.',
				],
			},
			{
				heading: 'Los retos a la Proposición 13 a lo largo de los años',
				visual: 'p13Historia',
				paragraphs: [
					'**En los tribunales** En Nordlinger v. Hahn (1992), la Corte Suprema de Estados Unidos confirmó la Proposición 13, 8 votos contra 1, al decidir que cobrar distinto a vecinos según cuándo compraron no viola la igualdad ante la ley.',
					'**El “split roll”: Proposición 15 (2020)** El reto más conocido fue el “split roll”, que gravaría las propiedades comerciales e industriales a valor de mercado mientras las viviendas seguían bajo la Proposición 13. La Proposición 15 habría vuelto a tasar con regularidad las propiedades comerciales e industriales, pero exentaba a los dueños con $3 millones o menos de ese tipo de propiedades en California en total. La LAO indicó que la vivienda, incluida la vivienda de renta, seguiría pagando impuesto según su precio de compra, y calculó que la medida recaudaría de $6,500 millones a $11,500 millones al año. Perdió el 3 de noviembre de 2020, con 48.0% a favor y 52.0% en contra.',
					'**Otras batallas en la boleta** En 2024, la Proposición 5, que habría permitido aprobar bonos locales de vivienda e infraestructura con 55% en vez de dos tercios, perdió con cerca de 45% a favor. Ese mismo año, la Corte Suprema de California quitó de la boleta la Ley de Protección al Contribuyente (Taxpayer Protection Act), una medida respaldada por los defensores de la Proposición 13 para endurecer las reglas de impuestos y cuotas, por considerarla una revisión indebida de la constitución.',
					'No hubo una medida de “split roll” en la boleta de noviembre de 2026. La Asociación de Contribuyentes Howard Jarvis (Howard Jarvis Taxpayers Association), principal defensora de la Proposición 13, ha advertido que la idea está regresando, así que conviene seguirla de cerca.',
				],
			},
			{
				heading: 'Los argumentos a favor de la Proposición 13',
				paragraphs: [
					'Quienes la apoyan, encabezados por la Asociación de Contribuyentes Howard Jarvis, dicen que la Proposición 13 da impuestos predecibles, para que los jubilados y los dueños de muchos años no tengan que dejar una propiedad que ya es suya por no poder pagar el impuesto. Argumentan que los impuestos estables para los dueños de propiedades de renta alivian la presión sobre las rentas, que el límite de 1% reemplazó una tasa promedio estatal de 2.67%, y que las reglas de aprobación de los votantes controlan el crecimiento de los impuestos locales sin quitarles a los gobiernos locales una fuente de ingresos estable y creciente.',
					'Sigue siendo popular. En una encuesta de 2018 del Instituto de Políticas Públicas de California (PPIC), el 57% de los adultos y el 65% de los votantes probables dijeron que la Proposición 13 es mayormente algo bueno.',
				],
			},
			{
				heading: 'Los argumentos en contra de la Proposición 13',
				paragraphs: [
					'Sus críticos, entre ellos el Centro de Presupuesto y Políticas de California (California Budget & Policy Center) y quienes impulsaron la Proposición 15, plantean varias objeciones. Muchas de las cifras que citan vienen de la revisión que hizo la LAO en 2016 de las afirmaciones comunes sobre la Proposición 13.',
					'**Efecto de “quedarse”** Como vender reinicia el impuesto, los dueños tienen una razón para no vender. La LAO encontró que la proporción de propiedades que cambian de manos cada año bajó de 16% en 1977-78 a 5% en 2014-15.',
					'**Cuentas desiguales** Propiedades parecidas pueden pagar impuestos muy distintos según cuándo se compraron. En el Condado de LA en 2015, la LAO encontró que las propiedades comerciales compradas recientemente pagaban unos $2.69 por pie cuadrado de impuesto, contra unos $1.18 de las que se tenían desde hacía 10 años o más.',
					'**Menos dinero local, más cuotas** Los críticos dicen que la Proposición 13 empujó a los gobiernos locales hacia los impuestos sobre las ventas, las cuotas y los fondos estatales. La LAO encontró que las cuotas de desarrollo han subido cerca de 150% desde 1991, y que cerca de dos tercios del ahorro de impuestos de los dueños de vivienda va a hogares que ganan más de $80,000.',
					'**Empresas vs. dueños de vivienda** Los críticos argumentan que los dueños de propiedades comerciales pueden evitar más fácilmente una nueva tasación por la forma en que estructuran la propiedad. La evidencia sobre si la carga se ha pasado a los dueños de vivienda es mixta: la LAO encontró que la parte que pagan los dueños de vivienda subió de 34% en 1979-80 a cerca de 37% en 2015-16, pero dijo que probablemente la Proposición 13 no causó ese aumento.',
				],
			},
			{
				heading: 'Hable con nosotros',
				paragraphs: [
					`Si usted ha tenido su edificio por mucho tiempo, el impuesto del comprador al precio de hoy es uno de los cambios más grandes en cómo se verán los ingresos del edificio. Podemos mostrarle cómo lo calcularán los compradores. Pida una [opinión de valor gratuita](${BOV}). Troy habla español.`,
					'Este artículo es información general, no asesoría fiscal ni legal. Confirme cómo aplican estas reglas a su propiedad con un contador público, un abogado de impuestos o el Asesor del Condado.',
				],
			},
			{
				heading: 'Fuentes',
				paragraphs: [
					'[Auditor-Contralor del Condado de LA: Guía del Contribuyente 2025-2026 (en inglés)](https://auditor.lacounty.gov/wp-content/uploads/2026/05/2025-2026-Taxpayers-Guide.pdf)',
					'[UC Law SF, proposiciones de California: Proposición 13 (1978) (en inglés)](https://repository.uclawsf.edu/ca_ballot_props/850)',
					'[Oficina del Analista Legislativo: cómo funcionan los impuestos a la propiedad en California (2012) (en inglés)](https://lao.ca.gov/reports/2012/tax/property-tax-primer-112912.aspx)',
					'[Oficina del Analista Legislativo: afirmaciones comunes sobre la Proposición 13 (2016) (en inglés)](https://lao.ca.gov/Publications/Report/3497)',
					'[Junta de Igualación: carta a los asesores 2026/002, factor de inflación 2026-27 (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/lta26002.pdf)',
					'[Junta de Igualación: baja de valor, Proposición 8 (en inglés)](https://www.boe.ca.gov/proptaxes/decline-in-value/)',
					'[Junta de Igualación: programa de propiedad de entidades legales (en inglés)](https://boe.ca.gov/proptaxes/leopcio.htm)',
					'[Junta de Igualación: preguntas frecuentes sobre cambio de dueño (en inglés)](https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm)',
					'[Junta de Igualación: reglas 462.040, 462.160, 462.180, 462.220 y 462.240 (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_240.pdf)',
					'[Junta de Igualación: Proposiciones 58 y 193 (en inglés)](https://www.boe.ca.gov/proptaxes/faqs/propositions58.htm)',
					'[Junta de Igualación: Proposición 19 (en inglés)](https://www.boe.ca.gov/prop19/)',
					'[Tesorero y Recaudador del Condado de LA: impuesto suplementario (en inglés)](https://www.propertytax.lacounty.gov/Home/SupplementalSecuredProperty)',
					'[Oficina del Analista Legislativo: Proposición 15 (2020) (en inglés)](https://www.lao.ca.gov/BallotAnalysis/Proposition?number=15&year=2020)',
					'[Nordlinger v. Hahn, 505 U.S. 1 (1992) (en inglés)](https://www.law.cornell.edu/supremecourt/text/505/1)',
					'[CalMatters: la Corte Suprema de California quita una medida de impuestos de la boleta de 2024 (en inglés)](https://calmatters.org/politics/2024/06/california-taxes-supreme-court-ballot/)',
					'[CalMatters: resultados de las proposiciones de noviembre de 2026 (en inglés)](https://calmatters.org/politics/elections/2026/11/california-election-result-propositions/)',
					'[Contralor de Texas: valoración de propiedades (en inglés)](https://comptroller.texas.gov/taxes/property-tax/valuing-property.php)',
					'[Estatutos de Florida, secciones 193.155 y 193.1555 (en inglés)](https://www.flsenate.gov/Laws/Statutes/2024/193.1555)',
					'[Departamento de Ingresos de Washington: límite de 1% (en inglés)](https://dor.wa.gov/forms-publications/publications-subject/tax-topics/property-tax-how-1-property-tax-levy-limit-works)',
					'[Asesor del Condado de Cook: reportes de valoración (en inglés)](https://www.cookcountyassessoril.gov/valuation-reports)',
					'[26 U.S.C. secciones 1014, 1015 y 1250 (en inglés)](https://www.law.cornell.edu/uscode/text/26/1014)',
					'[Asociación de Contribuyentes Howard Jarvis: beneficios de la Proposición 13 (defensa de una postura) (en inglés)](https://www.hjta.org/propositions/proposition-13/benefits-proposition-13/)',
					'[Centro de Presupuesto y Políticas de California: impuestos a propiedades comerciales y la Proposición 15 (defensa de una postura) (en inglés)](https://calbudgetcenter.org/resources/understanding-inequitable-taxes-on-commercial-properties-and-prop-15/)',
					'[Instituto de Políticas Públicas de California: la Proposición 13, 40 años después (en inglés)](https://www.ppic.org/publication/proposition-13-40-years-later/)',
				],
			},
		],
		faqs: [
			{
				q: '¿Qué es la Proposición 13 en palabras sencillas?',
				a: 'La Proposición 13, aprobada por los votantes de California en 1978, limita el impuesto general a la propiedad al 1% del valor tasado. El valor tasado empieza en el precio de compra y puede subir como máximo 2% al año, o la inflación si es menor, hasta que la propiedad se vende o se agrega construcción nueva.',
			},
			{
				q: '¿Cómo se calcula el impuesto a la propiedad de un edificio de apartamentos en Los Ángeles?',
				a: 'Multiplique el valor tasado por 1% y sume la tasa de los bonos aprobados por los votantes y las tasaciones directas de la zona. El Auditor-Contralor del Condado de LA indica que en la mayor parte del condado la tasa total no pasa de 1.25%. El valor tasado es el precio de compra, aumentado hasta 2% al año.',
			},
			{
				q: '¿Vender un edificio de apartamentos reinicia el impuesto a la propiedad?',
				a: 'Sí. La venta reinicia el valor tasado al precio de compra. En el Condado de LA el comprador también recibe una cuenta suplementaria por la diferencia, prorrateada al 30 de junio, que normalmente se paga directamente y no por la cuenta de reserva del prestamista.',
			},
			{
				q: '¿Por qué mi vecino paga menos impuesto a la propiedad que yo?',
				a: 'Con la Proposición 13, el impuesto se basa en el precio de compra más como máximo 2% al año, no en el valor de hoy. Un vecino que compró hace años normalmente tiene un valor tasado mucho más bajo que alguien que compró hace poco una propiedad igual, así que paga menos por el mismo tipo de propiedad.',
			},
			{
				q: '¿Pasar mi edificio a un fideicomiso en vida o a una LLC provoca una nueva tasación?',
				a: 'Generalmente no, si lo pasa a su propio fideicomiso revocable o a una LLC que usted tiene exactamente en los mismos porcentajes. Pero cuando un fideicomiso se vuelve irrevocable puede contar como cambio de dueño, y los socios de la LLC pasan a ser copropietarios originales, así que una transferencia acumulada de más del 50% de sus participaciones provoca una nueva tasación. Confírmelo antes con el Asesor o un abogado de impuestos.',
			},
			{
				q: '¿Qué es el “split roll” y afectaría a los edificios de apartamentos?',
				a: 'El “split roll” significa gravar las propiedades comerciales e industriales a valor de mercado mientras las viviendas siguen bajo la Proposición 13. La versión de 2020, la Proposición 15, perdió con 48.0% a favor y 52.0% en contra. La Oficina del Analista Legislativo indicó que la vivienda, incluida la vivienda de renta, seguiría pagando impuesto según su precio de compra.',
			},
		],
	},
	{
		slug: ES.prop19,
		author: 'troy-lucero',
		enSlug: 'prop-19-inherited-rental-property-apartment-building',
		title: 'La Proposición 19 y las propiedades de renta: qué pasa con el impuesto a la propiedad cuando sus hijos heredan un edificio de apartamentos',
		seoTitle: 'Proposición 19 y Propiedades de Renta: Edificios Heredados',
		description:
			'Con la Proposición 19, un edificio de apartamentos o una propiedad de renta que pasa a los hijos se vuelve a tasar a valor de mercado. Lo que pagan los herederos, la excepción de una unidad y los plazos.',
		date: '2026-12-10',
		image: {
			src: '/images/insights/es/proposicion-19-propiedad-de-renta.webp',
			alt: 'Gráfica: con la Proposición 19, una propiedad de renta o un edificio de apartamentos que pasa de padres a hijos desde el 16 de febrero de 2021 se vuelve a tasar a valor de mercado; solo una unidad donde vivía el padre puede calificar para la exclusión de vivienda familiar.',
			width: 1200,
			height: 900,
		},
		related: [ES.heredado, ES.hijos, ES.prop13],
		highlights: [
			'Desde el 16 de febrero de 2021, la Proposición 19 limita el beneficio fiscal entre padres e hijos a la vivienda familiar y a las granjas familiares. La Junta de Igualación indica que una propiedad de renta transferida entre padres e hijos no califica.',
			'Un edificio de apartamentos heredado se vuelve a tasar a valor de mercado a la fecha del fallecimiento, así que el impuesto a la propiedad de los herederos puede multiplicarse.',
			'Si el padre vivía en una de las unidades, solo esa unidad puede calificar, y solo si un hijo se muda ahí dentro de un año y presenta los formularios a tiempo. El resto del edificio se vuelve a tasar.',
			'El lado del impuesto sobre la renta suele ayudar: una propiedad heredada generalmente recibe una base actualizada, y por eso muchos herederos deciden vender.',
		],
		sections: [
			{
				heading: 'Lo que cambió la Proposición 19',
				paragraphs: [
					'La Proposición 19, aprobada por los votantes de California en noviembre de 2020, cambió las reglas para pasar propiedades a los hijos y a los nietos. Aplica a transferencias a partir del 16 de febrero de 2021.',
					'Antes de esa fecha, la Proposición 58 (1986) permitía que los padres pasaran a sus hijos la residencia principal sin una nueva tasación, más el primer $1 millón de valor tasado de otras propiedades, como edificios de renta, por cada padre. La Proposición 193 (1996) lo extendió a los nietos cuyos padres habían fallecido. Para una familia con edificios de apartamentos, ese $1 millón muchas veces conservaba una base baja para la siguiente generación.',
					'La Proposición 19 eliminó ese beneficio para las otras propiedades. La exclusión entre padres e hijos ahora solo cubre una vivienda familiar que se convierta en la residencia principal del hijo, y las granjas familiares, y hasta la vivienda familiar tiene un límite de valor.',
				],
			},
			{
				heading: '¿La Proposición 19 aplica a las propiedades de renta?',
				paragraphs: [
					'No. La Junta de Igualación de California (Board of Equalization) indica claramente que una transferencia de una casa de renta entre padres e hijos no calificaría para la exclusión. Lo mismo aplica a una casa de vacaciones y a un edificio de apartamentos que se tiene como inversión.',
					'Tener el edificio en una LLC o sociedad tampoco ayuda. La Junta indica que la exclusión no aplica a transferencias hacia o desde entidades legales, ni a transferencias de participaciones dentro de ellas, y que una LLC de un solo socio a nombre del padre no califica.',
					'Así que para la mayoría de los dueños de apartamentos la respuesta es sencilla: cuando sus hijos hereden el edificio, se volverá a tasar a su valor de mercado. El impuesto se reinicia igual que si el edificio se vendiera a un desconocido.',
				],
			},
			{
				heading: 'Lo que pagarán sus herederos: un ejemplo',
				visual: 'p19Ejemplo',
				paragraphs: [
					'**El edificio** Digamos que un padre compró un edificio de 8 unidades hace décadas. Con los aumentos anuales de la Proposición 13, de no más de 2%, su valor tasado hoy es $900,000, así que el impuesto base de 1% es $9,000 al año.',
					'**La herencia** El edificio vale $2,800,000 cuando el padre fallece. Como es una propiedad de renta, los hijos no reciben ninguna exclusión, y el valor tasado se reinicia a $2,800,000 a la fecha del fallecimiento.',
					'**El impuesto nuevo** El impuesto base de 1% pasa de $9,000 a $28,000 al año, antes de los bonos aprobados por los votantes y las tasaciones locales, que según el Condado de LA mantienen la tasa total en cerca de 1.25% o menos en la mayor parte del condado. Son cerca de $19,000 más al año, cada año, que salen de los ingresos del edificio.',
					'**Las cuentas suplementarias** El Condado también envía cuentas suplementarias por la diferencia desde la fecha del fallecimiento, así que el impuesto más alto empieza de inmediato, muchas veces mientras todavía se está arreglando la herencia.',
					'Estas cifras son un ejemplo. El valor tasado real aparece en la cuenta del impuesto a la propiedad, y el valor nuevo lo fija el Asesor del Condado.',
				],
			},
			{
				heading: 'Si su padre o madre vivía en una de las unidades',
				visual: 'p19Fourplex',
				paragraphs: [
					'Muchos dueños de edificios pequeños viven en una de las unidades. La Proposición 19 todavía puede ayudar con esa unidad, pero solo con esa. La guía de la Junta de Igualación indica que cuando el padre vive en una unidad de un edificio de apartamentos, solo califica la unidad ocupada como residencia principal, y el resto del edificio se vuelve a tasar a valor completo a la fecha de la transferencia. Cada unidad se trata como una residencia aparte.',
					'**Un ejemplo** Un padre vive en una unidad de un fourplex que vale $2,000,000, con un valor tasado de $400,000. Si el Asesor divide el valor en partes iguales por unidad (puede que no lo haga), la unidad del padre tiene $100,000 de valor tasado y $500,000 de valor de mercado. Si un hijo se muda a esa unidad dentro de un año y presenta los formularios a tiempo, esa unidad puede conservar su valor de $100,000, porque $500,000 está debajo del límite. Las otras tres unidades se vuelven a tasar en $1,500,000. El total nuevo es de unos $1,600,000, en vez de $2,000,000 sin exclusión y $400,000 antes del fallecimiento.',
					'Eso ayuda, pero solo funciona si un hijo realmente hace de esa unidad su hogar. Un hijo que sigue viviendo en otro lugar no recibe exclusión en ninguna parte del edificio.',
				],
			},
			{
				heading: 'Las reglas y los plazos de la vivienda familiar',
				visual: 'p19Plazos',
				paragraphs: [
					'**Debe ser la vivienda del padre** La propiedad, o la unidad, debe haber sido la residencia principal del padre, con derecho a la exención de propietario de vivienda o a la de veterano discapacitado.',
					'**El hijo debe mudarse dentro de un año** Debe convertirse en la residencia principal del hijo dentro de un año de la transferencia. La Junta de Igualación indica que no hay excepciones a esta regla.',
					'**Presentar la exención de propietario dentro de un año** El hijo también debe solicitar la exención de propietario de vivienda (o la de veterano discapacitado) dentro de un año. La Junta indica que tampoco hay excepciones a ese plazo, y no cumplirlo puede costar la exclusión para siempre.',
					'**Presentar el formulario de reclamo** El reclamo entre padres e hijos (formulario BOE-19-P, o BOE-19-G para un nieto) vence dentro de tres años de la transferencia, o antes de que la propiedad se transfiera a otra persona, lo que ocurra primero. Un reclamo tardío todavía puede dar alivio hacia adelante, pero solo si la exención de propietario se presentó a tiempo.',
					'**El límite de valor** La exclusión tiene un límite: el valor tasado existente de la vivienda más $1,044,586 para transferencias del 16 de febrero de 2025 al 15 de febrero de 2027. La cantidad se ajusta cada dos años. Si la vivienda vale más, el excedente se suma al valor tasado anterior. El ejemplo de la Junta: un valor tasado de $300,000 y un valor de mercado de $1,500,000, con un límite de $1,300,000, dan un valor nuevo de $500,000.',
					'**Si el hijo se muda después** Si el hijo deja de vivir ahí, la propiedad se vuelve a tasar al siguiente 1 de enero, al valor completo fijado cuando la heredó, más los aumentos anuales desde entonces. Otro hijo que califique, como un hermano, que se mude y presente los formularios a tiempo puede conservar la exclusión.',
				],
			},
			{
				heading: 'Los nietos',
				paragraphs: [
					'Un nieto puede usar la misma exclusión solo si todos sus padres que son hijos del abuelo han fallecido a la fecha de la transferencia. Un padre vivo pero incapacitado descalifica al nieto. Las reglas y los plazos de la vivienda familiar siguen aplicando.',
				],
			},
			{
				heading: 'Cuándo ocurre la nueva tasación',
				paragraphs: [
					'En una herencia, la regla de la Junta de Igualación fija la fecha del cambio de dueño en la fecha del fallecimiento. Si el edificio estaba en un fideicomiso en vida revocable, el cambio ocurre cuando el fideicomiso se vuelve irrevocable, que para la mayoría de los fideicomisos familiares también es la fecha del fallecimiento.',
					`Eso significa que el valor nuevo aplica desde la fecha del fallecimiento, aunque la administración del fideicomiso o la sucesión (probate) tarde un año. Los herederos deben prever las cuentas suplementarias desde el principio. Nuestra guía sobre [qué hacer si heredó un edificio de apartamentos](${p('heredado')}) explica los fideicomisos, la sucesión y los primeros 30 días.`,
				],
			},
			{
				heading: '¿Conservarlo o venderlo?',
				paragraphs: [
					'Una vez que el edificio se vuelve a tasar, los herederos quedan en una situación fiscal parecida a la de cualquier comprador. Dos cosas suelen llevar a las familias a vender.',
					`**El impuesto sobre la renta suele favorecer** Una propiedad heredada generalmente recibe una base actualizada igual a su valor a la fecha del fallecimiento según la ley federal, y la recuperación de la depreciación no aplica a una transferencia por fallecimiento. Los herederos que venden poco después pueden deber poco o nada de impuesto sobre la ganancia de capital. Nuestra guía de [ganancias de capital y recuperación de depreciación](${p('impuestos')}) explica cómo funciona.`,
					'**Los números cambian después de la nueva tasación** Con las rentas actuales de un edificio con control de rentas que se ha tenido por mucho tiempo, un impuesto a la propiedad mucho más alto puede apretar el flujo de efectivo. Calcule los ingresos del edificio con el impuesto nuevo antes de decidir conservarlo.',
					`Algunas familias conservan el edificio por buenas razones: ingresos estables, espacio para subir rentas cuando cambian los inquilinos, o un intercambio 1031 más adelante. Sea cual sea el plan, decida con números reales. Una [opinión de valor gratuita](${BOV}) le da el valor actual y una idea de lo que el edificio dejaría al venderlo.`,
				],
			},
			{
				heading: 'Planear con tiempo como dueño',
				paragraphs: [
					`Si usted tiene edificios de apartamentos y piensa pasarlos a sus hijos, la Proposición 19 cambia la planeación. Un regalo en vida se vuelve a tasar para el impuesto a la propiedad igual que una herencia, y conserva su base original para el impuesto sobre la renta, así que quien lo recibe puede deber más impuesto sobre la ganancia de capital al vender. Nuestra [guía de la Proposición 13](${p('prop13')}) explica la diferencia entre regalar y heredar, y qué provoca y qué no provoca una nueva tasación. También tenemos una guía sobre si conviene [traspasar el edificio a sus hijos o venderlo](${p('hijos')}).`,
					'La Proposición 19 también permite que los dueños de 55 años o más, con una discapacidad severa o víctimas de un desastre lleven el valor tasado de su vivienda a una vivienda nueva, pero eso aplica solo a la residencia principal, no a una propiedad de renta.',
					'Estas reglas son técnicas y los plazos son estrictos. Revise su plan con un abogado de herencias y un contador público, y confirme los detalles con el Asesor del Condado.',
				],
			},
			{
				heading: 'Hable con nosotros',
				paragraphs: [
					`Ya sea que usted heredó un edificio o que esté planeando para su familia, podemos mostrarle cuánto vale el edificio hoy y cómo lo vería un comprador. Pida una [opinión de valor gratuita](${BOV}). Troy habla español.`,
					'Este artículo es información general, no asesoría fiscal ni legal. Confirme cómo aplica la Proposición 19 a su propiedad con un abogado de herencias, un contador público o el Asesor del Condado.',
				],
			},
			{
				heading: 'Fuentes',
				paragraphs: [
					'[Junta de Igualación: Proposición 19 (en inglés)](https://www.boe.ca.gov/prop19/)',
					'[Junta de Igualación: carta a los asesores 2026/026, preguntas y respuestas sobre la Proposición 19 (3 de agosto de 2026) (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/lta26026.pdf)',
					'[Junta de Igualación: carta a los asesores 2025/009, cantidad ajustada de la exclusión (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/lta25009.pdf)',
					'[Junta de Igualación: carta a los asesores 2022/012 (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/lta22012.pdf)',
					'[Junta de Igualación: carta a los asesores 2021/008 (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/lta21008.pdf)',
					'[Junta de Igualación: regla 462.260, fecha del cambio de dueño (en inglés)](https://www.boe.ca.gov/proptaxes/pdf/rules/Rule462_260.pdf)',
					'[Junta de Igualación: Proposiciones 58 y 193 (en inglés)](https://www.boe.ca.gov/proptaxes/faqs/propositions58.htm)',
					'[Auditor-Contralor del Condado de LA: Guía del Contribuyente 2025-2026 (en inglés)](https://auditor.lacounty.gov/wp-content/uploads/2026/05/2025-2026-Taxpayers-Guide.pdf)',
					'[Tesorero y Recaudador del Condado de LA: impuesto suplementario (en inglés)](https://www.propertytax.lacounty.gov/Home/SupplementalSecuredProperty)',
					'[26 U.S.C. sección 1014, base de una propiedad heredada (en inglés)](https://www.law.cornell.edu/uscode/text/26/1014)',
					'[26 U.S.C. sección 1250, recuperación de depreciación (en inglés)](https://www.law.cornell.edu/uscode/text/26/1250)',
				],
			},
		],
		faqs: [
			{
				q: '¿La Proposición 19 aplica a las propiedades de renta?',
				a: 'No. Desde el 16 de febrero de 2021, la exclusión entre padres e hijos solo cubre una vivienda familiar que se convierta en la residencia principal del hijo, y las granjas familiares. La Junta de Igualación indica que una propiedad de renta transferida entre padres e hijos no califica, así que un edificio de apartamentos heredado se vuelve a tasar a valor de mercado.',
			},
			{
				q: '¿Subirá mi impuesto a la propiedad si heredo un edificio de apartamentos en California?',
				a: 'Normalmente sí. El edificio se vuelve a tasar a su valor de mercado a la fecha del fallecimiento. En un edificio que se ha tenido por mucho tiempo, el impuesto puede multiplicarse, y el Condado envía cuentas suplementarias por la diferencia desde esa fecha.',
			},
			{
				q: '¿Y si mi padre o madre vivía en una unidad del edificio?',
				a: 'Solo la unidad que era la residencia principal del padre puede calificar, y solo si un hijo se muda a ella dentro de un año y presenta la exención de propietario dentro de un año y el formulario de reclamo a tiempo. El resto del edificio se vuelve a tasar a valor completo.',
			},
			{
				q: '¿Tener el edificio en una LLC evita la nueva tasación con la Proposición 19?',
				a: 'No. La Junta de Igualación indica que la exclusión entre padres e hijos no aplica a transferencias hacia o desde entidades legales ni a transferencias de participaciones dentro de ellas.',
			},
			{
				q: '¿Cuál es el límite de la exclusión de la Proposición 19?',
				a: 'Para una vivienda familiar que califica, la exclusión tiene un límite igual al valor tasado existente más $1,044,586 para transferencias del 16 de febrero de 2025 al 15 de febrero de 2027. Cualquier valor por encima de eso se suma al valor tasado anterior.',
			},
			{
				q: '¿Debo vender un edificio de apartamentos que heredé?',
				a: 'Depende de los números. Una propiedad heredada generalmente recibe una base actualizada, así que una venta poco después puede traer poco impuesto sobre la ganancia de capital, mientras que conservarla significa pagar impuesto a la propiedad sobre el valor nuevo. Compare los ingresos con el impuesto nuevo contra lo que dejaría una venta, y busque asesoría fiscal.',
			},
		],
	},
];
