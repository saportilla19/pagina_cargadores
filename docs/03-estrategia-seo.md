# FASE 4 — Estrategia SEO Avanzada

> Equipo: SEO Senior · SEO Técnico · Redactor SEO
> Micronicho: Carga de coche eléctrico en casa · Mercado: EE. UU. (inglés)

## 1. Keyword principal y arquitectura de keywords

### Keyword principal (head term)
`best home ev charger` (+ variantes: *home ev charger*, *level 2 charger*, *ev charging station for home*).

### Keywords secundarias (cabeceras de cluster)
- `ev charger installation cost`
- `level 1 vs level 2 charging`
- `nacs vs j1772`
- `ev charger tax credit`
- `how to choose a home ev charger`
- `48 amp vs 40 amp ev charger`

### Keywords long-tail (motores de tráfico, baja competencia)
Plantillas escalables (cada una = decenas/cientos de URLs):
- `best home charger for [modelo]` · `how long to charge [modelo] at home` · `[modelo] home charging cost`
- `ev charger rebate [estado]` · `[utility] ev charger rebate`
- `[marca] charger review` · `[marca A] vs [marca B]`
- `[marca] charger not working / flashing red / tripping breaker`
- `j1772 to nacs adapter` · `tesla wall connector with [marca de coche]`

## 2. Clústeres temáticos (topic clusters) y arquitectura SILO

Estructura SILO estricta: cada **página pilar (hub)** concentra el enlazado de sus artículos satélite, y los satélites enlazan al pilar y entre sí (solo dentro del cluster + cruces controlados).

```
HOME (/)
│
├── SILO 1 · Best Chargers  → /categories/best-chargers  (PILAR: /best-home-ev-charger)
│     ├── /reviews/[marca]-review               (reviews de producto)
│     ├── /comparisons/[a]-vs-[b]               (comparativas)
│     └── /guides/best-[caso-de-uso]-chargers   (roundups)
│
├── SILO 2 · By Car Model  → /categories/by-car-model
│     ├── /blog/best-home-charger-for-[modelo]
│     ├── /blog/how-long-to-charge-[modelo]
│     └── /blog/[modelo]-home-charging-cost
│
├── SILO 3 · Installation  → /categories/installation
│     ├── /guides/ev-charger-installation-cost  (PILAR)
│     └── /guides/[permits|panel-upgrade|nema-14-50|...]
│
├── SILO 4 · Incentives  → /categories/incentives
│     ├── /blog/federal-ev-charger-tax-credit-2026  (PILAR)
│     └── /blog/ev-charger-rebate-[estado]  (×50)
│
├── SILO 5 · Adapters & Connectors  → /categories/adapters-connectors
│     ├── /blog/nacs-vs-j1772-adapters-explained  (PILAR)
│     └── /blog/[tema-adaptadores]
│
└── SILO 6 · Accessories  → /categories/accessories
      └── /guides/best-[accesorio]
```

Reglas de enlazado interno (automatizadas con `scripts/internal-links.mjs`):
1. Cada satélite enlaza a su **pilar** y a 2–4 hermanos del mismo cluster.
2. Cada pilar enlaza a sus mejores satélites (top tareas/dinero).
3. Cruces estratégicos: *by-model* → *installation* y *incentives* (intención de compra completa el journey).
4. Máx. ~100 enlaces internos por página; anchors descriptivos y variados (evitar exact-match repetitivo).

## 3. Estrategia EEAT (Experience, Expertise, Authoritativeness, Trust)

Google premia EEAT, crítico en temas con componente económico/seguridad (electricidad). Implementación concreta en la web:
- **Experience:** "We bought, installed and lived with…", fotos reales de instalación, metodología "How we test".
- **Expertise:** autores con bio (electricista licenciado + propietario de EV); "Reviewed by a licensed electrician".
- **Authoritativeness:** páginas `/about`, `/editorial-policy`, citación de fuentes primarias (IRS, DOE, fabricantes), linkable assets (calculadoras) que atraen enlaces.
- **Trust:** disclosure de afiliados visible, fechas "Published/Updated", política de correcciones, HTTPS, contacto real, privacidad/cookies/términos.

## 4. SEO On-Page (checklist por artículo)

- Title < 60 car. con keyword + modificador + año/CTR ("Tested", "(2026)").
- Meta description 140–160 car. con keyword + propuesta de valor.
- 1 sola H1; H2/H3 jerárquicos con keywords semánticas.
- **Respuesta directa** en las primeras 2–3 frases (objetivo featured snippet) — ya implementado en las plantillas del scaffolder.
- URL corta y descriptiva (slug sin stopwords).
- Imágenes con `alt` descriptivo y `width/height` (CLS).
- Enlaces internos (3–6) + 1–3 externos a fuentes autoritativas.
- Bloque **FAQ** con schema (todas las plantillas lo incluyen).
- CTA de afiliado + tabla comparativa en intención comercial/transaccional.

## 5. SEO Técnico (ya implementado en el código)

| Elemento | Estado en VoltNest |
|---|---|
| Sitemap XML | ✅ `@astrojs/sitemap` → `/sitemap-index.xml` |
| robots.txt | ✅ con referencia al sitemap |
| Canonicals | ✅ componente `Seo.astro` |
| Datos estructurados | ✅ Organization, WebSite, BreadcrumbList, Article, Review, Product, FAQPage, HowTo, ItemList |
| Open Graph / Twitter | ✅ con imagen OG por defecto |
| RSS | ✅ `/rss.xml` |
| Core Web Vitals | ✅ Astro estático (HTML+CSS, JS mínimo), CSS inline, fuentes con preconnect |
| Mobile-first | ✅ diseño responsive |
| HTTPS / HSTS | ⚙️ a nivel de hosting (Netlify/Vercel/Cloudflare) |
| Paginación / breadcrumbs | ✅ breadcrumbs con schema |
| 404 amigable | ✅ `/404` |

Pendiente al desplegar: Google Search Console + Bing Webmaster, enviar sitemap, configurar GA4, Consent Mode v2 (UE).

## 6. SEO Semántico

- **Entidades y cobertura de tópico:** cubrir el grafo completo de la entidad "home EV charging" (conectores, amperaje, kW/kWh, NEC, NEMA 14-50, time-of-use, onboard charger, NACS/J1772/CCS, rebates) para construir *topical authority*.
- **Términos LSI/co-ocurrentes** integrados de forma natural (no keyword stuffing).
- **Intención por etapa del funnel:** informacional (pilares) → comercial (roundups, by-model) → transaccional (reviews, "check price").
- **Internal linking semántico:** anchors variados que describen la entidad de destino.
- **Schema como contexto semántico:** Product/Review/FAQ refuerzan el significado para Google.

## 7. Prioridad de ataque (resumen)

1. **Long-tail primero** (by-model, by-state, troubleshooting, adapters) — baja competencia, ROI rápido.
2. **Pilares de cluster** reforzados por el enlazado acumulado.
3. **Cabeceras competitivas** (`best home ev charger`) al final, apoyadas por DR ganado con linkable assets y digital PR.
