// SILO category hubs. Each maps to /categories/[slug] (and /es/categories/[slug]).
export interface Category {
  slug: string;
  title: string;
  short: string;
  description: string;
  title_es: string;
  short_es: string;
  description_es: string;
  icon: string;
  clusterKeyword: string;
}

export const categories: Category[] = [
  {
    slug: 'best-chargers',
    title: 'Best Home EV Chargers',
    short: 'Chargers',
    description:
      'Independent, tested rankings of the best Level 2 home EV chargers by budget, amperage and features.',
    title_es: 'Mejores cargadores EV para casa',
    short_es: 'Cargadores',
    description_es:
      'Rankings independientes y probados de los mejores cargadores domésticos de Nivel 2 por presupuesto, amperaje y prestaciones.',
    icon: '⚡',
    clusterKeyword: 'best home ev charger',
  },
  {
    slug: 'by-car-model',
    title: 'Chargers by Car Model',
    short: 'By Car Model',
    description:
      'The right home charger for your exact EV — matched to its onboard charger, connector (J1772/NACS) and real-world charging speed.',
    title_es: 'Cargadores por modelo de coche',
    short_es: 'Por modelo',
    description_es:
      'El cargador doméstico adecuado para tu coche eléctrico, ajustado a su cargador de a bordo, conector (J1772/NACS) y velocidad real de carga.',
    icon: '🚗',
    clusterKeyword: 'best ev charger for [model]',
  },
  {
    slug: 'installation',
    title: 'Installation & Electrical',
    short: 'Installation',
    description:
      'Real installation costs, permits, panel and breaker requirements, and how to hire a licensed electrician.',
    title_es: 'Instalación y electricidad',
    short_es: 'Instalación',
    description_es:
      'Costes reales de instalación, permisos, requisitos de cuadro y magnetotérmico, y cómo contratar a un electricista colegiado.',
    icon: '🔧',
    clusterKeyword: 'ev charger installation cost',
  },
  {
    slug: 'incentives',
    title: 'Rebates & Incentives',
    short: 'Incentives',
    description:
      'Federal tax credit plus state-by-state and utility rebates that lower the cost of your home charging setup.',
    title_es: 'Ayudas e incentivos',
    short_es: 'Incentivos',
    description_es:
      'Crédito fiscal federal más ayudas por estado y de las compañías eléctricas que reducen el coste de tu instalación de carga en casa.',
    icon: '💰',
    clusterKeyword: 'ev charger tax credit rebate',
  },
  {
    slug: 'adapters-connectors',
    title: 'Adapters & Connectors',
    short: 'Adapters',
    description:
      'NACS vs J1772, Tesla adapters, and everything about plug standards during the 2025–2026 transition.',
    title_es: 'Adaptadores y conectores',
    short_es: 'Adaptadores',
    description_es:
      'NACS frente a J1772, adaptadores Tesla y todo sobre los estándares de conector durante la transición de 2025–2026.',
    icon: '🔌',
    clusterKeyword: 'NACS J1772 adapter',
  },
  {
    slug: 'accessories',
    title: 'Cables & Accessories',
    short: 'Accessories',
    description:
      'Cable organizers, holsters, extension solutions, surge protection and the gear that completes your setup.',
    title_es: 'Cables y accesorios',
    short_es: 'Accesorios',
    description_es:
      'Organizadores de cable, soportes, extensiones, protección contra sobretensiones y todo lo que completa tu instalación.',
    icon: '🧰',
    clusterKeyword: 'ev charger accessories',
  },
];

/** Helper: return locale-aware category fields. */
export function localizedCategory(c: Category, lang: 'en' | 'es') {
  return lang === 'es'
    ? { ...c, title: c.title_es, short: c.short_es, description: c.description_es }
    : c;
}
