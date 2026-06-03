// Affiliate product catalog. Prices/links are updated by scripts/update-prices.mjs.
//
// affiliateUrl currently uses WORKING Amazon SEARCH links that carry your associate tag.
// They always resolve (no "page not found"). When you have real product ASINs, swap each
// to a direct link, e.g. https://www.amazon.com/dp/<ASIN>?tag=voltnest-20
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  amps: number;
  connector: 'J1772' | 'NACS' | 'J1772 + NACS adapter';
  hardwired: boolean;
  smart: boolean;
  cableLength: number; // feet
  rating: number;
  network: 'amazon' | 'wallbox' | 'emporia' | 'chargepoint' | 'grizzl-e';
  affiliateUrl: string;
  inStock: boolean;
  highlight: string;
  bestFor: string;
}

export const products: Product[] = [
  {
    id: 'emporia-level2',
    name: 'Emporia Level 2 EV Charger',
    brand: 'Emporia',
    price: 399,
    amps: 48,
    connector: 'J1772',
    hardwired: false,
    smart: true,
    cableLength: 24,
    rating: 4.7,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=Emporia+Level+2+EV+Charger&tag=voltnest-20',
    inStock: true,
    highlight: 'Best value 48A smart charger with energy monitoring',
    bestFor: 'Most EV owners on a budget',
  },
  {
    id: 'wallbox-pulsar-plus',
    name: 'Wallbox Pulsar Plus 48A',
    brand: 'Wallbox',
    price: 649,
    amps: 48,
    connector: 'J1772',
    hardwired: true,
    smart: true,
    cableLength: 25,
    rating: 4.6,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=Wallbox+Pulsar+Plus+48A&tag=voltnest-20',
    inStock: true,
    highlight: 'Compact premium charger with strong app + power sharing',
    bestFor: 'Multi-EV households',
  },
  {
    id: 'chargepoint-home-flex',
    name: 'ChargePoint Home Flex',
    brand: 'ChargePoint',
    price: 549,
    amps: 50,
    connector: 'J1772',
    hardwired: false,
    smart: true,
    cableLength: 23,
    rating: 4.5,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=ChargePoint+Home+Flex&tag=voltnest-20',
    inStock: true,
    highlight: 'Mature app + network integration, adjustable amperage',
    bestFor: 'Smart-home power users',
  },
  {
    id: 'grizzl-e-classic',
    name: 'Grizzl-E Classic 40A',
    brand: 'United Chargers',
    price: 399,
    amps: 40,
    connector: 'J1772',
    hardwired: false,
    smart: false,
    cableLength: 24,
    rating: 4.4,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=Grizzl-E+Classic+EV+Charger&tag=voltnest-20',
    inStock: true,
    highlight: 'Rugged, weatherproof, no-frills reliability',
    bestFor: 'Outdoor / cold-climate installs',
  },
  {
    id: 'tesla-wall-connector',
    name: 'Tesla Wall Connector (Gen 3)',
    brand: 'Tesla',
    price: 475,
    amps: 48,
    connector: 'NACS',
    hardwired: true,
    smart: true,
    cableLength: 24,
    rating: 4.7,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=Tesla+Wall+Connector&tag=voltnest-20',
    inStock: true,
    highlight: 'Best pick for Tesla and NACS-native EVs',
    bestFor: 'Tesla & NACS vehicles',
  },
  {
    id: 'shockflo-s1',
    name: 'ShockFlo S1 Level 2 Charger',
    brand: 'ShockFlo',
    price: 329,
    amps: 40,
    connector: 'J1772',
    hardwired: false,
    smart: true,
    cableLength: 25,
    rating: 4.3,
    network: 'amazon',
    affiliateUrl: 'https://www.amazon.com/s?k=ShockFlo+Level+2+EV+Charger&tag=voltnest-20',
    inStock: true,
    highlight: 'Cheapest reliable smart charger we tested',
    bestFor: 'Tightest budgets',
  },
];

export const topPick = products[0];
