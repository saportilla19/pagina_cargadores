# ⚡ VoltNest — Web de afiliados sobre carga de coches eléctricos en casa

> **Carga en casa de forma inteligente.** Un sitio de contenidos orientado a SEO y listo para monetizar en el micronicho de la **carga de coches eléctricos (EV) en casa**, construido con [Astro](https://astro.build). Incluye toda la estrategia (investigación de mercado → plan de crecimiento a 24 meses) y un kit de automatización de contenidos que escala a más de 300 artículos.

> 🌐 **Bilingüe (Español / Inglés).** Inglés en `/` (mercado de mayor CPC) y español en `/es/`, con selector de idioma y etiquetas `hreflang` para SEO. · 🇬🇧 [Read this in English](./README.en.md)

Este repositorio contiene **dos cosas**:

1. **Una web lista para producción** (`/src`, `/public`): rápida, estática y optimizada para SEO.
2. **Un manual de negocio completo** (`/docs`): selección de nicho, competencia, SEO, plan de contenidos, monetización, afiliados, automatización y proyecciones financieras (en español).

---

## 📊 El nicho (basado en datos)

El mercado de cargadores residenciales crece a un **~26% anual (CAGR)** (de 9,68B USD en 2025 a 39,4B en 2031), con alta intención de compra, CPC alto (2–6 $), ticket alto (300–800 $) y una enorme cola larga perenne (por modelo de coche, por incentivo estatal, instalación, adaptadores NACS). El análisis completo y la evaluación de 20 nichos están en [`docs/01-investigacion-de-mercado.md`](docs/01-investigacion-de-mercado.md).

## 🧱 Tecnología

- **Astro 5** (salida estática, Core Web Vitals casi perfectos)
- **Colecciones de contenido** (Markdown) para blog / análisis / comparativas / guías
- **i18n nativo** (EN/ES) con diccionario de traducciones, selector de idioma y `hreflang`
- **Sin framework de CSS**: un sistema de diseño propio y ligero (`src/styles/global.css`)
- **@astrojs/sitemap** + RSS + **datos estructurados JSON-LD** completos (Article, Review, Product, FAQ, HowTo, BreadcrumbList, Organization, ItemList)

## 🚀 Inicio rápido

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # salida estática en /dist
npm run preview    # previsualizar la build de producción
```

> Requiere Node.js 18+ (probado en Node 22).

## 🌐 Idiomas (i18n)

- **Inglés:** en la raíz `/` (es el idioma por defecto, mercado de mayor CPC).
- **Español:** bajo `/es/`.
- **Selector de idioma** en la cabecera (componente `LanguageSwitcher`).
- **SEO multilingüe:** etiquetas `hreflang` en cada página y alternancias `xhtml:link` en el sitemap.

Cómo funciona:
- Las cadenas de interfaz viven en `src/i18n/ui.ts` (añade una clave y queda disponible con `useTranslations(lang)('clave')`).
- Helpers en `src/i18n/utils.ts`: `getLangFromUrl`, `useTranslations`, `localizePath`, `alternatePath`.
- Los artículos llevan un campo `lang` (`en` por defecto). Las versiones en español viven en la subcarpeta `es/` de cada colección (p. ej. `src/content/blog/es/...`). **Importante:** el slug en español debe coincidir con el inglés para que el selector de idioma enlace correctamente.

## 🗂️ Estructura del proyecto

```
.
├── docs/                      # Estrategia de negocio (10 fases, en español)
├── data/                      # content-plan.csv + .json (calendario de 300 artículos)
├── scripts/                   # Automatización (ver abajo)
├── public/                    # Logo, favicon, imagen OG, robots.txt
└── src/
    ├── i18n/                  # ui.ts (diccionario) + utils.ts (helpers)
    ├── components/            # Seo, Header, Footer, LanguageSwitcher, ChargerTable, ...
    ├── content/               # Artículos Markdown (blog, reviews, comparisons, guides) + carpetas es/
    ├── data/                  # site.ts, products.ts, categories.ts
    ├── layouts/               # BaseLayout, ArticleLayout
    ├── pages/                 # Rutas EN (raíz) + rutas ES bajo /es/
    └── styles/global.css      # Sistema de diseño
```

## 🤖 Kit de automatización

| Comando | Qué hace |
|---|---|
| `npm run gen:calendar` | Genera el calendario editorial de **300 artículos** (`data/content-plan.csv` + `.json`), 25/mes durante 12 meses |
| `node scripts/generate-articles.mjs --month=1` | Crea borradores Markdown listos para SEO (frontmatter, FAQ schema, esquema de H2, enlaces internos) como `draft: true` |
| `npm run links:internal` | Sugiere enlaces internos contextuales dentro de cada SILO |
| `node scripts/update-prices.mjs --write` | Actualiza precios/stock de afiliados en `products.ts` (conecta la API de Amazon PA-API con variables de entorno) |

## 💰 Monetización (ya integrada en el código)

Google AdSense (`AdSlot`), Amazon Afiliados + afiliados de marca (`ChargerTable`, con `rel="sponsored nofollow noopener"`), aviso FTC (`Disclosure`), captación de email (`EmailOptin`) y un ángulo de lead-gen de instalación. El modelo de ingresos y los 4 escenarios de tráfico (10k → 500k) están en [`docs/08-proyeccion-financiera.md`](docs/08-proyeccion-financiera.md).

## ⚙️ Configura antes de desplegar

Edita `src/data/site.ts`:
- `adsenseClientId` — tu id `ca-pub-...`
- `amazonTag` — tu etiqueta de Amazon Afiliados
- redes sociales / datos de marca

Edita `astro.config.mjs`:
- `site` — tu dominio de producción

Después conecta tu proveedor de email (atributo `action` del formulario en `EmailOptin.astro` / `contact.astro`), añade GA4 + Search Console y una plataforma de consentimiento de cookies para la UE. Checklist de lanzamiento completo en [`docs/09-entrega-final.md`](docs/09-entrega-final.md).

## 🌐 Despliegue (publicación online)

El sitio es estático, así que puedes publicarlo en minutos. Hay **dos rutas ya configuradas**:

### Opción A — GitHub Pages (automática, sin cuentas externas) ✅
Ya incluido en `.github/workflows/deploy.yml`. Cada push a `main` construye y publica el sitio.

- **URL en vivo:** `https://saportilla19.github.io/pagina_cargadores/`
- **Activación (una sola vez):** en GitHub → *Settings → Pages → Build and deployment → Source: «GitHub Actions»*. El workflow también intenta activarlo solo.
- La build de Pages usa la variable `DEPLOY_TARGET=gh-pages`, que ajusta automáticamente el dominio y la **subruta** `/pagina_cargadores/` (los enlaces internos, `hreflang` y el sitemap se prefijan solos; en local y en dominio raíz no se prefija nada).

### Opción B — Netlify / Cloudflare Pages / Vercel (dominio raíz)
Sirve en la raíz (`*.netlify.app`, `*.pages.dev`, etc.), ideal para tu dominio propio.

- **Netlify:** «Add new site → Import from Git», elige el repo. Build `npm run build`, publish `dist` (ya en `netlify.toml`). No pongas `DEPLOY_TARGET`.
- **Cloudflare Pages:** «Create application → Pages → Connect to Git». Framework preset: *Astro*. Build `npm run build`, salida `dist`.
- Cuando uses tu dominio, edita `astro.config.mjs` (rama no-Pages) y `src/data/site.ts` con tu dominio real.

> Resumen: para tener YA una URL pública sin configurar cuentas, usa la **Opción A**. Para tu marca/dominio propio, la **Opción B**.

## 📚 Índice de documentación (`/docs`)

| Archivo | Fase |
|---|---|
| `01-investigacion-de-mercado.md` | Investigación de mercado y selección de nicho |
| `02-analisis-de-competencia.md` | Análisis de competencia |
| `03-estrategia-seo.md` | Estrategia SEO (keywords, SILO, EEAT, técnico, semántico) |
| `04-plan-de-contenidos.md` | Plan de 300 artículos + calendario de 12 meses |
| `05-monetizacion.md` | Monetización (AdSense, Amazon, marcas, digital, email) |
| `06-programas-afiliados.md` | Programas de afiliados (comisiones, cookies, EPC) |
| `07-automatizacion.md` | Sistema de automatización |
| `08-proyeccion-financiera.md` | Proyecciones financieras y ROI |
| `09-entrega-final.md` | Marca, dominio, logo, mapa del sitio, wireframes, crecimiento a 24 meses |

## 📄 Licencia

MIT — ver [`LICENSE`](LICENSE). Las páginas legales (privacidad, cookies, términos, aviso de afiliados) son plantillas y **no constituyen asesoramiento legal**; revísalas con un abogado antes de lanzar.

---

*Construido con Kiro. Las cifras de la estrategia son estimaciones para planificación, no garantías.*
