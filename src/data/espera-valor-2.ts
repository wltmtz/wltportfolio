export const esperaValor2Data = {
	seo: {
		title: 'La espera que genera valor — Caso de estudio | Walter Martínez',
		description:
			'Cómo validamos en campo una experiencia de trivia en vivo sin descarga de app en Aeroparque, resolviendo fricciones físicas reales y probando su tracción comercial con Shop Gallery.',
	},
	hero: {
		breadcrumbCurrent: 'La espera que genera valor',
		eyebrow: 'Aeropuertos Argentina 2000 · MVP & Field Research · 2019',
		titleLine1: 'La espera que',
		titleLine2: 'genera valor',
		subtitle:
			'Cómo validamos en campo una experiencia de trivia en vivo sin descarga de app en Aeroparque, resolviendo fricciones físicas reales y probando su tracción comercial con Shop Gallery.',
		image: 'projects/espera-valor-2/hero.jpg',
		ctaLabel: 'Explorar el caso',
		meta: [
			{
				label: 'Rol',
				value: 'Gestión de proyecto, UX Research & bajada de iteraciones',
			},
			{
				label: 'Cliente',
				value: 'Aeropuertos Argentina 2000 (Aeroparque)',
			},
			{
				label: 'Equipo',
				value: '3 personas (referente interno + 2 externos)',
			},
			{
				label: 'Estado',
				value: 'MVP validado en campo (5 días / 148 partidas)',
			},
		],
	},
	origin: {
		eyebrow: 'Orígen de la idea',
		title: 'Validar en campo antes de escalar',
		text: 'El proyecto partió de una dinámica en un taller de agilidad enfocada en cómo amplificar y mejorar la experiencia del pasajero durante las esperas en preembarque —un momento clave con tiempo disponible pero poca interacción—, combinando awareness de marca y potencial de negocio. Salimos a validar esa idea en campo para comprobar qué funcionaba, qué generaba tracción y qué había que ajustar sobre la marcha.',
	},
	why: {
		eyebrow: 'Contexto y objetivo de negocio',
		title: '¿Por qué intervenir la espera en puerta?',
		lead: 'El preembarque concentra tráfico cautivo con atención dispersa entre el celular y cartelería pasiva que pasa desapercibida.',
		journeyLabel: 'Journey de la persona usuaria en el aeropuerto.',
		journey: [
			{ label: 'Arribo al\naeropuerto', image: 'projects/espera-valor-2/journey-neutral.png' },
			{ label: 'Check in\nDespacho equipaje', image: 'projects/espera-valor-2/journey-worried.png' },
			{ label: 'Seguridad\nMigraciones', image: 'projects/espera-valor-2/journey-worried.png' },
			{
				label: 'Espera en\nzona de\nembarque',
				image: 'projects/espera-valor-2/journey-cool.png',
				active: true,
			},
			{ label: 'Embarque', image: 'projects/espera-valor-2/journey-smile.png' },
			{ label: 'Vuelo y\narrbio', image: 'projects/espera-valor-2/journey-cool.png' },
		],
		columns: [
			{
				title: 'El desafío de UX',
				text: 'Captar atención real en un entorno ruidoso y cambiante, logrando que los pasajeros jueguen desde su teléfono sin instalar una app ni registrarse.',
			},
			{
				title: 'La hipótesis de negocio',
				text: 'Probar si una dinámica interactiva en pantalla compartida puede sostener engagement y traccionar tráfico real hacia comercios de la terminal (canje de premios en Shop Gallery).',
			},
		],
		playTitle: 'Jugar en 3 pasos',
		steps: [
			{
				image: 'projects/espera-valor-2/paso-1.jpg',
				alt: 'Mano escaneando un QR en un tótem, con un teclado de PIN al lado.',
				text: 'Escaneá QR / Ingresá PIN del juego.',
			},
			{
				image: 'projects/espera-valor-2/paso-2.jpg',
				alt: 'Mano sosteniendo un celular con la trivia en pantalla.',
				text: 'Jugá en vivo desde tu celular',
			},
			{
				image: 'projects/espera-valor-2/paso-3.jpg',
				alt: 'Mostrador entregando un premio.',
				text: 'Retirá tu premio en Shop Gallery',
			},
		],
	},
	field: {
		eyebrow: 'Investigación en terreno: 5 días, 5 iteraciones',
		title: 'Observación en terreno e iteración diaria',
		lead: 'Llevamos el MVP a Aeroparque durante 5 jornadas con objetivos específicos, combinando métricas de uso en tiempo real con entrevistas inmediatas post-partida (guerrilla testing) para ajustar el producto día a día.',
		image: 'projects/espera-valor-2/prototipo.jpg',
		imageAlt:
			'Sala de embarque de Aeroparque y el prototipo de Puertateinment montado junto a la puerta 13.',
		prototypeLabel: 'Prototipo',
		prototype: [
			'Se montó una TV de 43 pulgadas a un soporte con ruedas para poder fácilmente probar diferentes ubicaciones.',
			'La TV estaba conectada vía HDMI a una PC con Internet para poder correr el juego, los usuarios se conectaban desde sus celulares ingresando a puertateinment.com.',
		],
		tests: [
			{
				label: 'Prueba 1',
				title: 'Entorno',
				text: 'Mapeo físico del espacio y flujo de espera en puerta.',
			},
			{
				label: 'Prueba 2',
				title: 'Engagement',
				text: 'Medición de entrada rápida sin fricción de descarga.',
			},
			{
				label: 'Prueba 3',
				title: 'Retención',
				text: 'Evaluación de repetición de partidas durante la espera.',
			},
			{
				label: 'Prueba 4',
				title: 'Contenido',
				text: 'Ajuste de temáticas, ritmo y duración de preguntas.',
			},
			{
				label: 'Prueba 5',
				title: 'Evaluación general',
				text: 'Validación del circuito completo con entrega de premios.',
			},
		],
	},
	learning: {
		eyebrow: 'Hallazgos e iteraciones de producto',
		title: 'Aprendiendo del contexto físico: del hallazgo a la solución',
		lead: 'Estar físicamente en la terminal reveló comportamientos que ningún testeo remoto habría detectado.',
		iterations: [
			{
				label: 'Iteración 1',
				title: 'Visibilidad en sala',
				friction:
					'La UI seguía la estética institucional de AA2000 y se mimetizaba con avisos y cartelería del aeropuerto.',
				solution:
					'Rediseñamos hacia una interfaz gamificada de alto contraste y movimiento, asegurando coherencia marcaria en las pantallas ejecutadas por terceros.',
			},
			{
				label: 'Iteración 2',
				title: 'Ergonomía y distancia',
				friction:
					'Los pasajeros no querían dejar su asiento ni su equipaje, y los reflejos dificultaban leer rápido a distancia.',
				solution:
					'Ajustamos escalas tipográficas y jerarquías para garantizar lectura clara a más de 15 metros desde el asiento.',
			},
			{
				label: 'Iteración 3',
				title: 'Prueba social y arranque',
				friction: 'A los pasajeros les daba vergüenza ser los primeros en entrar a una sala vacía.',
				solution:
					'Sumamos jugadores virtuales (bots) para destrabar el inicio de partida, disparando la competencia orgánica entre desconocidos.',
			},
		],
	},
	traction: {
		eyebrow: 'Resultados e impacto en campo',
		title: 'Tracción validada con pasajeros reales',
		lead: 'En 5 días de prueba piloto en Aeroparque, el producto demostró adopción rápida, repetición de uso y conversión física en tienda.',
		metrics: [
			{ value: '148', label: 'Partidas jugadas en 5 días' },
			{ value: '2,46', label: 'Engagement (jugadores promedio por partida)' },
			{ value: '59%', label: 'Tasa de retención (jugadores que repitieron partida)' },
			{
				value: '78%',
				label: 'Premios reclamados en el local de Shop Gallery (latas de cubanitos rellenos)',
			},
		],
		note: '* Valores obtenidos en pruebas específicas. Prueba de engagement 6/12/2019. Prueba de retención 13/12/2019. Prueba de premios 18/12/2019.',
		nps: {
			value: '+53 NPS',
			text: 'Nivel de satisfacción y fotos orgánicas compartidas en redes',
		},
		image: 'projects/espera-valor-2/resultados.jpg',
		imageAlt:
			'Pasajeros en la puerta 13 y una jugadora frente a la pantalla del juego durante la prueba.',
		bars: [
			{
				parts: [
					{ value: 57.1, display: '57,1%', label: 'Mujeres' },
					{ value: 42.9, display: '42,9%', label: 'Hombres' },
				],
			},
			{
				parts: [{ value: 58.5, display: '58,5%', label: 'Jugadores entre 25 y 44 años' }],
			},
		],
		positiveTitle: 'Comentarios positivos',
		positive: [
			{
				quote: 'Muy buena la idea para la espera. Muy entretenido.',
				who: '(Mujer - 35 a 44 años)',
			},
			{
				quote: 'Es divertido y hace más corta la espera',
				who: '(Mujer - 25 a 34 años)',
			},
			{
				quote: 'Es lindo poder pasar el tiempo ganando algo de paso!',
				who: '(Hombre - 25 a 44 años)',
			},
		],
		negativeTitle: 'Comentarios negativos',
		negative: [
			{ quote: 'No está bien explicado.', who: '(Hombre - 35 a 44 años)' },
			{ quote: 'Todavía no lo conozco bien', who: '(Mujer - +65 años)' },
			{ quote: 'No me mostraba las imágenes.', who: '(Hombre - 45 a 54 años)' },
		],
		negativeNote:
			'Durante las primeras pruebas se detectaron áreas de mejora respecto de cómo explicar mejor el juego. Estas cuestiones fueron corregidas y en las siguientes pruebas dejaron de observarse estos comentarios.',
		constructiveTitle: 'Comentarios constructivos',
		constructive: [
			{
				quote:
					'Podrían incorporar trivias no relacionadas a destinos/paisajes. Por ejemplo acertijos, matemáticas (que son difícil de calcular porque está la presión del tiempo)',
				who: '(Hombre - 25 a 34 años)',
			},
			{
				quote: 'Preguntas de flora y fauna argentina.',
				who: '(Mujer - 25 a 34 años)',
			},
			{
				quote: 'Se debería agregar más destinos en cada partida.',
				who: '(Hombre - 25 a 34 años)',
			},
		],
		constructiveNote:
			'Varias personas hicieron comentarios respecto del contenido. Cuantos más contenidos y variedad haya mejor.',
	},
	scale: {
		eyebrow: 'Visión de escalabilidad y monetización',
		title: 'De experimento en puerta a canal comercial escalable',
		leadBefore: 'Con una tasa observada de ~6 partidas por hora, el modelo proyectó un alcance superior a ',
		leadStrong: '1,5 millones de jugadores al año solo en Aeroparque',
		leadAfter: ' (proyecto pausado antes de producción por la pandemia).',
		stats: [
			{ value: '~6', label: 'Partidas por hora' },
			{ value: '1,5 millones', label: 'Jugadores al año solo en Aeroparque' },
		],
		pillarsTitle: '3 pilares de negocio para producción:',
		pillars: [
			{
				title: 'Sponsorship & retail media:',
				text: 'Preguntas auspiciadas y pantallas de alto engagement en tiempo cautivo.',
			},
			{
				title: 'Tráfico a comercios (O2O):',
				text: 'Cupones y recompensas canjeables en locales de la terminal (validado con 78% de redención en Shop Gallery).',
			},
			{
				title: 'Adquisición para ecosistema digital:',
				text: 'Conversión en pantalla de podio hacia la app oficial de AA2000 con modo offline en vuelo.',
			},
		],
	},
};
