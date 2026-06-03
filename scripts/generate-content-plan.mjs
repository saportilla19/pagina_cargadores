#!/usr/bin/env node
/**
 * VoltNest content-plan generator (Phase 5 + Phase 8).
 * Produces a 300-article SEO editorial calendar spread across 12 months,
 * with keyword, intent, cluster, target collection, title and priority.
 *
 * Output:
 *   - data/content-plan.csv   (importable into Sheets/Notion/Airtable)
 *   - data/content-plan.json  (consumed by generate-articles.mjs)
 *
 * Run: npm run gen:calendar
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const YEAR = 2026;

const models = [
  'Tesla Model Y', 'Tesla Model 3', 'Tesla Model S', 'Tesla Model X', 'Tesla Cybertruck',
  'Ford Mustang Mach-E', 'Ford F-150 Lightning', 'Chevrolet Bolt EV', 'Chevrolet Equinox EV',
  'Chevrolet Blazer EV', 'Chevrolet Silverado EV', 'Hyundai Ioniq 5', 'Hyundai Ioniq 6',
  'Kia EV6', 'Kia EV9', 'Kia Niro EV', 'Rivian R1T', 'Rivian R1S', 'Nissan Ariya', 'Nissan Leaf',
  'Volkswagen ID.4', 'Audi Q4 e-tron', 'Audi e-tron GT', 'BMW i4', 'BMW iX', 'Mercedes EQB',
  'Mercedes EQE', 'Polestar 2', 'Polestar 3', 'Volvo EX30', 'Volvo XC40 Recharge', 'Subaru Solterra',
  'Toyota bZ4X', 'Lucid Air', 'Cadillac Lyriq', 'GMC Hummer EV', 'Honda Prologue', 'Acura ZDX',
  'Genesis GV60', 'Mini Cooper SE',
];

const states = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida',
  'Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine',
  'Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska',
  'Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio',
  'Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas',
  'Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming',
];

const brands = ['Emporia','Wallbox Pulsar Plus','ChargePoint Home Flex','Grizzl-E Classic','Tesla Wall Connector',
  'ShockFlo S1','Autel MaxiCharger','JuiceBox 40','Lectron V-Box','Enel X JuiceBox','Tesla Universal Wall Connector',
  'EvoCharge','Leviton EV Series','Siemens VersiCharge','ChargePoint Home Flex 50A'];

const plan = [];
const push = (o) => plan.push(o);

// --- Cluster: by-car-model (commercial + informational) ---
for (const m of models) {
  push({ cluster: 'by-car-model', collection: 'blog', intent: 'commercial', priority: 1,
    keyword: `best home charger for ${m.toLowerCase()}`,
    title: `Best Home EV Charger for the ${m} (${YEAR})` });
  push({ cluster: 'by-car-model', collection: 'blog', intent: 'informational', priority: 2,
    keyword: `how long to charge ${m.toLowerCase()} at home`,
    title: `How Long Does It Take to Charge a ${m} at Home?` });
  push({ cluster: 'by-car-model', collection: 'blog', intent: 'informational', priority: 3,
    keyword: `${m.toLowerCase()} home charging cost`,
    title: `${m} Home Charging Cost: Monthly & Per-Mile Breakdown` });
}

// --- Cluster: incentives (state rebates) ---
for (const s of states) {
  push({ cluster: 'incentives', collection: 'blog', intent: 'commercial', priority: 1,
    keyword: `ev charger rebate ${s.toLowerCase()}`,
    title: `EV Charger Rebates & Incentives in ${s} (${YEAR})` });
}

// --- Cluster: best-chargers (brand reviews + roundups) ---
for (const b of brands) {
  push({ cluster: 'best-chargers', collection: 'reviews', intent: 'commercial', priority: 1,
    keyword: `${b.toLowerCase()} review`,
    title: `${b} Review (${YEAR}): Tested` });
}
const roundups = [
  'Best Home EV Chargers Overall', 'Best Budget EV Chargers Under $400', 'Best 48A EV Chargers',
  'Best Hardwired EV Chargers', 'Best Smart EV Chargers', 'Best EV Chargers for Cold Weather',
  'Best Outdoor EV Chargers', 'Best EV Chargers for Apartments & Condos', 'Best Dual-EV Home Chargers',
  'Best NACS Home Chargers', 'Best EV Chargers for Solar Homes', 'Best Compact EV Chargers',
  'Best EV Chargers with Energy Monitoring', 'Best Plug-in (NEMA 14-50) EV Chargers',
  'Best EV Chargers for Off-Peak Scheduling',
];
for (const r of roundups) {
  push({ cluster: 'best-chargers', collection: 'guides', intent: 'commercial', priority: 1,
    keyword: r.toLowerCase().replace('best ', 'best '),
    title: `${r} (${YEAR})` });
}
// brand vs brand comparisons
const versus = [
  ['Emporia','ChargePoint Home Flex'], ['Wallbox Pulsar Plus','Tesla Wall Connector'],
  ['Grizzl-E Classic','Emporia'], ['ChargePoint Home Flex','JuiceBox 40'],
  ['Autel MaxiCharger','Wallbox Pulsar Plus'], ['Tesla Wall Connector','ChargePoint Home Flex'],
  ['ShockFlo S1','Grizzl-E Classic'], ['Lectron V-Box','Emporia'],
  ['Siemens VersiCharge','ChargePoint Home Flex'], ['Leviton EV Series','Emporia'],
];
for (const [a, b] of versus) {
  push({ cluster: 'best-chargers', collection: 'comparisons', intent: 'commercial', priority: 2,
    keyword: `${a.toLowerCase()} vs ${b.toLowerCase()}`,
    title: `${a} vs ${b}: Which Should You Buy?` });
}

// --- Cluster: installation ---
const installTopics = [
  'EV Charger Installation Cost', 'How to Install a Level 2 Charger', 'Do You Need a Permit for an EV Charger',
  'NEMA 14-50 Outlet Installation Cost', 'How to Hire an EV Charger Electrician', 'Hardwired vs Plug-in EV Charger',
  '60-Amp vs 50-Amp Circuit for EV Charging', 'Do You Need a Panel Upgrade for an EV Charger',
  'How Far Can an EV Charger Be From the Panel', 'EV Charging in a Detached Garage',
  'Subpanel for EV Charger Explained', 'Load Calculation for a Home EV Charger',
  'Can You Install an EV Charger Yourself', 'EV Charger Conduit & Wire Gauge Guide',
  'GFCI Requirements for EV Chargers', 'Outdoor EV Charger Installation Tips',
  'Renting? How to Charge an EV at Home', 'HOA Rules and Home EV Charging',
  'Two EV Chargers on One Circuit (Load Sharing)', 'EV Charger Weatherproofing Guide',
];
for (const t of installTopics) {
  push({ cluster: 'installation', collection: 'guides', intent: 'commercial', priority: 1,
    keyword: t.toLowerCase(), title: `${t} (${YEAR} Guide)` });
}
// troubleshooting (maps to installation cluster, blog collection)
const troubleBrands = ['Emporia','ChargePoint','Wallbox','Grizzl-E','Tesla Wall Connector','JuiceBox','Autel','ShockFlo','Lectron','Enel X'];
for (const b of troubleBrands) {
  push({ cluster: 'installation', collection: 'blog', intent: 'informational', priority: 2,
    keyword: `${b.toLowerCase()} charger not working`,
    title: `${b} Charger Not Working? Fix the Most Common Issues` });
}

// --- Cluster: adapters-connectors ---
const adapterTopics = [
  'NACS vs J1772 Explained', 'Best J1772 to NACS Adapters', 'Best NACS to J1772 Adapters',
  'Can You Use a Tesla Charger on a Non-Tesla EV', 'CCS vs NACS vs J1772', 'Will My EV Switch to NACS',
  'Tesla Wall Connector with a Non-Tesla EV', 'Are Third-Party NACS Adapters Safe',
  'J1772 Extension Cables: What to Know', 'NACS Adapter Amperage Ratings Explained',
  'How to Charge a Ford EV at a Tesla Wall Connector', 'How to Charge a Hyundai/Kia at NACS',
  'Do You Still Need a J1772 Charger in 2026', 'NACS Home Charger Buying Guide',
  'Best Adapters for Rivian Owners', 'Best Adapters for Ford Mustang Mach-E',
  'Magnetic Holster & Connector Care', 'Why Your Adapter Is Charging Slowly',
  'Mobile Connector vs Wall Connector', 'Travel Adapters for Road Trips',
];
for (const t of adapterTopics) {
  push({ cluster: 'adapters-connectors', collection: 'blog', intent: 'informational', priority: 2,
    keyword: t.toLowerCase(), title: t });
}

// --- Cluster: accessories ---
const accessoryTopics = [
  'Best EV Charger Cable Organizers', 'Best EV Charger Holsters', 'Best EV Charging Cable Extensions',
  'Best Surge Protectors for EV Chargers', 'Best NEMA 14-50 Outlets for EV Charging',
  'Best Weatherproof Covers for EV Chargers', 'Best EV Charger Pedestals & Mounts',
  'Best Cable Management for Garages', 'Best Locking Solutions for EV Chargers',
  'Best Smart Plugs & Energy Monitors for EVs', 'Best Portable Level 2 Chargers',
  'Best Travel Charging Kits', 'Best EV Charger Timers', 'Best Outdoor Outlet Boxes for EV',
  'Best Cold-Weather EV Charging Accessories', 'Best EV Charger Wall Mounts',
  'Best Cable Hooks & Hangers', 'Best Tire & Range Accessories for EV Owners',
  'Best Garage Upgrades for EV Owners', 'Best Gifts for New EV Owners',
];
for (const t of accessoryTopics) {
  push({ cluster: 'accessories', collection: 'guides', intent: 'commercial', priority: 3,
    keyword: t.toLowerCase(), title: `${t} (${YEAR})` });
}

// --- Evergreen pillars / informational top-of-funnel ---
const pillars = [
  'Level 1 vs Level 2 Charging: What You Need to Know', 'How Much Does It Cost to Charge an EV at Home',
  'Is It Cheaper to Charge an EV at Home or in Public', 'How Many Amps Does a Level 2 Charger Need',
  'kW vs kWh: EV Charging Terms Explained', 'How to Read Your EV Charging Speed',
  'Time-of-Use Electricity Rates for EV Owners', 'Solar + EV Charging: A Beginner Guide',
  'EV Charging Etiquette & Best Practices', 'How Cold Weather Affects EV Charging',
  'Battery Health: How to Charge to Protect Your Battery', 'Smart Charging vs Dumb Charging',
  'Home EV Charging Safety Checklist', 'EV Charging Glossary for Beginners',
  'How to Choose Between 32A, 40A and 48A', 'Whole-Home Energy Planning for EV Owners',
  'Do EV Chargers Use a Lot of Electricity', 'How to Future-Proof Your Home Charging Setup',
  'The Complete Home EV Charging Pillar Guide', 'EV Charging Myths Debunked',
];
for (const t of pillars) {
  push({ cluster: 'best-chargers', collection: 'guides', intent: 'informational', priority: 1,
    keyword: t.toLowerCase(), title: t });
}

// Trim/pad to exactly 300
const target = 300;
const finalPlan = plan.slice(0, target);

// Assign 12-month calendar by priority (P1 first, spread evenly)
finalPlan.sort((a, b) => a.priority - b.priority);
const perMonth = Math.ceil(finalPlan.length / 12);
finalPlan.forEach((item, i) => {
  item.month = (Math.floor(i / perMonth) % 12) + 1;
  item.id = String(i + 1).padStart(3, '0');
});

// slug helper
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 70);
finalPlan.forEach((i) => (i.slug = slugify(i.title)));

// Write CSV
const headers = ['id', 'month', 'priority', 'cluster', 'collection', 'intent', 'keyword', 'title', 'slug'];
const csv = [headers.join(',')]
  .concat(finalPlan.map((i) => headers.map((h) => `"${String(i[h]).replace(/"/g, '""')}"`).join(',')))
  .join('\n');

mkdirSync(resolve(root, 'data'), { recursive: true });
writeFileSync(resolve(root, 'data/content-plan.csv'), csv);
writeFileSync(resolve(root, 'data/content-plan.json'), JSON.stringify(finalPlan, null, 2));

// Console summary
const byCluster = {};
const byMonth = {};
for (const i of finalPlan) {
  byCluster[i.cluster] = (byCluster[i.cluster] || 0) + 1;
  byMonth[i.month] = (byMonth[i.month] || 0) + 1;
}
console.log(`✅ Generated ${finalPlan.length} articles → data/content-plan.csv + .json`);
console.log('\nBy cluster:'); console.table(byCluster);
console.log('Per month:'); console.table(byMonth);
