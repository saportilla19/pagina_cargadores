# FASE 5 — Plan de Contenidos (300 artículos + calendario 12 meses)

> Equipo: Redactor SEO · Estratega de Contenidos
> El plan completo se genera por código: `npm run gen:calendar`
> Salidas: **`data/content-plan.csv`** (300 filas, importable a Sheets/Notion/Airtable) y `data/content-plan.json`.

## 1. Resumen del plan

- **300 artículos** distribuidos en **6 clústeres temáticos** (SILOs).
- **Calendario de 12 meses**, **25 artículos/mes** (≈6 por semana → factible con 1–2 redactores + plantillas).
- Prioridad de publicación **P1 → P3** (P1 = mayor intención/ROI, se publica primero).

### Distribución por cluster

| Cluster | Artículos | Intención dominante | Colección |
|---|---|---|---|
| By Car Model | 120 | Comercial + informacional | blog |
| Incentives (por estado) | 50 | Comercial | blog |
| Best Chargers (reviews, roundups, vs) | 60 | Comercial/transaccional | reviews, guides, comparisons |
| Installation | 30 | Comercial + troubleshooting | guides, blog |
| Adapters & Connectors | 20 | Informacional | blog |
| Accessories | 20 | Comercial | guides |
| **Total** | **300** | | |

## 2. Lógica de prioridad

| Prioridad | Criterio | Ejemplos |
|---|---|---|
| **P1** | Alta intención + baja competencia + ROI rápido | `best home charger for [modelo]`, `ev charger rebate [estado]`, reviews de marca, pilares |
| **P2** | Soporte de cluster, snippets, comparativas | `how long to charge [modelo]`, `[a] vs [b]`, troubleshooting, adaptadores |
| **P3** | Long-tail de cola larga / accesorios | `[modelo] charging cost`, accesorios, regalos |

El generador ordena por prioridad y reparte en 12 meses, de modo que **los primeros meses concentran P1** (tráfico e ingresos tempranos).

## 3. Calendario editorial (estructura)

Cada fila del CSV incluye: `id, month, priority, cluster, collection, intent, keyword, title, slug`.

**Cadencia mensual tipo (25 posts):**
- 10× By Car Model (P1 comerciales primero)
- 5× Incentives por estado (P1)
- 4× Best Chargers (1 review + 1 roundup + 1 comparativa + 1 pilar)
- 3× Installation (2 guías + 1 troubleshooting)
- 2× Adapters
- 1× Accessories

> El reparto exacto lo calcula el script; puede reconfigurarse cambiando los arrays en `scripts/generate-content-plan.mjs`.

## 4. Muestra del plan (primeras filas reales generadas)

| ID | Mes | Prio | Cluster | Intención | Título (optimizado CTR) |
|---|---|---|---|---|---|
| 001 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Tesla Model Y (2026) |
| 002 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Tesla Model 3 (2026) |
| 005 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Tesla Cybertruck (2026) |
| 006 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Ford Mustang Mach-E (2026) |
| 007 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Ford F-150 Lightning (2026) |
| 012 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Hyundai Ioniq 5 (2026) |
| 014 | 1 | 1 | by-car-model | commercial | Best Home EV Charger for the Kia EV6 (2026) |

*(…hasta 300. Ver `data/content-plan.csv` para el listado completo con keyword y slug.)*

## 5. Anatomía de cada tipo de artículo (intención + estructura + CTR)

### A. "Best charger for [modelo]" (comercial)
- **Intención:** comparar y comprar para un coche concreto.
- **Estructura:** specs del modelo (amperaje onboard, conector) → 3 picks (nativo / mejor valor / multi-EV) → tabla → instalación + incentivos → veredicto.
- **Título CTR:** "Best Home EV Charger for the [Modelo] (2026)".
- **Monetización:** afiliado Amazon/marca + AdSense + lead instalación.

### B. "EV charger rebate [estado]" (comercial)
- **Intención:** ahorrar dinero (altísima intención local).
- **Estructura:** crédito federal → rebates de utility del estado → requisitos (charger smart) → cómo solicitar → picks compatibles.
- **CTR:** "EV Charger Rebates & Incentives in [Estado] (2026)".

### C. Reviews de marca (transaccional)
- Veredicto arriba, "How we test", pros/cons, schema Review/Product/AggregateRating, CTA "Check price".

### D. Comparativas "[A] vs [B]" (comercial)
- Tabla at-a-glance, ganador por caso de uso, enlaces a ambas reviews.

### E. Pilares informacionales (top funnel)
- Cobertura exhaustiva de la entidad, capturan featured snippets, enlazan hacia abajo a comercial.

## 6. Cómo se ejecuta (handoff a Fase 8)

```bash
npm run gen:calendar                 # (re)genera el plan de 300
node scripts/generate-articles.mjs --month=1   # crea los 25 stubs del mes 1 (draft)
# el redactor expande cada stub, set draft:false
node scripts/internal-links.mjs      # sugiere enlazado interno del SILO
```

Los stubs nacen con `draft: true` (no se publican hasta revisión humana), frontmatter SEO completo, esquema FAQ y un esqueleto de H2 con la **respuesta directa** para snippet y enlaces internos del cluster ya colocados.
