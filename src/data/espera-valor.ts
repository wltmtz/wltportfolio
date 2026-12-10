export const esperaValorData = {
	seo: {
		title: 'La espera que genera valor — Caso de estudio | Walter Martínez',
		description:
			'Caso de estudio: un experimento en la fila de embarque que convierte la espera en un juego breve, validado con pasajeros reales y con tracción para escalar a un canal comercial.',
	},
	hero: {
		breadcrumbCurrent: 'La espera que genera valor',
		eyebrow: 'Caso de estudio · Experiencia en aeropuerto',
		titleLine1: 'La espera que',
		titleLine2: 'genera valor',
		subtitle:
			'Cómo la fila de embarque dejó de ser tiempo muerto y pasó a ser un juego breve, medido con pasajeros reales y con tracción para convertirse en canal.',
		ctaLabel: 'Explorar el caso',
		image: 'projects/dcs-flow/dcs-boarding-hall.webp',
		meta: [
			{ label: 'Rol', value: 'Product Designer' },
			{ label: 'Escenario', value: 'Puerta de embarque' },
			{ label: 'Método', value: 'Campo e iteración diaria' },
			{ label: 'Formato', value: 'Juego en el teléfono' },
		],
	},
	why: {
		eyebrow: 'El intervalo',
		title: '¿Por qué intervenir la espera en puerta?',
		lead: 'Entre la seguridad y el avión hay un tramo en el que el pasajero ya no avanza. Ahí se concentra atención, teléfono en mano y ningún intercambio de valor.',
		journey: [
			{ label: 'Llegada' },
			{ label: 'Check-in' },
			{ label: 'Seguridad' },
			{ label: 'Espera en puerta', active: true },
			{ label: 'Embarque' },
			{ label: 'A bordo' },
		],
		columns: [
			{
				title: 'Tiempo sin intercambio',
				text: 'En puerta la espera se vive como demora. La persona está quieta, pendiente de que la llamen, y la operación no tiene nada que ofrecerle en ese minuto.',
			},
			{
				title: 'Audiencia ya detenida',
				text: 'No hay que frenar a nadie: la fila ya lo hizo. Si la interacción entra en ese intervalo, la espera puede devolver juego, marca y un premio que se retira ahí.',
			},
		],
		playTitle: 'Jugar en 3 pasos',
		playLead: 'La mecánica cabe en el tiempo real de la fila. Tres gestos, sin cuenta y sin salir de la puerta.',
		steps: [
			{
				title: 'Escanear',
				text: 'El QR está en la puerta. No hay una app que instalar ni una cuenta que crear.',
			},
			{
				title: 'Jugar',
				text: 'Una partida corta, del tamaño del minuto que la persona tiene antes de que avance la cola.',
			},
			{
				title: 'Canjear',
				text: 'El premio se retira en el mismo lugar. El ciclo se cierra sin un paso extra fuera de la fila.',
			},
		],
	},
	field: {
		eyebrow: 'Discovery en puerta',
		title: 'Observación en terreno e iteración diaria',
		lead: 'El prototipo se probó en la fila, no en una sala. Cada día se miraba qué se entendía de lejos, qué se abandonaba y qué había que cambiar antes del vuelo siguiente.',
		quote: 'La persona ya está con el teléfono. El trabajo es entrar en ese minuto, no competir con él.',
		watchTitle: 'Qué se miraba cada día',
		signals: [
			{ title: 'Distancia', text: 'Si el llamado se lee antes de llegar al punto.' },
			{ title: 'Manos', text: 'Si se puede jugar con una mano y el equipaje.' },
			{ title: 'Fila', text: 'Si la partida termina antes de que avance la cola.' },
			{ title: 'Premio', text: 'Si se entiende sin que alguien lo explique.' },
			{ title: 'Otros', text: 'Si ver jugar a alguien alcanza para sumarse.' },
		],
	},
	learning: {
		eyebrow: 'Del lugar al diseño',
		title: 'Aprendiendo del contexto físico: del hallazgo a la solución',
		lead: 'Lo que cambió el diseño no salió de una entrevista fuera de la terminal. Salió de cómo se ocupa, se mira y se decide en esa fila.',
		cards: [
			{
				index: '01',
				title: 'El contexto manda',
				text: 'El mismo flujo, visto en un escritorio, no muestra la distancia, el ruido ni la fila que empuja. El hallazgo está en el lugar.',
			},
			{
				index: '02',
				title: 'Se invita de lejos',
				text: 'La pieza tiene que funcionar a varios metros. Si solo se entiende de cerca, la fila ya pasó de largo.',
			},
			{
				index: '03',
				title: 'Prueba social y premio',
				text: 'Ver a otros jugar, y un premio visible, convence más que cualquier texto de instrucción.',
			},
		],
	},
	traction: {
		eyebrow: 'Resultados del piloto',
		title: 'Tracción validada con pasajeros reales',
		lead: 'La prueba se midió con quien estaba en la puerta, en el horario del vuelo, sin armar una muestra aparte.',
		metrics: [
			{ value: '148', label: 'Participantes' },
			{ value: '2,5 min', label: 'Tiempo de juego' },
			{ value: '88%', label: 'Satisfacción' },
			{ value: '75%', label: 'Lo recomendaría' },
		],
		nps: {
			value: '+52',
			label: 'NPS',
			text: 'La espera dejó de medirse solo como demora.',
		},
		splits: [
			{
				title: 'Dónde jugaron',
				parts: [
					{ value: 57.1, label: 'En la fila', display: '57,1%' },
					{ value: 42.9, label: 'Ya sentados', display: '42,9%' },
				],
			},
		],
		completion: {
			value: 96.9,
			display: '96,9%',
			label: 'Entendieron la mecánica sin que alguien se las explique.',
		},
		groups: [
			{
				title: 'Qué sostuvo la tracción',
				tone: 'positive' as const,
				items: [
					'La partida cabe en el tiempo de la fila.',
					'El premio se entiende de un vistazo.',
					'Ver a otros jugar alcanza para empezar.',
				],
			},
			{
				title: 'Qué hubo que ajustar',
				tone: 'adjust' as const,
				items: [
					'El llamado no llegaba al fondo de la fila.',
					'El primer paso pedía más atención de la que hay.',
					'El premio no estaba en el campo de visión.',
				],
			},
			{
				title: 'Qué pasa al producto',
				tone: 'product' as const,
				items: [
					'La mecánica se puede repetir en otras puertas.',
					'El premio tiene que vivir en el mismo lugar.',
					'La pieza física es parte de la interfaz.',
				],
			},
		],
	},
	scale: {
		eyebrow: 'Después del piloto',
		title: 'De experimento en puerta a canal comercial escalable',
		lead: 'La fila no es un caso aislado. Es un inventario de atención que se repite en cada vuelo, con la misma mecánica y sin rehacer la operación.',
		stat: '+5 millones',
		statLabel: 'de esperas al año donde el canal puede repetirse.',
		points: [
			{
				title: 'Misma mecánica, otras puertas',
				text: 'El juego no se rediseña para cada vuelo. Se monta.',
			},
			{
				title: 'Marca y premio como módulo',
				text: 'Entran sin rehacer la operación ni el flujo de la puerta.',
			},
			{
				title: 'El ritmo es el de la fila',
				text: 'No hace falta un puesto nuevo ni más personal en puerta.',
			},
		],
	},
};
