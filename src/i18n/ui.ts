// Central translation dictionary for the whole site (EN default, ES secondary).
// Add a key here and it's available via useTranslations(lang)('key').

export const languages = { en: 'English', es: 'Español' } as const;
export const defaultLang = 'en';
export type Lang = keyof typeof languages;

export const ui = {
  en: {
    // language switcher
    'lang.en': 'English',
    'lang.es': 'Español',
    'lang.switchTo': 'Ver en español',

    // nav
    'nav.reviews': 'Reviews',
    'nav.comparisons': 'Comparisons',
    'nav.guides': 'Buying Guides',
    'nav.byModel': 'By Car Model',
    'nav.incentives': 'Incentives',
    'nav.blog': 'Blog',

    // common
    'common.skip': 'Skip to content',
    'common.home': 'Home',
    'common.explore': 'Explore',
    'common.viewAll': 'View all articles',
    'common.readGuide': 'Read the full buying guide',
    'common.checkPrice': 'Check price',
    'common.checkPriceAmazon': 'Check price on Amazon',
    'common.topPick': 'Top pick',
    'common.outOfStock': 'Out of stock',
    'common.ad': 'Advertisement',
    'common.by': 'By',
    'common.published': 'Published',
    'common.updated': 'Updated',
    'common.bestFor': 'Best for',
    'common.menu': 'Toggle menu',

    // tagline / brand
    'brand.tagline': 'Charge smarter at home.',
    'footer.blurb': 'Independent, tested advice for charging your EV at home.',

    // disclosure
    'disclosure.label': 'Affiliate disclosure:',
    'disclosure.text':
      'VoltNest is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no extra cost to you. We only recommend gear we would install in our own garage.',
    'table.note': 'Prices are indicative and update automatically. We may earn a commission from links above.',

    // footer headings
    'footer.Content': 'Content',
    'footer.Tools': 'Tools',
    'footer.Company': 'Company',
    'footer.Legal': 'Legal',
    'footer.rights': 'All rights reserved.',
    'footer.amazon': 'As an Amazon Associate we earn from qualifying purchases.',

    // opt-in
    'optin.title': 'Get the Home EV Charging Cheat Sheet (free)',
    'optin.text':
      'Join 12,000+ EV owners. One email: charger picks by car model, install cost ranges, and the current federal + state incentives. No spam.',
    'optin.placeholder': 'you@example.com',
    'optin.button': 'Send me the guide',
    'optin.sent': 'Check your inbox!',
    'optin.privacy': 'We respect your privacy. Unsubscribe anytime.',

    // faq
    'faq.title': 'Frequently asked questions',

    // hero (home)
    'hero.eyebrow': 'Independent · Tested · Updated 2026',
    'hero.h1': 'Charge your EV at home the smart way.',
    'hero.p':
      'Tested Level 2 charger reviews, the right pick for your exact car model, real installation costs and every rebate you can claim — without the sales pitch.',
    'hero.cta1': 'See the best chargers',
    'hero.cta2': 'Charging cost calculator',
    'hero.trust1': 'chargers tested',
    'hero.trust2': 'car models covered',
    'hero.trust3': 'states of incentive data',
    'hero.trust4': 'Licensed electrician reviewed',

    // home sections
    'home.rankEyebrow': '2026 rankings',
    'home.rankH2': 'Best home EV chargers right now',
    'home.rankP': 'Our current top picks across budget, power and features. Full methodology in each review.',
    'home.browseEyebrow': 'Browse',
    'home.browseH2': 'Everything about charging at home',
    'home.browseP': 'Six hubs, hundreds of guides. Start where you are in your EV journey.',
    'home.toolsEyebrow': 'Free tool',
    'home.toolsH2': 'How much does it cost to charge your EV at home?',
    'home.toolsP':
      'Enter your battery size, local electricity rate and charging habits to see your real monthly cost — and how much you save vs. gas.',
    'home.toolsCta': 'Open the calculator',
    'home.guidesEyebrow': 'Buying guides',
    'home.guidesH2': 'Plan your setup',
    'home.blogEyebrow': 'From the blog',
    'home.blogH2': 'Latest articles',

    // page headers / sections labels
    'label.guide': 'Guide',
    'label.review': 'Review',
    'label.comparison': 'Comparison',
    'label.article': 'Article',
    'label.topicHub': 'Topic hub',

    // content-language notice (when an article is only available in English)
    'notice.enOnly': 'This article is currently available in English.',

    // company + legal labels
    'company.about': 'About',
    'company.contact': 'Contact',
    'company.editorial': 'Editorial Policy',
    'legal.affiliate': 'Affiliate Disclosure',
    'legal.privacy': 'Privacy Policy',
    'legal.cookies': 'Cookie Policy',
    'legal.terms': 'Terms & Conditions',
  },

  es: {
    'lang.en': 'English',
    'lang.es': 'Español',
    'lang.switchTo': 'View in English',

    'nav.reviews': 'Análisis',
    'nav.comparisons': 'Comparativas',
    'nav.guides': 'Guías de compra',
    'nav.byModel': 'Por modelo',
    'nav.incentives': 'Incentivos',
    'nav.blog': 'Blog',

    'common.skip': 'Saltar al contenido',
    'common.home': 'Inicio',
    'common.explore': 'Explorar',
    'common.viewAll': 'Ver todos los artículos',
    'common.readGuide': 'Leer la guía de compra completa',
    'common.checkPrice': 'Ver precio',
    'common.checkPriceAmazon': 'Ver precio en Amazon',
    'common.topPick': 'Mejor opción',
    'common.outOfStock': 'Agotado',
    'common.ad': 'Publicidad',
    'common.by': 'Por',
    'common.published': 'Publicado',
    'common.updated': 'Actualizado',
    'common.bestFor': 'Ideal para',
    'common.menu': 'Abrir menú',

    'brand.tagline': 'Carga en casa de forma inteligente.',
    'footer.blurb': 'Consejos independientes y probados para cargar tu coche eléctrico en casa.',

    'disclosure.label': 'Aviso de afiliados:',
    'disclosure.text':
      'VoltNest se financia con sus lectores. Si compras a través de los enlaces de nuestro sitio, podemos ganar una comisión sin coste adicional para ti. Solo recomendamos equipos que instalaríamos en nuestro propio garaje.',
    'table.note': 'Los precios son orientativos y se actualizan automáticamente. Podemos ganar una comisión por los enlaces de arriba.',

    'footer.Content': 'Contenido',
    'footer.Tools': 'Herramientas',
    'footer.Company': 'Empresa',
    'footer.Legal': 'Legal',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.amazon': 'Como Afiliado de Amazon, ganamos por las compras que cumplen los requisitos.',

    'optin.title': 'Descarga la Guía Rápida de Carga EV en Casa (gratis)',
    'optin.text':
      'Únete a más de 12.000 propietarios de EV. Un solo correo: cargadores recomendados por modelo, rangos de coste de instalación e incentivos vigentes. Sin spam.',
    'optin.placeholder': 'tu@ejemplo.com',
    'optin.button': 'Enviarme la guía',
    'optin.sent': '¡Revisa tu bandeja de entrada!',
    'optin.privacy': 'Respetamos tu privacidad. Cancela cuando quieras.',

    'faq.title': 'Preguntas frecuentes',

    'hero.eyebrow': 'Independiente · Probado · Actualizado 2026',
    'hero.h1': 'Carga tu coche eléctrico en casa de forma inteligente.',
    'hero.p':
      'Análisis de cargadores de Nivel 2 probados, la mejor opción para tu modelo concreto, costes reales de instalación y todos los incentivos que puedes reclamar, sin discursos de venta.',
    'hero.cta1': 'Ver los mejores cargadores',
    'hero.cta2': 'Calculadora de coste de carga',
    'hero.trust1': 'cargadores probados',
    'hero.trust2': 'modelos cubiertos',
    'hero.trust3': 'estados con datos de incentivos',
    'hero.trust4': 'Revisado por un electricista colegiado',

    'home.rankEyebrow': 'Rankings 2026',
    'home.rankH2': 'Los mejores cargadores EV para casa ahora mismo',
    'home.rankP': 'Nuestras mejores opciones por precio, potencia y prestaciones. Metodología completa en cada análisis.',
    'home.browseEyebrow': 'Explora',
    'home.browseH2': 'Todo sobre la carga en casa',
    'home.browseP': 'Seis secciones, cientos de guías. Empieza donde estés en tu camino hacia el coche eléctrico.',
    'home.toolsEyebrow': 'Herramienta gratuita',
    'home.toolsH2': '¿Cuánto cuesta cargar tu coche eléctrico en casa?',
    'home.toolsP':
      'Introduce la capacidad de tu batería, tu tarifa eléctrica y tus hábitos de carga para ver tu coste mensual real y cuánto ahorras frente a la gasolina.',
    'home.toolsCta': 'Abrir la calculadora',
    'home.guidesEyebrow': 'Guías de compra',
    'home.guidesH2': 'Planifica tu instalación',
    'home.blogEyebrow': 'Del blog',
    'home.blogH2': 'Últimos artículos',

    'label.guide': 'Guía',
    'label.review': 'Análisis',
    'label.comparison': 'Comparativa',
    'label.article': 'Artículo',
    'label.topicHub': 'Sección',

    'notice.enOnly': 'Este artículo está disponible actualmente en inglés.',

    'company.about': 'Quiénes somos',
    'company.contact': 'Contacto',
    'company.editorial': 'Política editorial',
    'legal.affiliate': 'Aviso de afiliados',
    'legal.privacy': 'Política de privacidad',
    'legal.cookies': 'Política de cookies',
    'legal.terms': 'Términos y condiciones',
  },
} as const;

