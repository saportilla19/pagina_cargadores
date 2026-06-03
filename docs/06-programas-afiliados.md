# FASE 7 — Programas de Afiliados

> Equipo: Marketing de Afiliados
> Objetivo: maximizar EPC combinando alto volumen (Amazon) + alta comisión (marcas/redes) + alto valor por lead (instalación).

> ⚠️ Comisiones, cookies y EPC **varían y cambian**: confirma siempre en el panel de cada red al darte de alta. Valores abajo = estimación/orientación de mercado (junio 2026).

## 1. Tabla comparativa de redes y programas

| Programa / Red | Categoría | Comisión típica | Duración cookie | EPC estimado | Facilidad de aprobación |
|---|---|---|---|---|---|
| **Amazon Associates** | Cargadores, accesorios | 3–4% (electrónica) | **24 h** (90 días si añaden al carrito) | $0.10–$0.25 | Alta (necesita ventas iniciales en 180 días) |
| **Impact** (marcas EV) | Wallbox, Emporia, etc. | 5–12% | 30–45 días | $0.20–$0.60 | Media (aprobación por marca) |
| **CJ Affiliate** | Home improvement, energía | 5–10% | 30 días | $0.15–$0.45 | Media |
| **ShareASale** | Marcas DTC de cargadores | 6–12% | 30–60 días | $0.20–$0.55 | Media (fácil entrar a la red) |
| **PartnerStack** | SaaS de energía/apps EV | 20–30% recurrente | 60–90 días | variable | Media |
| **ClickBank** | Productos digitales/ebooks | 30–70% | 60 días | nicho-dependiente | Alta |
| **Digistore24** | Productos digitales (UE/global) | 30–60% | 60–180 días | nicho-dependiente | Alta |
| **Qmerit / instaladores** | Lead-gen instalación | $10–$50 por lead | n/a (lead directo) | **alto** | Media |

## 2. Programas de marca recomendados (carga EV)

| Marca | Dónde afiliarse | Comisión orientativa | Notas |
|---|---|---|---|
| **Emporia** | Programa propio / red | 5–8% | Buen valor, energía + baterías; producto "héroe" del sitio |
| **Wallbox** | Impact | 5–10% | Premium, ticket alto |
| **ChargePoint** | Red de afiliados | 5–8% | Marca fuerte + app madura |
| **Grizzl-E (United Chargers)** | ShareASale/propio | 6–10% | Robusto, clima frío |
| **Lectron** | Amazon / propio | 4–10% | Adaptadores NACS/J1772 (cluster caliente) |
| **Autel** | Red / propio | 5–8% | MaxiCharger, gama amplia |
| **Tesla** (accesorios/adaptadores) | Amazon (terceros) | 3–4% | Wall Connector vía marketplace |

## 3. Estrategia de priorización por intención

| Tipo de página | Programa principal | Secundario |
|---|---|---|
| Review de marca | Programa de marca (Impact/ShareASale) si comisión > Amazon | Amazon (fallback de confianza/conversión) |
| "Best for [modelo]" / roundup | Amazon (conversión alta) | Marca para el "top pick" |
| Installation / cost | **Qmerit lead-gen** | Amazon (NEMA 14-50, herramientas) |
| Adapters & connectors | Amazon + Lectron | — |
| Accessories | Amazon | DTC en ShareASale |

**Regla:** enlazar al programa que maximice **EPC = comisión × tasa de conversión**, no solo la comisión nominal. Amazon suele ganar por conversión aunque pague menos %; las marcas ganan en ticket alto y cookie larga.

## 4. Buenas prácticas y cumplimiento

- **Disclosure** visible (FTC) en cada página: ya implementado (`Disclosure.astro` + footer).
- Enlaces salientes con `rel="sponsored nofollow noopener"` y `target="_blank"` — ya aplicado en `ChargerTable`, reviews y landing.
- **Geo-routing**: usar herramientas tipo Amazon OneLink/Geniuslink para enviar a la tienda del país del visitante (UK/CA/AU) y no perder comisiones.
- **No depender de un solo programa:** diversificar reduce el riesgo de cambios de comisión (como los recortes históricos de Amazon).
- **Cumplimiento Amazon:** no mostrar precios "hardcodeados" desactualizados; usar la PA-API (ver `update-prices.mjs`) o el widget oficial; no enviar enlaces por email si el programa lo prohíbe (usar página puente).
