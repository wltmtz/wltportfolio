export const deliveryPointData = {
	seo: {
		title: 'Delivery Point — Caso de estudio | Walter Martínez',
		description:
			'Cómo diseñamos de punta a punta un servicio de pedido por QR y entrega en puerta de embarque en Aeroparque y Ezeiza, y qué aprendizajes críticos de negocio dejó su implementación.',
	},
	hero: {
		breadcrumbCurrent: 'Delivery Point',
		eyebrow: 'Aeropuertos Argentina 2000 · Service Design & MVP · 2021',
		title: 'Delivery Point: un nuevo canal de ingresos en plena reactivación',
		subtitle:
			'Cómo diseñamos de punta a punta un servicio de pedido por QR y entrega en puerta de embarque en Aeroparque y Ezeiza, y qué aprendizajes críticos de negocio dejó su implementación.',
		ctaLabel: 'Explorar el caso',
		image: 'projects/delivery-point/hero-gate.jpg',
		imageWidth: 750,
		imageHeight: 428,
		imageAlt: 'Mesa de preembarque con la carpa y el QR de Delivery Point.',
		meta: [
			{
				label: 'Rol',
				value:
					'Formaba parte del equipo como diseñador de servicio, research/naming, alineación de web app y despliegue integral en terminal',
			},
			{
				label: 'Equipo',
				value: 'Célula interdisciplinaria (Comercial Gastronomía, Marketing, Atención al Cliente y Diseño)',
			},
			{
				label: 'Alcance',
				value: 'Aeroparque Jorge Newbery y Aeropuerto Internacional de Ezeiza',
			},
			{
				label: 'Estado',
				value: 'MVP lanzado en operación · Caso de aprendizaje de negocio',
			},
		],
	},
	context: {
		eyebrow: 'Contexto y oportunidad de negocio',
		title: 'Reactivar el consumo comercial con protocolos sanitarios estrictos',
		lead: 'Tras el freno total de la actividad aérea producto de la crisis sanitaria global, el desafío era generar ingresos incrementales para los locales gastronómicos en un contexto de tráfico reducido, aforos limitados y temor a las filas.',
		image: 'projects/delivery-point/context-table.jpg',
		imageWidth: 960,
		imageHeight: 1280,
		imageAlt: 'Carpa de mesa y celular con el menú de Delivery Point en una mesa de preembarque.',
		points: [
			{
				title: 'La oportunidad en preembarque',
				text: 'El pasajero ya había pasado seguridad y contaba con tiempo muerto en puerta, pero evitaba aglomeraciones en los patios de comida o perder su asiento distanciado.',
			},
			{
				title: 'El modelo de negocio (y potencial Dark Kitchen)',
				text: 'Llevar la oferta gastronómica al asiento mediante QR, comprometiendo entrega en ≤ 20 minutos. Además, el modelo abría una palanca de rentabilidad clave: operar cocinas sin salida directa al público (dark kitchens, como el caso de Pizza Zen) para monetizar capacidad productiva ociosa.',
			},
		],
	},
	research: {
		eyebrow: 'Investigación y validación de concepto',
		title: 'Encuestas en campo para validar hábitos y naming',
		lead: 'Antes del lanzamiento diseñé y ejecutamos un relevamiento presencial en Aeroparque y Ezeiza (200 encuestas por aeropuerto) para entender hábitos de consumo y validar qué nombre comunicaba mejor la propuesta de valor.',
		image: 'projects/delivery-point/survey-sheet.jpg',
		imageWidth: 1283,
		imageHeight: 908,
		imageAlt:
			'Planilla de las encuestas en campo, con las alternativas Scan & Eat, Bring It! y Delivery Point.',
		findingsTitle: 'Hallazgos clave',
		findings: [
			{
				title: 'Proceso',
				text: 'Se testearon tres alternativas de naming: Scan & Eat, Bring It! y Delivery Point.',
			},
			{
				title: 'Naming',
				text: 'Delivery Point resultó ganador por su anclaje inmediato con el concepto de entrega directa de comida sin fricción lingüística.',
			},
			{
				title: 'Hábitos del usuario',
				text: 'Se relevaron expectativas de consumo habituales (cafetería, sándwiches, platos rápidos) y disposición a pedir desde el asiento.',
			},
		],
	},
	service: {
		eyebrow: 'Diseño del servicio y despliegue omnicanal',
		title: 'De la pantalla al espacio físico: un servicio de punta a punta',
		lead: 'Mi rol articuló la experiencia digital dentro de las restricciones técnicas del MVP con toda la arquitectura de comunicación y operación en terminal.',
		blocksTitle: 'Tres bloques de ejecución:',
		flow: {
			title: 'Flujo digital (Web app sin descarga)',
			steps: [
				'Escaneo de QR asociado a mesa/sector',
				'Selección de local y producto',
				'Carga de nombre y ubicación (puerta de embarque)',
				'Pago online (MercadoPago) o contra entrega.',
			],
		},
		blocks: [
			{
				title: 'Arquitectura de comunicación en Terminal',
				text: 'Selección estratégica de puntos de contacto en Aeroparque, coordinación de espacios de publicidad con Comercial, de piezas con diseñadores y gestión de proveedores para producir e instalar carpas de mesa, vinilos, tótems, pantallas digitales y mobiliario demarcado.',
			},
			{
				title: 'Operación y mejora continua',
				text: 'Recorridas periódicas de observación en preembarque, relevamiento de fricciones en vivo y junto a Atención al Cliente, y coordinación con Comercial para ajustar la operación con los concesionarios gastronómicos.',
			},
		],
		gallery: [
			{
				src: 'projects/delivery-point/terminal-hall.jpg',
				width: 2016,
				height: 1134,
				alt: 'Preembarque con pantallas y piezas de Delivery Point junto a los asientos.',
			},
			{
				src: 'projects/delivery-point/terminal-tables.jpg',
				width: 2016,
				height: 1134,
				alt: 'Mesas de preembarque con pasajeros y carpas de Delivery Point.',
			},
			{
				src: 'projects/delivery-point/scan-qr.jpg',
				width: 720,
				height: 960,
				alt: 'Mano escaneando el código QR de Delivery Point sobre la mesa.',
			},
		],
	},
	diagnosis: {
		eyebrow: 'Diagnóstico crítico y aprendizajes de negocio',
		title: 'Por qué el MVP no escaló: lecciones de producto y negocio',
		lead: 'A pesar de haber validado la propuesta en campo y desplegado acciones de difusión internas y externas en medios —incluyendo cobertura y campañas en Clarín y Aviación Online—, la iniciativa cosechó buena recepción y comentarios positivos en redes sociales, pero no logró traducirse en un impacto comercial sostenido.',
		cards: [
			{
				title: 'Tracción comercial limitada (< 2%)',
				body: 'Las ventas generadas a través del MVP no superaron el 2% de la facturación mensual de los locales involucrados.',
				implication: 'Visibilidad y buen feedback en RRSS no equivalen a product-market fit comercial.',
			},
			{
				title: 'Tensión con los permisionarios',
				body: 'Los locales adheridos acompañaban la iniciativa, pero percibían un retorno marginal frente a la complejidad de sostenerla.',
				implication: 'Alinear incentivos y retorno visible con los permisionarios.',
			},
			{
				title: 'Brecha entre awareness y conversión real',
				body: 'La visibilidad mediática y el buen feedback en redes sociales generaron interés, pero no resolvieron los gatillos de compra ni la fricción real del pasajero en el momento de consumir.',
				implication:
					'Hay que validar desde el inicio qué acelera la conversión efectiva y cómo se sostiene el valor para todas las partes.',
			},
		],
		lessonsTitle: 'Lecciones clave',
		lessons: [
			{
				title: 'Sin KPIs comerciales definidos',
				text: 'El proyecto nació como iniciativa táctica de reactivación, pero sin metas claras de conversión, ticket promedio ni criterios de éxito o corte.',
			},
			{
				title: 'Rigidez tecnológica por gobernanza externa',
				text: 'La solución digital se montó sobre una plataforma enlatada cuya selección respondió a definiciones directivas previas y no a los requerimientos de UX y operación del servicio, limitando la iteración del flujo.',
			},
			{
				title: 'Falta de discovery profundo de demanda y oferta',
				text: 'Se lanzó con un catálogo acotado de locales y productos sin validar en profundidad la elasticidad de precio, el mix ideal para consumo rápido ni la logística real de entrega en picos de embarque.',
			},
			{
				title: 'Contexto de tráfico reducido post-pandemia',
				text: 'La reactivación paulatina de vuelos redujo la masa crítica de pasajeros necesaria para sostener la operación dedicada de entrega.',
			},
		],
	},
};
