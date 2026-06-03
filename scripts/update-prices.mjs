#!/usr/bin/env node
/**
 * VoltNest price & stock updater (Phase 8 automation).
 *
 * In production this pulls live prices/availability from the Amazon Product
 * Advertising API (PA-API 5.0) and/or brand affiliate feeds, then rewrites
 * src/data/products.ts so prices and "in stock" badges stay accurate and the
 * build can be re-triggered (e.g., nightly via GitHub Actions / cron).
 *
 * This reference implementation runs in DRY-RUN mode (no external calls) and
 * shows the exact integration points. Wire in your PA-API keys to go live.
 *
 * Usage: node scripts/update-prices.mjs            (dry run, prints plan)
 *        node scripts/update-prices.mjs --write     (rewrite products.ts)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const productsPath = resolve(__dirname, '../src/data/products.ts');
const write = process.argv.includes('--write');

/**
 * STEP 1 — fetch live data.
 * Replace this stub with a real PA-API 5.0 GetItems call:
 *
 *   import aws4 from 'aws4';   // or @aws-sdk signature
 *   const res = await fetch('https://webservices.amazon.com/paapi5/getitems', {...});
 *
 * Required env: AMAZON_ACCESS_KEY, AMAZON_SECRET_KEY, AMAZON_PARTNER_TAG, AMAZON_HOST, AMAZON_REGION
 * Map ASIN -> product.id. Brands without Amazon listings can use their affiliate feed/CSV.
 */
async function fetchLivePrices() {
  if (!process.env.AMAZON_ACCESS_KEY) {
    console.log('ℹ️  No AMAZON_ACCESS_KEY set — running DRY RUN with simulated data.\n');
    // Simulated payload keyed by product id
    return {
      'emporia-level2': { price: 389, inStock: true },
      'wallbox-pulsar-plus': { price: 619, inStock: true },
      'chargepoint-home-flex': { price: 549, inStock: true },
      'grizzl-e-classic': { price: 425, inStock: true },
      'tesla-wall-connector': { price: 420, inStock: true },
      'shockflo-s1': { price: 0, inStock: false }, // example: went out of stock
    };
  }
  // TODO: real PA-API request here.
  throw new Error('PA-API integration not implemented in this reference stub.');
}

const live = await fetchLivePrices();

// STEP 2 — read current products.ts and report/apply changes.
const src = readFileSync(productsPath, 'utf8');
let updated = src;
const changes = [];

for (const [id, data] of Object.entries(live)) {
  // naive but safe block-scoped replace within each product object
  const block = new RegExp(`(id: '${id}'[\\s\\S]*?)(price: )(\\d+)([\\s\\S]*?)(inStock: )(true|false)`, 'm');
  const m = updated.match(block);
  if (!m) { console.warn(`⚠️  Product ${id} not found in products.ts`); continue; }
  const oldPrice = Number(m[3]);
  const oldStock = m[6] === 'true';
  if (oldPrice !== data.price || oldStock !== data.inStock) {
    changes.push({ id, oldPrice, newPrice: data.price, oldStock, newStock: data.inStock });
    updated = updated.replace(block, `$1$2${data.price}$4$5${data.inStock}`);
  }
}

if (changes.length === 0) {
  console.log('✅ No price/stock changes detected.');
} else {
  console.log('Detected changes:');
  for (const c of changes) {
    console.log(`  • ${c.id}: $${c.oldPrice}→$${c.newPrice}  stock ${c.oldStock}→${c.newStock}`);
  }
  if (write) {
    writeFileSync(productsPath, updated);
    console.log('\n💾 products.ts updated. Re-run `npm run build` (or let CI deploy).');
  } else {
    console.log('\n(dry run) Re-run with --write to apply, then rebuild.');
  }
}

// STEP 3 — out-of-stock handling: in CI, fail soft and notify (Slack/email) so
// an editor can swap the recommendation. Out-of-stock items render as
// "Out of stock" in ChargerTable.astro automatically.
const oos = Object.entries(live).filter(([, d]) => !d.inStock).map(([id]) => id);
if (oos.length) console.log(`\n🚨 Out of stock: ${oos.join(', ')} — consider swapping the pick.`);