// Localized nav (labels resolved via t(); hrefs localized via localizePath at render time)
export const navKeys = [
  { key: 'nav.reviews', href: '/reviews' },
  { key: 'nav.comparisons', href: '/comparisons' },
  { key: 'nav.guides', href: '/guides' },
  { key: 'nav.byModel', href: '/categories/by-car-model' },
  { key: 'nav.incentives', href: '/categories/incentives' },
  { key: 'nav.blog', href: '/blog' },
];

export const footerGroups = [
  {
    headingKey: 'footer.Content',
    links: [
      { key: 'nav.reviews', href: '/reviews' },
      { key: 'nav.comparisons', href: '/comparisons' },
      { key: 'nav.guides', href: '/guides' },
      { key: 'nav.blog', href: '/blog' },
      { key: 'common.explore', href: '/categories' },
    ],
  },
  {
    headingKey: 'footer.Tools',
    links: [
      { key: 'hero.cta2', href: '/tools/charging-cost-calculator' },
      { key: 'nav.byModel', href: '/categories/by-car-model' },
      { key: 'nav.incentives', href: '/categories/incentives' },
    ],
  },
  {
    headingKey: 'footer.Company',
    links: [
      { key: 'company.about', href: '/about' },
      { key: 'company.contact', href: '/contact' },
      { key: 'company.editorial', href: '/editorial-policy' },
    ],
  },
  {
    headingKey: 'footer.Legal',
    links: [
      { key: 'legal.affiliate', href: '/affiliate-disclosure' },
      { key: 'legal.privacy', href: '/privacy-policy' },
      { key: 'legal.cookies', href: '/cookie-policy' },
      { key: 'legal.terms', href: '/terms' },
    ],
  },
];
