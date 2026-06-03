#!/usr/bin/env node
/**
 * VoltNest article scaffolder (Phase 8 automation).
 * Reads data/content-plan.json and creates SEO-ready Markdown stubs in the
 * correct content collection folder, with frontmatter, H2 outline and internal links.
 *
 * Usage:
 *   node scripts/generate-articles.mjs --month=1            # scaffold month 1 (25 posts)
 *   node scripts/generate-articles.mjs --limit=5            # scaffold first 5 pending
 *   node scripts/generate-articles.mjs --id=001             # scaffold a single item
 *   node scripts/generate-articles.mjs --month=1 --force    # overwrite existing
 *
 * It NEVER overwrites unless --force is passed. Stubs are drafts (draft: true)
 * so they don't publish until a human reviews/expands them.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  })
);

const planPath = resolve(root, 'data/content-plan.json');
if (!existsSync(planPath)) {
  console.error('❌ data/content-plan.json not found. Run: npm run gen:calendar');
  process.exit(1);
}
const plan = JSON.parse(readFileSync(planPath, 'utf8'));

let items = plan;
if (args.id) items = plan.filter((i) => i.id === String(args.id).padStart(3, '0'));
if (args.month) items = plan.filter((i) => i.month === Number(args.month));
if (args.limit) items = items.slice(0, Number(args.limit));

// Cluster -> internal links to spread link equity (SILO interlinking)
const clusterLinks = {
  'by-car-model': ['/best-home-ev-charger', '/guides/how-to-choose-a-home-ev-charger', '/guides/ev-charger-installation-cost'],
  'incentives': ['/categories/incentives', '/blog/federal-ev-charger-tax-credit-2026', '/best-home-ev-charger'],
  'best-chargers': ['/best-home-ev-charger', '/reviews/emporia-level-2-ev-charger-review', '/guides/how-to-choose-a-home-ev-charger'],
  'installation': ['/guides/ev-charger-installation-cost', '/categories/installation', '/guides/how-to-choose-a-home-ev-charger'],
  'adapters-connectors': ['/categories/adapters-connectors', '/blog/nacs-vs-j1772-adapters-explained', '/best-home-ev-charger'],
  'accessories': ['/categories/accessories', '/best-home-ev-charger', '/guides/how-to-choose-a-home-ev-charger'],
};

// Outline templates by collection
const outline = (item) => {
  const links = (clusterLinks[item.cluster] || []).map((l) => `- [Related guide](${l})`).join('\n');
  if (item.collection === 'reviews') {
    return `## Quick verdict\n\nWrite a 2-3 sentence verdict for **${item.title}**.\n\n## Charging speed\n\n## App & smart features\n\n## Build quality & install\n\n## Pros and cons\n\n## Who it's for\n\n## Verdict\n\n### Keep exploring\n${links}\n`;
  }
  if (item.collection === 'comparisons') {
    return `## At a glance\n\n| Feature | Option A | Option B |\n|---|---|---|\n| Amperage | | |\n| Connector | | |\n| Price | | |\n\n## Charging speed\n\n## App & features\n\n## Install & design\n\n## Price & value\n\n## Our verdict\n\n### Keep exploring\n${links}\n`;
  }
  // guides + blog
  return `## Short answer\n\nAnswer the query "${item.keyword}" in the first 2-3 sentences (featured-snippet target).\n\n## Key details\n\n## What to consider\n\n## Our recommendation\n\n## Bottom line\n\n### Keep exploring\n${links}\n`;
};

const dirFor = (c) => resolve(root, 'src/content', c);
let created = 0, skipped = 0;

for (const item of items) {
  const dir = dirFor(item.collection);
  mkdirSync(dir, { recursive: true });
  const file = resolve(dir, `${item.slug}.md`);
  if (existsSync(file) && !args.force) { skipped++; continue; }

  const pub = new Date(YearMonthToDate(item.month));
  const fm = [
    '---',
    `title: ${JSON.stringify(item.title)}`,
    `description: ${JSON.stringify(metaDescription(item))}`,
    `pubDate: ${pub.toISOString().slice(0, 10)}`,
    `author: "VoltNest Editorial Team"`,
    `keyword: ${JSON.stringify(item.keyword)}`,
    `intent: "${item.intent}"`,
    `cluster: "${item.cluster}"`,
    'draft: true',
  ];
  if (item.collection === 'reviews') {
    fm.push(`productName: ${JSON.stringify(item.title.replace(/ Review.*/, ''))}`);
    fm.push(`brand: "TODO"`, `rating: 4.5`, `price: 0`,
      `affiliateUrl: "https://www.amazon.com/dp/EXAMPLE?tag=voltnest-20"`,
      `pros: []`, `cons: []`);
  }
  if (item.collection === 'comparisons') fm.push('products: []');
  fm.push('faqs: []', '---', '');

  writeFileSync(file, fm.join('\n') + outline(item));
  created++;
}

function metaDescription(item) {
  const map = {
    'by-car-model': `Find the best home EV charger and charging times for the ${item.title.replace(/.*the /, '').replace(/ \(.*/, '')}. Matched to its onboard charger and connector.`,
    'incentives': `${item.title}: federal tax credit plus state and utility rebates that lower the cost of home EV charging.`,
    'best-chargers': `${item.title} — tested picks, key specs, and who each charger is best for.`,
    'installation': `${item.title}: real costs, requirements and pro tips for a safe, code-compliant install.`,
    'adapters-connectors': `${item.title}. Plain-English help choosing the right connector and adapter in 2026.`,
    'accessories': `${item.title} — our tested picks to complete and protect your home charging setup.`,
  };
  return map[item.cluster] || `${item.title} — a practical VoltNest guide.`;
}
function YearMonthToDate(month) {
  const d = new Date(2026, month - 1, 1 + ((month * 3) % 25));
  return d;
}

console.log(`✅ Scaffolded ${created} article(s) as drafts. Skipped ${skipped} existing.`);
console.log('   Stubs are draft:true — expand & set draft:false to publish.');
