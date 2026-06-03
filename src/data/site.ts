// Central configuration for the whole site. Edit brand details here.
export const site = {
  name: 'VoltNest',
  domain: 'voltnest.com',
  url: 'https://www.voltnest.com',
  tagline: 'Charge smarter at home.',
  description:
    'VoltNest is the independent guide to home EV charging: tested Level 2 charger reviews, model-by-model picks, installation costs, NACS adapters and state-by-state incentives.',
  locale: 'en_US',
  lang: 'en',
  // Replace with your real AdSense client id (ca-pub-xxxxxxxxxxxxxxxx) when approved.
  adsenseClientId: '',
  // Amazon Associates tracking id.
  amazonTag: 'voltnest-20',
  social: {
    twitter: '@voltnesthq',
    youtube: 'https://youtube.com/@voltnesthq',
  },
  author: {
    name: 'VoltNest Editorial Team',
    bio: 'Licensed electricians and daily EV drivers who test home charging gear in real garages.',
  },
};

export const nav = [
  { label: 'Reviews', href: '/reviews' },
  { label: 'Comparisons', href: '/comparisons' },
  { label: 'Buying Guides', href: '/guides' },
  { label: 'By Car Model', href: '/categories/by-car-model' },
  { label: 'Incentives', href: '/categories/incentives' },
  { label: 'Blog', href: '/blog' },
];

export const footerLinks = {
  Content: [
    { label: 'Reviews', href: '/reviews' },
    { label: 'Comparisons', href: '/comparisons' },
    { label: 'Buying Guides', href: '/guides' },
    { label: 'Blog', href: '/blog' },
    { label: 'All Categories', href: '/categories' },
  ],
  Tools: [
    { label: 'Charging Cost Calculator', href: '/tools/charging-cost-calculator' },
    { label: 'Best Charger Finder', href: '/categories/by-car-model' },
    { label: 'State Incentives', href: '/categories/incentives' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Editorial Policy', href: '/editorial-policy' },
  ],
  Legal: [
    { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
};

export const affiliateDisclosure =
  'VoltNest is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no extra cost to you. We only recommend gear we would install in our own garage.';
