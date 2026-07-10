# Nubatech — Marketplace de referidos enterprise (MVP)

Motor de referidos de software enterprise construido sobre la plataforma **Puente OS**.
Vendedores/consultores senior freelance con red de contactos (CISOs, arquitectos, DBAs)
refieren oportunidades a vendors de software enterprise (deals de 500K–4M+ USD).
Nubatech opera el marketplace y se lleva una comisión (~20%) por cada deal cerrado.

El vendedor actúa como un **SDR de alto nivel**: su journey termina al agendar la reunión
con el vendor y registrar el lead. No cierra end-to-end.

> **Estado:** prototipo navegable con datos de ejemplo (sin tablas reales todavía).
> Desplegado en Puente Studio. Antes de conectar el MVP funcional hay que pasar dos
> spikes de viabilidad (ver `docs/design-doc.md`).

## Prototipo en vivo

Artefacto de Puente Studio (id 2186):
`https://app.puente.xyz/public/1416dde9-351d-4ef0-81e5-ddcbce56571e/`

(Requiere que el acceso público esté habilitado en app.puente.xyz.)

## Pantallas

**Panel del operador (Nubatech):**
- **Dashboard** — KPIs de pipeline y comisiones, feed proactivo del asistente, deals recientes
- **Vendedores** — scoring de seniority + red, estado (activo / en revisión), verticales, detalle
- **Vendors** — catálogo, productos, verticales objetivo, comisión, oportunidades
- **Matching** — sugerencias vendedor↔vendor con score y el "por qué", aceptar / descartar
- **Pipeline** — kanban por estado; el operador es la autoridad del cierre y la comisión
- **Asistente AI** — chat con citations (vendedor / vendor / match)

**Vista del vendedor (fallback web de WhatsApp):**
- **Mis deals** — comisiones potenciales, por cobrar y recibidas
- **Registrar lead** — formulario de alta de oportunidad
- **Mi perfil** — scores, verticales y empresas

## Stack

React 18 + TypeScript multi-archivo, **sin librerías externas** (CSS inline con tokens de
tema). Es el stack de Artefactos de Puente Studio. Branding Puente OS (acento `#363090`).

```
app/
  index.tsx              # mount de React
  App.tsx                # shell: navegación + switch de rol operador/vendedor
  theme.ts               # tokens de diseño + helpers de estado
  data.ts                # tipos + datos de ejemplo (seed)
  components/
    shared/ui.tsx        # primitivos: Card, Chip, ScoreRing, Avatar, iconos SVG
    operator/            # Dashboard, Vendedores, Vendors, Matching, Pipeline, Asistente
    vendor/              # MisDeals, RegistrarLead, MiPerfil
docs/
  design-doc.md          # diseño del MVP + reporte de eng review (office-hours + review)
  test-plan.md           # plan de cobertura de tests
scripts/
  deploy.js              # deploy a Puente Studio (corre desde el workspace de Studio)
```

## Decisiones clave (del eng review)

- **El operador (Nubatech) es la autoridad del cierre y la comisión**, no el vendor.
  WhatsApp captura avances, nunca transiciones de dinero.
- **Matching = retrieval + ranking**: filtro estructurado + ranking explicable del asistente.
- **Scoring = datos declarados + verificación del operador** (sin scraping de LinkedIn).
- **WhatsApp** como canal principal del vendedor, con la web como fallback funcional completo.

Detalle completo, premisas, spikes de viabilidad y decisiones abiertas en `docs/design-doc.md`.

## Deploy

El código se despliega como Artefacto de Puente Studio desde el workspace local
`~/Puente Dev/puente_studio/APP/nubatech-mvp/` (empaquetar con `files_to_json.js` →
`scripts/deploy.js`). Requiere `STUDIO_KEY` en el `.env` del workspace. Los artefactos
nuevos nacen privados: habilitar el acceso público es manual en app.puente.xyz.
