// SILO category hubs. Each maps to /categories/[slug].
export interface Category {
  slug: string;
  title: string;
  short: string;
  description: string;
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
    icon: '⚡',
    clusterKeyword: 'best home ev charger',
  },
  {
    slug: 'by-car-model',
    title: 'Chargers by Car Model',
    short: 'By Car Model',
    description:
      'The right home charger for your exact EV — matched to its onboard charger, connector (J1772/NACS) and real-world charging speed.',
    icon: '🚗',
    clusterKeyword: 'best ev charger for [model]',
  },
  {
    slug: 'installation',
    title: 'Installation & Electrical',
    short: 'Installation',
    description:
      'Real installation costs, permits, panel and breaker requirements, and how to hire a licensed electrician.',
    icon: '🔧',
    clusterKeyword: 'ev charger installation cost',
  },
  {
    slug: 'incentives',
    title: 'Rebates & Incentives',
    short: 'Incentives',
    description:
      'Federal tax credit plus state-by-state and utility rebates that lower the cost of your home charging setup.',
    icon: '💰',
    clusterKeyword: 'ev charger tax credit rebate',
  },
  {
    slug: 'adapters-connectors',
    title: 'Adapters & Connectors',
    short: 'Adapters',
    description:
      'NACS vs J1772, Tesla adapters, and everything about plug standards during the 2025–2026 transition.',
    icon: '🔌',
    clusterKeyword: 'NACS J1772 adapter',
  },
  {
    slug: 'accessories',
    title: 'Cables & Accessories',
    short: 'Accessories',
    description:
      'Cable organizers, holsters, extension solutions, surge protection and the gear that completes your setup.',
    icon: '🧰',
    clusterKeyword: 'ev charger accessories',
  },
];
