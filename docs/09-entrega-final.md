# FASE 10 — Entrega Final

> Equipo: Marca · UX/UI · SEO · Full Stack

## 1. Nombre de marca

# VoltNest
- **Volt** (electricidad/EV) + **Nest** (hogar) → "carga EV en casa" en una palabra brandable, corta y memorable.
- Tono: independiente, fiable, técnico-accesible. Claim: **"Charge smarter at home."**
- Alternativas evaluadas (por si VoltNest no está libre): *ChargeHaus, AmpHome, PlugWise, HomeVolt, ChargeCove*.

## 2. Dominio recomendado

| Prioridad | Dominio | Nota |
|---|---|---|
| 1 | **voltnest.com** | Objetivo principal (verificar disponibilidad) |
| 2 | getvoltnest.com / voltnest.io | Alternativas si .com ocupado |
| 3 | voltnesthq.com | Patrón "hq" brandable |

- Configurar `www` como canónico (ya cableado en `astro.config.mjs` → `https://www.voltnest.com`).
- Email de marca: hello@ / privacy@ (referenciados en las páginas legales).

## 3. Logo conceptual

Implementado en SVG (`/public/logo.svg`, `/public/favicon.svg`):
- **Símbolo:** rayo ⚡ ámbar dentro de un cuadrado redondeado verde (un "nido"/hogar energizado).
- **Wordmark:** "Volt" en tinta oscura + "Nest" en verde marca.
- **Paleta:** Verde eléctrico `#0a7d4d` · Ámbar de carga `#ffb000` · Azul volt `#1763ff` · Tinta `#11212f`.
- **Tipografía:** Sora (titulares) + Inter (texto).

## 4. Mapa completo del sitio (sitemap)

```
/                                  Home
/best-home-ev-charger              Landing money page (pilar Best Chargers)
/tools/charging-cost-calculator    Herramienta (linkable asset)

/categories                        Índice de SILOs
  /categories/best-chargers
  /categories/by-car-model
  /categories/installation
  /categories/incentives
  /categories/adapters-connectors
  /categories/accessories

/reviews            (índice)  +  /reviews/[slug]
/comparisons        (índice)  +  /comparisons/[slug]
/guides             (índice)  +  /guides/[slug]
/blog               (índice)  +  /blog/[slug]

/about
/contact
/editorial-policy
/affiliate-disclosure
/privacy-policy
/cookie-policy
/terms
/404
/rss.xml   ·   /sitemap-index.xml   ·   /robots.txt
```
**29 páginas** ya construidas (con contenido de muestra); el SILO escala a 300+ con el pipeline de la Fase 8.

## 5. Wireframes (estructura de cada página)

### Home
```
[Header: logo · nav · menú móvil]
[HERO: eyebrow · H1 · subtítulo · CTA primario+secundario · trust row]
[Tabla "Best chargers right now" (6) · CTA a guía]
[Ad: leaderboard]
[Grid de 6 SILOs (categorías)]
[Bloque herramienta: calculadora de coste]
[Grid 3 guías destacadas]
[Grid 3 últimos del blog · CTA ver todo]
[Email opt-in]
[Footer: 5 columnas + disclosure + Amazon notice]
```

### Página de artículo (review/guía/comparativa/blog)
```
[Breadcrumbs (con schema)]
[Kicker · H1 · lead · byline (autor, fecha pub/updated)]
[Caja de afiliado/disclosure]
[ (solo review) Caja veredicto: rating, pros/cons, "Check price" ]
[Cuerpo prose: respuesta directa → H2/H3 → tablas → enlaces internos]
[Ad in-article]
[FAQ con schema]
[Email opt-in]
```

### Landing money page (/best-home-ev-charger)
```
[Breadcrumbs] [H1 + "updated/reviewed by electrician"] [Disclosure]
[Tabla comparativa completa]
[Ad leaderboard]
[Top 3 en detalle (cards con CTA)]
[How we test] [How to choose]
[FAQ schema] [Email opt-in]
```

### Categoría (hub SILO)
```
[Breadcrumbs] [Icono + H1 + descripción]
[ (solo best-chargers) tabla de picks ]
[Grid de artículos del cluster] [Ad] [Email opt-in]
```

### Contacto / Legales
```
[Breadcrumbs] [H1] [Formulario / contenido prose] [Footer]
```

## 6. Estructura SEO (resumen entregado)

- **Keyword principal:** `best home ev charger` · secundarias y long-tail en `03-estrategia-seo.md`.
- **6 clústeres / SILOs** con pilares y satélites; enlazado interno automatizado.
- **EEAT** completo (autores, editorial policy, fuentes, fechas, disclosures).
- **Schema** en todo el sitio (Organization, WebSite, Breadcrumb, Article, Review, Product, FAQ, HowTo, ItemList).
- **Técnico:** sitemap, robots, canonicals, OG/Twitter, RSS, CWV óptimos (Astro estático).

## 7. Estrategia de crecimiento — 24 meses

### Trimestre 1 (Mes 1–3) · Fundación
- Lanzar web + 75 artículos P1 (by-model + by-state + pilares).
- Search Console/GA4, sitemap, AdSense, Amazon Associates, ESP de email.
- Empezar lista de email y primer producto digital (cheat sheet).

### Trimestre 2 (Mes 4–6) · Tracción long-tail
- 150 artículos totales. Primeros rankings y comisiones.
- Activar lead-gen de instalación (Qmerit) y afiliados de marca (Impact/ShareASale).
- Primeros linkable assets (calculadora) + outreach inicial.

### Trimestre 3 (Mes 7–9) · Autoridad temática
- 225 artículos. Reforzar pilares con enlazado interno.
- Digital PR (datos propios/encuesta), HARO, guest posts. Subir DR.
- Optimizar CTR/RPM; preparar requisitos de Raptive.

### Trimestre 4 (Mes 10–12) · Escala y monetización
- 300 artículos completos. Objetivo **>$10k/mes** a la vista.
- Migrar a Raptive/Mediavine al superar ~50k sesiones.
- Lanzar mini-curso/producto digital de mayor ticket.

### Meses 13–18 · Disputar cabeceras
- Refresh sistemático (evergreen) + nuevos modelos/estados.
- Atacar `best home ev charger` y cabeceras competitivas con autoridad ganada.
- Internacionalizar enlaces (OneLink) para UK/CA/AU.

### Meses 19–24 · Expansión de marca
- Nuevos clusters adyacentes: **baterías de respaldo, solar + EV, monitores de energía** (mismo público, mismo dominio).
- Posible YouTube/short-form para EEAT y backlinks.
- Evaluar venta del activo (sitios de afiliados maduros se venden a 35–45× beneficio mensual) o seguir escalando.

## 8. Checklist de lanzamiento (handoff técnico)

- [ ] Comprar dominio y apuntar a hosting estático (Cloudflare Pages/Netlify/Vercel).
- [ ] `astro.config.mjs` → `site` con el dominio real; `src/data/site.ts` → `adsenseClientId`, `amazonTag`, redes.
- [ ] Alta en AdSense + Amazon Associates + redes (Impact/ShareASale) + Qmerit.
- [ ] Conectar formulario de email al ESP (reemplazar `action` en `EmailOptin.astro`/`contact`).
- [ ] GA4 + Search Console + Bing + CMP de consentimiento (UE, Consent Mode v2).
- [ ] Revisión legal de privacidad/cookies/términos por abogado.
- [ ] Programar CI diario (build + `update-prices.mjs`).
- [ ] Generar mes 1: `node scripts/generate-articles.mjs --month=1`, expandir, revisar EEAT, publicar.
