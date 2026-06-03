# ⚡ VoltNest — Home EV Charging Affiliate Site

> **Charge smarter at home.** An SEO-first, monetization-ready content site for the **home EV charging** micro-niche, built with [Astro](https://astro.build). Includes the full strategy (market research → 24-month growth plan) and a content-automation toolkit that scales to 300+ articles.

This repository contains **two things**:

1. **A production-ready website** (`/src`, `/public`) — fast, static, SEO-optimized.
2. **A complete business playbook** (`/docs`) — niche selection, competition, SEO, content plan, monetization, affiliates, automation and financial projections (written in Spanish).

---

## 📊 The niche (data-backed)

The home EV charger market is growing at **~26% CAGR** (USD 9.68B in 2025 → 39.4B by 2031), with high buyer intent, high CPC ($2–6), high ticket ($300–800) and a huge evergreen long-tail (per car model, per state incentive, installation, NACS adapters). Full analysis and the 20-niche evaluation are in [`docs/01-investigacion-de-mercado.md`](docs/01-investigacion-de-mercado.md).

## 🧱 Tech stack

- **Astro 5** (static output, near-perfect Core Web Vitals)
- **Content Collections** (Markdown) for blog / reviews / comparisons / guides
- **No CSS framework** — a lightweight custom design system (`src/styles/global.css`)
- **@astrojs/sitemap** + RSS + full **JSON-LD** structured data (Article, Review, Product, FAQ, HowTo, BreadcrumbList, Organization, ItemList)

## 🚀 Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in /dist
npm run preview    # preview the production build
```

> Requires Node.js 18+ (built and tested on Node 22).

## 🗂️ Project structure

```
.
├── docs/                      # Business strategy (10 phases, Spanish)
├── data/                      # content-plan.csv + .json (300-article calendar)
├── scripts/                   # Automation (see below)
├── public/                    # Logo, favicon, OG image, robots.txt
└── src/
    ├── components/            # Seo, Header, Footer, AdSlot, ChargerTable, ...
    ├── content/               # Markdown articles (blog, reviews, comparisons, guides)
    ├── data/                  # site.ts, products.ts, categories.ts
    ├── layouts/               # BaseLayout, ArticleLayout
    ├── pages/                 # All routes (home, silos, legal, tools, RSS)
    └── styles/global.css      # Design system
```

## 🤖 Automation toolkit

| Command | What it does |
|---|---|
| `npm run gen:calendar` | Generates the **300-article** editorial calendar (`data/content-plan.csv` + `.json`), 25/month for 12 months |
| `node scripts/generate-articles.mjs --month=1` | Scaffolds SEO-ready Markdown stubs (frontmatter, FAQ schema, H2 outline, internal links) as `draft: true` |
| `npm run links:internal` | Suggests contextual internal links within each SILO |
| `node scripts/update-prices.mjs --write` | Updates affiliate prices/stock in `products.ts` (wire in Amazon PA-API via env vars) |

## 💰 Monetization (wired in the code)

Google AdSense (`AdSlot`), Amazon Associates + brand affiliates (`ChargerTable`, with `rel="sponsored nofollow noopener"`), FTC disclosure (`Disclosure`), email capture (`EmailOptin`) and an installation lead-gen angle. Revenue model and the 4 traffic scenarios (10k → 500k) are in [`docs/08-proyeccion-financiera.md`](docs/08-proyeccion-financiera.md).

## ⚙️ Configure before deploying

Edit `src/data/site.ts`:
- `adsenseClientId` — your `ca-pub-...` id
- `amazonTag` — your Amazon Associates tag
- social handles / brand details

Edit `astro.config.mjs`:
- `site` — your production domain

Then connect your email ESP (form `action` in `EmailOptin.astro` / `contact.astro`), add GA4 + Search Console, and a cookie-consent CMP for the EU. Full launch checklist in [`docs/09-entrega-final.md`](docs/09-entrega-final.md).

## 🌐 Deploy

This is a static site — host it anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages). A `netlify.toml` is included. CI builds on every push via GitHub Actions (`.github/workflows/ci.yml`).

## 📚 Documentation index (`/docs`)

| File | Phase |
|---|---|
| `01-investigacion-de-mercado.md` | Market research & niche selection |
| `02-analisis-de-competencia.md` | Competition analysis |
| `03-estrategia-seo.md` | SEO strategy (keywords, SILO, EEAT, technical, semantic) |
| `04-plan-de-contenidos.md` | 300-article content plan + 12-month calendar |
| `05-monetizacion.md` | Monetization (AdSense, Amazon, brands, digital, email) |
| `06-programas-afiliados.md` | Affiliate programs (commissions, cookies, EPC) |
| `07-automatizacion.md` | Automation system |
| `08-proyeccion-financiera.md` | Financial projections & ROI |
| `09-entrega-final.md` | Brand, domain, logo, sitemap, wireframes, 24-month growth |

## 📄 License

MIT — see [`LICENSE`](LICENSE). The legal pages (privacy, cookies, terms, affiliate disclosure) are templates and **not legal advice**; have them reviewed by an attorney before launch.

---

*Built with Kiro. Strategy figures are estimates for planning, not guarantees.*
