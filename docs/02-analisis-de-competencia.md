# FASE 2 — Análisis de Competencia

> Equipo: SEO Senior · Estratega de Contenidos
> Objetivo: entender qué hacen los líderes, dónde son fuertes y dónde podemos superarlos.

## 1. Mapa de competidores (3 capas)

| Capa | Quiénes | Fortaleza | Debilidad explotable |
|---|---|---|---|
| **A. Grandes medios** | caranddriver.com, cnet.com, forbes.com, bestreviews.com | Autoridad de dominio (DR 90+), backlinks, "tested" | Genéricos, no profundizan en long-tail (modelo a modelo, estado a estado), poca utilidad transaccional |
| **B. Nicho EV puro** | evchargerreviews.net, recharged.com, carandtruck.org, electrek (parcial) | Relevancia temática, reviews reales | Diseño/UX irregular, EEAT poco visible, arquitectura SILO débil, datos desactualizados |
| **C. Marcas/instaladores** | chargepoint.com, wallbox, emporiaenergy, qmerit | Datos de producto, autoridad de marca | Sesgados (venden lo suyo), no comparan objetivamente, sin contenido educativo amplio |

## 2. Teardown de los competidores nicho (capa B)

### Estructura SEO
- URLs descriptivas tipo `/best-ev-home-charger-for-[modelo]/` — **buena** señal, copiamos el patrón.
- Títulos con año ("Best Home EV Chargers for 2026") → CTR alto y frescura. Replicamos + mejoramos con modificadores ("Tested", "by Amp", "with Install Cost").
- Falta de **schema** consistente (Product, Review, FAQ, Breadcrumb). **Oportunidad.**

### Arquitectura web
- Muchos son blogs planos (WordPress) sin SILO claro: todo cuelga de `/blog/`. Diluye autoridad temática.
- Enlazado interno pobre o automático sin lógica de cluster.
- **Oportunidad:** SILO estricto Cargadores / Por-Modelo / Instalación / Incentivos / Accesorios con páginas pilar (hub) que concentran autoridad.

### Estrategia de contenidos
- Cubren cabeceras ("best home ev charger") pero **dejan huecos** en:
  - "Mejor cargador para [modelo concreto]" (cientos sin cubrir bien).
  - Incentivos por **estado/utility** (rebates locales) — altísima intención, poca competencia.
  - Troubleshooting ("charger not working", "tripping breaker", códigos de error por marca).
  - Transición **NACS vs J1772** y adaptadores (tema caliente 2025–2026).
  - Coste real de instalación por escenario (panel de 100A vs 200A, distancia, permisos).

### Backlinks
- Los medios grandes ganan por DR, pero los de nicho tienen perfiles modestos. Se puede competir con:
  - **Linkable assets:** calculadora de coste de carga, calculadora de tiempo de carga por modelo, mapa de incentivos por estado.
  - Digital PR con datos propios ("encuesta a X propietarios de EV").
  - HARO/Connectively, menciones en foros (r/electricvehicles), guest posts en blogs de energía.

### Keywords posicionadas (patrones observados)
- Cabecera: *best home ev charger*, *level 2 charger*, *ev charger installation cost*.
- Comercial long-tail (hueco): *best charger for [modelo]*, *[marca] charger review*, *[marca] vs [marca]*.
- Informacional con compra latente: *how many amps does a level 2 charger need*, *do I need a permit to install ev charger*, *NACS adapter for J1772*.

### Estrategia de monetización de competidores
- Afiliación Amazon + enlaces a marca (visible en disclaimers "we may earn commission").
- Display ads (algunos con Mediavine/AdThrive en los más maduros, AdSense en los nuevos).
- Lead-gen de instalación (Qmerit, formularios) en los más avanzados — **la mayoría no lo monetiza: oportunidad de RPM alto**.

## 3. Matriz debilidad → oportunidad (cómo los superamos)

| Debilidad del mercado | Nuestra jugada (mejora) |
|---|---|
| Long-tail por modelo poco/mal cubierto | Programa de 300+ páginas "Best charger for [modelo]" con datos de conector (J1772/NACS), kW del onboard charger y recomendación clara |
| Incentivos locales ignorados | Hub de **rebates por estado + por utility** actualizado (linkable asset + intención altísima) |
| EEAT poco visible | Autor con bio de electricista/EV owner, metodología de testing, "Última actualización", fuentes citadas, política editorial |
| Schema inconsistente | JSON-LD completo: Article, Product, Review, AggregateRating, FAQPage, BreadcrumbList, HowTo |
| Sin herramientas | **Calculadoras** (coste de carga, tiempo de carga, ROI vs gasolina, amperaje necesario) = imanes de enlaces y tiempo en página |
| UX lenta/anticuada | Astro estático: Core Web Vitals casi perfectos, mobile-first, tablas comparativas filtrables |
| Datos desactualizados | Automatización de precios/stock + sello "actualizado" real |
| Monetización plana | Stack múltiple: AdSense alto-CPC + Amazon + marcas + lead-gen instalación + lead magnet (email) |

## 4. Conclusión estratégica

No competiremos de frente por *"best home ev charger"* el día 1. Estrategia **"long-tail primero, cabecera después"**:
1. **Meses 1–6:** dominar cientos de long-tails de baja competencia (por modelo, por estado, troubleshooting, adaptadores NACS). Tráfico + ingresos tempranos + señales de autoridad temática.
2. **Meses 6–12:** atacar cabeceras de cluster con páginas pilar reforzadas por todo el enlazado interno acumulado.
3. **Meses 12–24:** linkable assets + digital PR para escalar DR y disputar las cabeceras más competitivas a los grandes medios.

Resultado esperado: autoridad temática (topical authority) que Google premia, difícil de replicar por un medio generalista.
