export interface ProjectMetric {
	value: string;
	label: string;
}

export type ProjectStatus = 'published' | 'coming-soon';

export type ProjectVariant = 'featured' | 'horizontal' | 'standard';

export interface Project {
	id: string;
	slug: string;
	title: string;
	category: string;
	filterCategory: string;
	description: string;
	metrics: ProjectMetric[];
	tags?: string[];
	expandable?: boolean;
	backgroundImage: string;
	cardImage?: string;
	backgroundPosition?: string;
	status: ProjectStatus;
	statusLabel: string;
	href?: string;
	featured?: boolean;
}

export const projects: Project[] = [
	{
		id: 'dcs-flow-title',
		slug: 'dcs-flow',
		title: 'DCS Flow',
		category: 'Enterprise · Operación Aeroportuaria',
		filterCategory: 'Travel Tech',
		description:
			'Evolución de herramientas legacy de check-in y embarque hacia una plataforma unificada, co-diseñada a partir de investigación en campo y validación con agentes reales.',
		metrics: [
			{ value: '10–30 s', label: 'Check-in por pasajero' },
			{ value: '6×', label: 'Capacidad por hora' },
		],
		tags: ['Product Design', 'UX Research', 'Architecture'],
		backgroundImage: 'projects/dcs-flow/dcs-hero-hall.webp',
		cardImage: 'projects/dcs-flow/dcs-hero-hall-card.webp',
		backgroundPosition: 'center center',
		status: 'published',
		statusLabel: 'Caso publicado',
		href: 'proyectos/dcs-flow',
		featured: true,
	},
	{
		id: 'espera-valor-2-title',
		slug: 'espera-que-genera-valor-2',
		title: 'La espera que genera valor',
		category: 'Aeropuertos Argentina 2000 · MVP & Field Research · 2019',
		filterCategory: 'Research',
		description:
			'Cómo validamos en campo una experiencia de trivia en vivo sin descarga de app en Aeroparque, resolviendo fricciones físicas reales y probando su tracción comercial con Shop Gallery.',
		metrics: [
			{ value: '148', label: 'Partidas en 5 días' },
			{ value: '+53', label: 'NPS' },
		],
		tags: ['UX Research', 'Field Research'],
		backgroundImage: 'projects/espera-valor-2/hero.jpg',
		cardImage: 'projects/espera-valor-2/hero-card.webp',
		backgroundPosition: 'center center',
		status: 'published',
		statusLabel: 'Caso publicado',
		href: 'proyectos/espera-que-genera-valor-2',
	},
	{
		id: 'delivery-point-title',
		slug: 'delivery-point',
		title: 'Delivery Point',
		category: 'AA2000 · Service Design & MVP',
		filterCategory: 'Research',
		description:
			'Servicio de pedido por QR y entrega en puerta de embarque en Aeroparque y Ezeiza, y los aprendizajes de negocio que dejó su implementación.',
		metrics: [
			{ value: '200', label: 'Encuestas por aeropuerto' },
			{ value: '< 2%', label: 'De la facturación mensual' },
		],
		tags: ['Service Design', 'Research'],
		backgroundImage: 'projects/delivery-point/hero-gate.jpg',
		cardImage: 'projects/delivery-point/hero-gate-card.webp',
		backgroundPosition: 'center center',
		status: 'published',
		statusLabel: 'Caso publicado',
		href: 'proyectos/delivery-point',
	},
	{
		id: 'kiu-booking-title',
		slug: 'kiu-booking-ecommerce',
		title: 'KIU Booking & E-commerce',
		category: 'B2B/B2C · Travel Tech & IA',
		filterCategory: 'Travel Tech',
		description:
			'Reducción de fricción en flujos transaccionales globales mediante analítica comportamental y síntesis con IA.',
		metrics: [
			{ value: '−34%', label: 'Rage clicks' },
			{ value: '+18%', label: 'Conversión' },
		],
		backgroundImage: 'images/booking-bg.webp',
		cardImage: 'images/booking-bg-card.webp',
		backgroundPosition: 'right center',
		status: 'coming-soon',
		statusLabel: 'Caso en preparación',
	},
];

export const projectCategories: string[] = [
	'Todos',
	...new Set(projects.map((project) => project.filterCategory)),
];
