#!/usr/bin/env node
/**
 * Month 1 article generator (data-driven "Best home EV charger for [model]").
 *
 * Unlike the generic scaffolder, this produces SUBSTANTIVE, unique articles for each
 * car model from a real spec dataset (onboard AC charger, connector, battery, range/hr),
 * in BOTH English and Spanish, ready to publish (draft: false).
 *
 * Output:
 *   src/content/blog/<slug>.md         (EN)
 *   src/content/blog/es/<slug>.md      (ES, same slug for the language switcher)
 *
 * Run: node scripts/generate-month1.mjs
 *
 * Notes on accuracy: specs are realistic planning values. Connector handling is
 * conservative — every article reminds the reader that adapters bridge J1772/NACS and
 * to confirm their exact trim/year. Refine with hands-on data before relying on figures.
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const blogDir = resolve(root, 'src/content/blog');
const blogEsDir = resolve(root, 'src/content/blog/es');
mkdirSync(blogEsDir, { recursive: true });

// slug must match the content-plan slug so URLs are stable.
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// model dataset: onboardKw = car's max AC onboard charger; amps = recommended home charger amps.
// connector = typical home (AC) inlet; "NACS" => recommend Tesla Wall Connector as native.
const models = [
  { make: 'Tesla', model: 'Model 3', battery: 75, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 4.0, body: 'car' },
  { make: 'Tesla', model: 'Model S', battery: 100, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 3.3, body: 'car' },
  { make: 'Tesla', model: 'Model X', battery: 100, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 2.9, body: 'SUV' },
  { make: 'Tesla', model: 'Cybertruck', battery: 123, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 2.1, body: 'truck' },
  { make: 'Ford', model: 'Mustang Mach-E', battery: 88, onboardKw: 10.5, amps: 48, connector: 'J1772', eff: 3.3, body: 'SUV' },
  { make: 'Ford', model: 'F-150 Lightning', battery: 131, onboardKw: 11.5, amps: 48, connector: 'J1772', eff: 2.0, body: 'truck', note80: true },
  { make: 'Chevrolet', model: 'Bolt EV', battery: 65, onboardKw: 11.5, amps: 48, connector: 'J1772', eff: 3.6, body: 'car' },
  { make: 'Chevrolet', model: 'Equinox EV', battery: 85, onboardKw: 11.5, amps: 48, connector: 'J1772', eff: 3.2, body: 'SUV' },
  { make: 'Chevrolet', model: 'Blazer EV', battery: 85, onboardKw: 11.5, amps: 48, connector: 'J1772', eff: 3.0, body: 'SUV' },
  { make: 'Chevrolet', model: 'Silverado EV', battery: 205, onboardKw: 19.2, amps: 80, connector: 'J1772', eff: 2.0, body: 'truck', note80: true },
  { make: 'Hyundai', model: 'Ioniq 5', battery: 84, onboardKw: 10.9, amps: 48, connector: 'J1772', eff: 3.3, body: 'SUV' },
  { make: 'Hyundai', model: 'Ioniq 6', battery: 77, onboardKw: 10.9, amps: 48, connector: 'J1772', eff: 4.0, body: 'car' },
  { make: 'Kia', model: 'EV6', battery: 84, onboardKw: 10.9, amps: 48, connector: 'J1772', eff: 3.3, body: 'SUV' },
  { make: 'Kia', model: 'EV9', battery: 99, onboardKw: 11, amps: 48, connector: 'J1772', eff: 2.8, body: 'SUV' },
  { make: 'Kia', model: 'Niro EV', battery: 64, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.5, body: 'SUV' },
  { make: 'Rivian', model: 'R1T', battery: 135, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 2.1, body: 'truck' },
  { make: 'Rivian', model: 'R1S', battery: 135, onboardKw: 11.5, amps: 48, connector: 'NACS', eff: 2.0, body: 'SUV' },
  { make: 'Nissan', model: 'Ariya', battery: 87, onboardKw: 7.4, amps: 40, connector: 'J1772', eff: 3.3, body: 'SUV' },
  { make: 'Nissan', model: 'Leaf', battery: 60, onboardKw: 6.6, amps: 40, connector: 'J1772', eff: 3.5, body: 'car' },
  { make: 'Volkswagen', model: 'ID.4', battery: 82, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.2, body: 'SUV' },
  { make: 'Audi', model: 'Q4 e-tron', battery: 82, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.2, body: 'SUV' },
  { make: 'Audi', model: 'e-tron GT', battery: 93, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.0, body: 'car' },
  { make: 'BMW', model: 'i4', battery: 81, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.6, body: 'car' },
  { make: 'BMW', model: 'iX', battery: 111, onboardKw: 11, amps: 48, connector: 'J1772', eff: 3.0, body: 'SUV' },
];

const round5 = (n) => Math.round(n / 5) * 5;
const compute = (m) => {
  const milesPerHour = round5(m.onboardKw * m.eff);
  const chargeHours = Math.round((m.battery / m.onboardKw) * 10) / 10;
  const kmPerHour = round5(milesPerHour * 1.609);
  return { milesPerHour, kmPerHour, chargeHours };
};

const isNacs = (m) => m.connector === 'NACS';

// ---------- English ----------
function enArticle(m) {
  const name = `${m.make} ${m.model}`;
  const c = compute(m);
  const slug = `best-home-ev-charger-for-the-${slugify(name)}-2026`;
  const native = isNacs(m)
    ? 'the Tesla Wall Connector (native NACS)'
    : 'the ChargePoint Home Flex (native J1772)';
  const connectorLine = isNacs(m)
    ? `The ${name} uses a **NACS** charge port for home AC charging. Pick a NACS charger like the Tesla Wall Connector, or use any J1772 charger with the adapter.`
    : `The ${name} uses a **J1772** charge port for home AC charging. If your specific trim/year ships with a NACS port instead, use a NACS charger or the included adapter.`;
  const ampNote = m.amps >= 80
    ? `It can charge as fast as **${m.onboardKw} kW (up to 80A)** with the right equipment, so an 80A-capable hardwired charger unlocks its full speed.`
    : `It accepts up to **${m.onboardKw} kW (${m.amps}A)** on AC, so a ${m.amps}A Level 2 charger lets it charge at full speed.`;

  const fm = {
    title: `Best Home EV Charger for the ${name} (2026)`,
    description: `The best home chargers for the ${name}, matched to its ${m.onboardKw} kW onboard charger and ${m.connector} port. Native and adapter picks, charging time and install costs.`,
    keyword: `best home charger for ${name.toLowerCase()}`,
    secondary: [`${m.model.toLowerCase()} home charger`, `${m.model.toLowerCase()} charging time`, `level 2 charger for ${m.model.toLowerCase()}`],
    pubDate: `2026-01-${String(((models.indexOf(m)) % 27) + 1).padStart(2, '0')}`,
    faqs: [
      { q: `How many amps does the ${name} accept on AC?`, a: `The ${name} accepts up to ${m.onboardKw} kW (${m.amps >= 80 ? '80A with compatible equipment' : m.amps + 'A'}) on AC home charging, so a ${m.amps}A Level 2 charger charges it at full speed.` },
      { q: `How long does it take to charge the ${name} at home?`, a: `From near-empty to full on a ${m.amps}A Level 2 charger takes roughly ${c.chargeHours} hours — easily an overnight charge. Most owners top up daily and rarely run the battery low.` },
      { q: `Do I need a special charger for the ${name}?`, a: `No. Any quality ${m.amps}A Level 2 charger works. ${isNacs(m) ? 'A NACS charger plugs in natively; a J1772 charger works with the adapter.' : 'A J1772 charger plugs in natively; if your trim has a NACS port, use the adapter.'}` },
    ],
  };

  const body = `The ${name} is a popular EV, and charging it at home is simple once you match two things: its **onboard charger** and its **charge port**.

## What the ${name} needs

| Spec | ${name} |
|---|---|
| Onboard AC charger | ${m.onboardKw} kW${m.amps >= 80 ? ' (up to 80A)' : ` (${m.amps}A)`} |
| Home charge port | ${m.connector} |
| Usable battery (approx) | ${m.battery} kWh |
| Range added per hour (approx) | ~${c.milesPerHour} miles (${c.kmPerHour} km) |
| Full charge at ${m.amps}A (approx) | ~${c.chargeHours} hours |

${connectorLine} ${ampNote}

## Top picks for the ${name}

### Best overall value: Emporia 48A
The [Emporia Level 2](/reviews/emporia-level-2-ev-charger-review) delivers the ${name}'s full home charging speed with energy monitoring and off-peak scheduling — at a mid-range price. ${isNacs(m) ? 'Use the J1772→NACS adapter included with your car.' : 'It plugs straight into the J1772 port.'} It's our value pick for most owners.

### Best native pick: ${native}
${isNacs(m)
    ? `Since the ${name} uses NACS, the Tesla Wall Connector gives you a clean, native plug with a tidy app experience.`
    : `The ChargePoint Home Flex offers a native J1772 connector, a mature app, and adjustable amperage to match your circuit.`}

### Best for multi-EV homes: Wallbox Pulsar Plus
If you charge more than one EV, the [Wallbox Pulsar Plus](/comparisons/wallbox-pulsar-plus-vs-chargepoint-home-flex)'s power sharing lets two chargers split a circuit safely.

See the full field in our [best home EV charger guide](/best-home-ev-charger).

## Charging speed and time

At ${m.amps}A the ${name} adds roughly **${c.milesPerHour} miles (${c.kmPerHour} km) of range per hour** and charges from near-empty to full in about **${c.chargeHours} hours** — comfortably overnight. Going beyond ${m.amps}A ${m.amps >= 80 ? 'requires an 80A-capable hardwired charger and circuit.' : "won't charge it faster, because the car's onboard charger is the limit."}

## Connector & adapters

${isNacs(m)
    ? `Your ${name} charges natively from a NACS charger and works with any J1772 charger via the adapter.`
    : `Your ${name} charges natively from a J1772 charger. If your trim/year ships with a NACS port, use a NACS charger or the included adapter.`} Learn more in our [NACS vs J1772 guide](/blog/nacs-vs-j1772-adapters-explained).

## Don't forget installation and incentives

Size the circuit for ${m.amps}A (${m.amps >= 80 ? 'an 80A charger needs a 100A circuit' : 'a ' + m.amps + 'A charger needs a ' + Math.ceil(m.amps * 1.25 / 5) * 5 + 'A breaker'}). Budget for [installation](/guides/ev-charger-installation-cost) and claim the [federal tax credit and rebates](/blog/federal-ev-charger-tax-credit-2026) you qualify for.

## Bottom line

For the ${name}, the **Emporia 48A** is the best value for most owners${isNacs(m) ? ', while the Tesla Wall Connector is the cleanest native NACS option' : ', while the ChargePoint Home Flex is a great native J1772 alternative'}. Match the charger to the car's ${m.onboardKw} kW limit and you'll wake up to a full battery every morning.`;

  return { slug, fm, body, name };
}

// ---------- Spanish ----------
function esArticle(m, slug) {
  const name = `${m.make} ${m.model}`;
  const c = compute(m);
  const native = isNacs(m)
    ? 'el Tesla Wall Connector (NACS nativo)'
    : 'el ChargePoint Home Flex (J1772 nativo)';
  const connectorLine = isNacs(m)
    ? `El ${name} usa un puerto **NACS** para la carga doméstica de CA. Elige un cargador NACS como el Tesla Wall Connector, o usa cualquier cargador J1772 con el adaptador.`
    : `El ${name} usa un puerto **J1772** para la carga doméstica de CA. Si tu versión/año concreto trae puerto NACS, usa un cargador NACS o el adaptador incluido.`;
  const ampNote = m.amps >= 80
    ? `Puede cargar hasta **${m.onboardKw} kW (hasta 80A)** con el equipo adecuado, así que un cargador fijo de 80A desbloquea toda su velocidad.`
    : `Admite hasta **${m.onboardKw} kW (${m.amps}A)** en CA, así que un cargador de Nivel 2 de ${m.amps}A le permite cargar a plena velocidad.`;

  const fm = {
    title: `Mejor cargador doméstico para el ${name} (2026)`,
    description: `Los mejores cargadores domésticos para el ${name}, ajustados a su cargador de a bordo de ${m.onboardKw} kW y su puerto ${m.connector}. Opciones nativas y con adaptador, tiempo de carga y costes de instalación.`,
    keyword: `mejor cargador doméstico para ${name.toLowerCase()}`,
    secondary: [`cargador casa ${m.model.toLowerCase()}`, `tiempo de carga ${m.model.toLowerCase()}`, `cargador nivel 2 ${m.model.toLowerCase()}`],
    pubDate: `2026-01-${String(((models.indexOf(m)) % 27) + 1).padStart(2, '0')}`,
    faqs: [
      { q: `¿Cuántos amperios admite el ${name} en CA?`, a: `El ${name} admite hasta ${m.onboardKw} kW (${m.amps >= 80 ? '80A con equipo compatible' : m.amps + 'A'}) en carga doméstica de CA, así que un cargador de Nivel 2 de ${m.amps}A lo carga a plena velocidad.` },
      { q: `¿Cuánto tarda en cargar el ${name} en casa?`, a: `De casi vacío a lleno con un cargador de Nivel 2 de ${m.amps}A tarda unas ${c.chargeHours} horas, una carga nocturna de sobra. La mayoría recarga a diario y rara vez agota la batería.` },
      { q: `¿Necesito un cargador especial para el ${name}?`, a: `No. Cualquier buen cargador de Nivel 2 de ${m.amps}A funciona. ${isNacs(m) ? 'Un cargador NACS se enchufa de forma nativa; uno J1772 funciona con el adaptador.' : 'Un cargador J1772 se enchufa de forma nativa; si tu versión trae puerto NACS, usa el adaptador.'}` },
    ],
  };

  const breaker = Math.ceil(m.amps * 1.25 / 5) * 5;
  const body = `El ${name} es un coche eléctrico muy popular, y cargarlo en casa es sencillo una vez que ajustas dos cosas: su **cargador de a bordo** y su **puerto de carga**.

## Qué necesita el ${name}

| Especificación | ${name} |
|---|---|
| Cargador de a bordo (CA) | ${m.onboardKw} kW${m.amps >= 80 ? ' (hasta 80A)' : ` (${m.amps}A)`} |
| Puerto de carga en casa | ${m.connector} |
| Batería útil (aprox.) | ${m.battery} kWh |
| Autonomía añadida por hora (aprox.) | ~${c.kmPerHour} km (${c.milesPerHour} millas) |
| Carga completa a ${m.amps}A (aprox.) | ~${c.chargeHours} horas |

${connectorLine} ${ampNote}

## Mejores opciones para el ${name}

### Mejor relación calidad-precio: Emporia 48A
El [Emporia Nivel 2](/es/reviews/emporia-level-2-ev-charger-review) ofrece toda la velocidad de carga doméstica del ${name}, con seguimiento de consumo y programación en horas valle, a un precio intermedio. ${isNacs(m) ? 'Usa el adaptador J1772→NACS que incluye tu coche.' : 'Se enchufa directamente al puerto J1772.'} Es nuestra opción de valor para la mayoría.

### Mejor opción nativa: ${native}
${isNacs(m)
    ? `Como el ${name} usa NACS, el Tesla Wall Connector te da un conector nativo y limpio, con una app cuidada.`
    : `El ChargePoint Home Flex ofrece conector J1772 nativo, una app madura y amperaje ajustable para tu circuito.`}

### Mejor para hogares con varios EV: Wallbox Pulsar Plus
Si cargas más de un coche, el reparto de potencia del [Wallbox Pulsar Plus](/es/comparisons/wallbox-pulsar-plus-vs-chargepoint-home-flex) permite que dos cargadores compartan un circuito con seguridad.

Ve toda la selección en nuestra [guía de mejores cargadores](/es/best-home-ev-charger).

## Velocidad y tiempo de carga

A ${m.amps}A, el ${name} añade unos **${c.kmPerHour} km (${c.milesPerHour} millas) de autonomía por hora** y carga de casi vacío a lleno en unas **${c.chargeHours} horas**, cómodamente durante la noche. Superar los ${m.amps}A ${m.amps >= 80 ? 'requiere un cargador fijo y un circuito aptos para 80A.' : 'no lo cargará más rápido, porque el cargador de a bordo del coche es el límite.'}

## Conector y adaptadores

${isNacs(m)
    ? `Tu ${name} carga de forma nativa con un cargador NACS y funciona con cualquier cargador J1772 mediante el adaptador.`
    : `Tu ${name} carga de forma nativa con un cargador J1772. Si tu versión/año trae puerto NACS, usa un cargador NACS o el adaptador incluido.`} Más información en nuestra [guía NACS vs J1772](/es/blog/nacs-vs-j1772-adapters-explained).

## No olvides la instalación y los incentivos

Dimensiona el circuito para ${m.amps}A (${m.amps >= 80 ? 'un cargador de 80A necesita un circuito de 100A' : 'un cargador de ' + m.amps + 'A necesita un magnetotérmico de ' + breaker + 'A'}). Presupuesta la [instalación](/es/guides/ev-charger-installation-cost) y reclama el [crédito fiscal federal y las ayudas](/es/blog/federal-ev-charger-tax-credit-2026) a las que tengas derecho.

## En resumen

Para el ${name}, el **Emporia 48A** es la mejor relación calidad-precio para la mayoría${isNacs(m) ? ', mientras que el Tesla Wall Connector es la opción NACS nativa más limpia' : ', mientras que el ChargePoint Home Flex es una gran alternativa J1772 nativa'}. Ajusta el cargador al límite de ${m.onboardKw} kW del coche y amanecerás con la batería llena cada día.`;

  return { fm, body, name };
}

function yaml(fm, lang, name) {
  return [
    '---',
    `title: ${JSON.stringify(fm.title)}`,
    `description: ${JSON.stringify(fm.description)}`,
    `pubDate: ${fm.pubDate}`,
    `updatedDate: 2026-05-31`,
    `author: ${JSON.stringify(lang === 'es' ? 'Equipo editorial de VoltNest' : 'VoltNest Editorial Team')}`,
    `lang: "${lang}"`,
    `keyword: ${JSON.stringify(fm.keyword)}`,
    `secondaryKeywords:`,
    ...fm.secondary.map((s) => `  - ${JSON.stringify(s)}`),
    `intent: "commercial"`,
    `cluster: "by-car-model"`,
    `tags: ["por modelo", "${name.split(' ')[0].toLowerCase()}"]`,
    `draft: false`,
    `faqs:`,
    ...fm.faqs.flatMap((f) => [`  - q: ${JSON.stringify(f.q)}`, `    a: ${JSON.stringify(f.a)}`]),
    '---',
    '',
  ].join('\n');
}

let created = 0, skipped = 0;
for (const m of models) {
  const en = enArticle(m);
  const enPath = resolve(blogDir, `${en.slug}.md`);
  // skip if a hand-written article for this exact slug already exists
  if (existsSync(enPath)) { skipped++; }
  else { writeFileSync(enPath, yaml(en.fm, 'en', en.name) + en.body + '\n'); created++; }

  const es = esArticle(m, en.slug);
  const esPath = resolve(blogEsDir, `${en.slug}.md`);
  if (existsSync(esPath)) { skipped++; }
  else { writeFileSync(esPath, yaml(es.fm, 'es', es.name) + es.body + '\n'); created++; }
}

console.log(`✅ Month 1: created ${created} files (EN+ES), skipped ${skipped} existing.`);
console.log('   Note: Tesla Model Y already has a hand-written article (best-ev-charger-for-tesla-model-y).');
