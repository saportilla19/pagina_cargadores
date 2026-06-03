# FASE 6 — Estrategia de Monetización

> Equipo: Experto en AdSense · Marketing de Afiliados
> 5 fuentes de ingreso simultáneas, ya cableadas en el código (componentes `AdSlot`, `ChargerTable`, `Disclosure`, `EmailOptin`).

> ⚠️ Todas las cifras son **estimaciones** para modelar escenarios, no garantías. RPM/EPC reales dependen de geografía, estacionalidad y ejecución.

## 1. Google AdSense (display)

- **Nicho de CPC alto** (automoción + home improvement + energía). RPM estimado **$12–$30** según mix de tráfico US.
- **Ubicaciones** (ya hay slots en el código): leaderboard bajo el H1, in-article tras la intro, in-feed en listados, sticky lateral en desktop.
- **Optimización:** activar Auto Ads + experimentos, lazy-load, no saturar (máx ~3–4 unidades visibles), proteger CWV.
- **Roadmap:** empezar en AdSense → migrar a **Mediavine/Raptive** al superar ~50k sesiones/mes (RPM suele 2–3× AdSense).

| Métrica | Estimación |
|---|---|
| RPM (página) | $12–$30 |
| Páginas/sesión | 1.6–2.2 |
| Fill rate | ~95% |

## 2. Amazon Afiliados (Amazon Associates)

- Comisión electrónica ~**3–4%** (ticket cargador $300–$700 → **$9–$28/venta**) + **cookie 24h** que acredita TODO el carrito.
- Volumen alto y conversión decente por intención transaccional.
- **CTR a Amazon** estimado en páginas comerciales: **8–18%**; **conversión** en Amazon: **3–6%**.

## 3. Programas de afiliados alternativos (mayor comisión/ticket)

- Marcas de cargadores (Wallbox, ChargePoint, Grizzl-E, Lectron, Autel) vía **Impact / ShareASale / CJ**: comisión **5–12%** y a veces ticket mayor que en Amazon.
- **Lead-gen de instalación** (p. ej. Qmerit): pago por lead cualificado **$10–$50** — altísimo valor por la intención de "installation cost".
- Detalle por programa en `06-programas-afiliados.md`.

## 4. Productos digitales propios

- **eBook/checklist premium** "Home EV Charging Setup Blueprint" ($9–$19).
- **Plantilla/Calculadora Pro** (hoja con TOU rates + ROI por estado).
- **Mini-curso** "Install-ready in a weekend" ($29–$49).
- Conversión sobre lista de email: **1–3%**; margen ~100%.

## 5. Captación de correos (email / lead magnet)

- Lead magnet: "Home EV Charging Cheat Sheet" (ya hay `EmailOptin` en el código).
- **Opt-in rate** estimado: **1.5–3%** del tráfico.
- Monetización: secuencia de bienvenida con picks afiliados + lanzamientos de producto digital. **EPC de lista** $0.30–$1.00/email/mes.
- Activo anti-volatilidad de Google: tráfico propio recurrente.

## 6. Estimaciones combinadas por método (a 100k visitas/mes)

> Supuestos: 100.000 sesiones/mes, ~60% tráfico comercial/transaccional.

| Método | Supuesto clave | Ingreso mensual estimado |
|---|---|---|
| AdSense | RPM $18 × ~180k páginas vistas | **$3.000–$3.600** |
| Amazon | 60k sesiones comerciales × 12% CTR × 4.5% conv × $16 | **$5.000–$5.500** |
| Afiliados marca/Impact | 15% de las conversiones a mayor comisión | **$1.500–$2.500** |
| Lead-gen instalación | 0.4% de sesiones × $20/lead | **$700–$900** |
| Productos digitales | lista 8k × 2% × $19 | **$2.500–$3.000** |
| Email (afiliados extra) | EPC lista | **$800–$1.500** |
| **Total** | | **≈ $13.500–$17.000/mes** |

→ Supera el objetivo de **$10.000/mes** en el escenario de 100k visitas. Ver `08-proyeccion-financiera.md` para los 4 escenarios.

## 7. Resumen de KPIs objetivo

| KPI | Objetivo |
|---|---|
| RPM display | $15–$30 (AdSense) / $30–$60 (Raptive) |
| CTR a afiliado (páginas comerciales) | 10–18% |
| Conversión afiliado | 3–6% (Amazon), 1–4% (marca) |
| Opt-in email | 1.5–3% |
| Conversión producto digital | 1–3% de la lista |
| EPC global por sesión comercial | $0.12–$0.25 |
