# FASE 8 — Sistema de Automatización

> Equipo: Desarrollador Full Stack · SEO
> Parte de esto **ya está construido y probado** en `/scripts`. El resto es diseño de pipeline listo para conectar.

## 1. Visión general del pipeline

```
content-plan.csv (300) ──► generate-articles.mjs ──► stubs .md (draft)
        ▲                          │
        │ gen:calendar             ▼
   keyword research          redactor/LLM expande ──► review humano (EEAT) ──► draft:false
                                   │
                                   ▼
                         internal-links.mjs (SILO)
                                   │
   update-prices.mjs (cron) ──────┼──► git commit ──► CI build (Astro) ──► deploy (CDN)
                                   ▼
                            sitemap + RSS auto
```

## 2. Scripts incluidos (funcionando)

| Script | Comando | Qué hace |
|---|---|---|
| `generate-content-plan.mjs` | `npm run gen:calendar` | Genera el plan de **300 artículos** (CSV+JSON), clusters, prioridad y calendario 12 meses |
| `generate-articles.mjs` | `node scripts/generate-articles.mjs --month=1` | **Scaffolding** de artículos: crea `.md` con frontmatter SEO, FAQ schema, esqueleto H2 con respuesta directa y enlaces internos del SILO. Nace `draft:true` (no publica sin revisión) |
| `internal-links.mjs` | `npm run links:internal` | **Enlazado interno automático**: indexa keywords, sugiere enlaces dentro del cluster (★ si la keyword ya aparece). Seguro por defecto (reporta, no edita) |
| `update-prices.mjs` | `node scripts/update-prices.mjs --write` | **Actualiza precios y stock** en `products.ts`; detecta agotados y avisa para swap del pick. Dry-run sin claves; conecta PA-API 5.0 para producción |

## 3. Publicar artículos automáticamente

- **Programación nativa de Astro:** `pubDate` futura + `draft:false`; un build diario (cron) publica lo que toque ese día. También se puede filtrar por fecha en `getCollection`.
- **CI/CD** (GitHub Actions, ejemplo):
  ```yaml
  on:
    schedule: [{ cron: '0 9 * * *' }]   # build diario 09:00 UTC
    push: { branches: [main] }
  jobs:
    build-deploy:
      steps:
        - run: node scripts/update-prices.mjs --write
        - run: npm ci && npm run build
        - uses: deploy-to (Netlify/Vercel/Cloudflare Pages)
  ```

## 4. Generación de contenido SEO escalable (con IA + humano)

Pipeline recomendado (calidad EEAT, no spam):
1. **Brief automático** desde el CSV (keyword, intención, entidades a cubrir, enlaces del cluster).
2. **Borrador LLM** guiado por el brief + datos reales (specs de producto desde `products.ts`, rebates desde fuente).
3. **Enriquecimiento con datos propios** (tests, fotos, tablas) → diferenciación frente a contenido genérico.
4. **Revisión humana obligatoria** + visto bueno del electricista para temas eléctricos (señal EEAT).
5. `draft:false` y commit. `internal-links.mjs` cose el SILO.

> Política: la IA **acelera**, no sustituye, la revisión experta. Contenido eléctrico/financiero (YMYL parcial) siempre revisado por humano.

## 5. Actualizar precios y detectar agotados

- `update-prices.mjs` lee feed (PA-API/CSV de marca), compara con `products.ts`, reescribe precios y `inStock`.
- Productos agotados → la `ChargerTable` muestra "Out of stock" automáticamente y el script emite alerta (Slack/email) para sustituir el pick.
- Frecuencia recomendada: **diaria** (precios) y **semanal** (revisión de catálogo).

## 6. Enlaces internos automáticos

- `internal-links.mjs` aplica las reglas del SILO (pilar ↔ satélites, hermanos del cluster, cruces by-model→installation/incentives).
- Modo seguro (reporte) por defecto; ampliable a `--apply` para insertar bloques "Keep exploring".

## 7. Mantenimiento "evergreen" automatizado

- **Auditoría de frescura:** script (a futuro) que marca artículos con `updatedDate` > 9 meses para refresco.
- **Detección de enlaces rotos** y de specs cambiadas (nuevos modelos/conectores NACS).
- **Sitemap/RSS**: regenerados en cada build sin intervención.

## 8. Qué queda fuera del repo (a conectar al desplegar)

- Claves PA-API de Amazon (`AMAZON_*` en env/secret).
- ESP (ConvertKit/MailerLite/Beehiiv) para el formulario de email.
- GA4 + Search Console + CMP de consentimiento (UE).
- Webhook de alertas (Slack) para agotados.
