# Debrief de Levantamiento — Soluzona / NuvaTech (Nubatech)

**Fecha:** 13-jul-2026 · **Preparado por:** Puente OS (Cris Ugarte)
**Estado:** consolidado de todas las fuentes de levantamiento a la fecha

## Fuentes

| Fuente | Fecha | Qué aportó |
|---|---|---|
| Entrevista Mario Barrera (entrevistador: Pablo Núñez) | 2-jul-2026 | Proceso de venta formal en 6 etapas, cuestionario go/no-go, scoring 0-100 |
| Entrevistas Cristian Ojeda y Edu Beltrán (Pablo Núñez) | 8-jul-2026 | Modelo tripartito, tesis relato+relacionamiento, analogía Uber, match dolor→solución |
| Reunión seguimiento MVP (presentación del prototipo) | 10-jul-2026 | Comisiones 4/6/10, niveles de advisor, suscripción de marcas, modelo Cliente/Persona/Rol, journey móvil+WhatsApp |
| PPTX "El Viaje de Ida y Vuelta de un Asociado" (Mario Barrera) | 13-jul-2026 | Funnel formal de 5 etapas con acciones CRM por etapa, 3 puntos de IA, pantallas esperadas |
| Cuestionario de calificación (derivado de entrevista Mario) | `docs/cuestionario-calificacion.md` | Scoring 0-100 con bandas GO / revisar / NO-GO |

> 📁 **Detalle completo por sesión** en el GTM OS: `accounts/nubatech/soluzona-levantamientos.md`
> (extracto) y `soluzona-levantamientos-detalle.md` (detalle + PDF adjuntable). Este debrief es
> el consolidado de producto; ante discrepancia de números, gana el detalle de levantamientos.

> ⚠️ **Pendiente de archivo:** la entrevista con Mario Barrera (2-jul) no está guardada como
> transcripción en el vault; solo sobrevive destilada en estos documentos. Recuperarla si existe grabación.

> ⚠️ **No confundir con el Hilo B:** bajo el mismo dominio `nubatech.com` existe un proyecto
> separado (automatización post-fraude con NuvaTech Argentina / Teki Gurú, reunión 11-jun con
> Javier Rubinsztein). Es otro producto y otra oportunidad comercial; no se mezcla con este MVP.

> ⚠️ **Nombre canónico pendiente:** el cliente aparece como **Soluzona** (empresa/operador) y
> **NuvaTech** (portafolio); "Nubatech" es el nombre del dominio/cuenta. Fijar antes de materiales
> externos. En la UI del prototipo usamos "Soluzona" para el operador y "asociado/trusted advisor"
> para el vendedor (nomenclatura de Mario: **Asociado**).

---

## 1. El negocio (modelo tripartito)

Soluzona representa marcas de software enterprise (prevención de fraude, identidad digital, AML,
privacidad/datos, gobierno de IA) que quieren entrar a LatAm — 90% industria financiera. Vende a
través de **asociados**: ejecutivos C-level con red de contactos y relaciones de confianza que
abren puertas pero **no son vendedores profesionales**.

```
ASOCIADOS / trusted advisors      SOLUZONA (operador)              MARCAS
red y relaciones de confianza ◄─► relato + orquestación        ◄─► software enterprise
"abren la puerta", no venden      (especialistas + back office     dan y reciben leads,
ganan comisión por deal            + agente IA + skills)            pagan a Soluzona
                                   autoridad del proceso y comisión
```

- **El match del negocio NO es vendedor↔vendor**: es **dolor/necesidad del cliente final →
  solución/marca del portafolio**, rankeado con el porqué.
- **El scoring que importa es el de la OPORTUNIDAD** (go/no-go), no el del asociado.
- El valor del producto es **destilar la venta consultiva de los mejores** (Eduardo Beltrán,
  Cristian Ojeda, Javier Rubinsztein, Mario Barrera) en un agente con "skills" que guía a
  asociados no-comerciales.

### Números reales del levantamiento
- ~10-15 asociados hoy (~40 prospectos; el MVP **es** la herramienta para salir a reclutarlos), meta 100-500. Onboarding lo lidera **José Ramón**.
- ~12 soluciones activas (de ~40 marcas representadas); pueden crecer a 100-200 con automatización.
- 35-40 clientes cerrados históricos (todos los países), ~8 negociaciones activas con clientes nuevos.
- Ciclos de venta **6-24+ meses** (caso Panamá: 12 meses, ~80 reuniones, la propuesta itera 6×).
- Deals típicos **US$100K–2M**.
- Contraparte del cliente: **Charles Haramoto** (facilitador). Growth Ops de Puente: **Pablo Núñez** (entrevistador).
- El agente de preparación **ya existe hoy como "skills" precargados en una suscripción cloud** del cliente — hay que traerlo a la app.

## 2. Actores y reglas de dinero (reunión 10-jul)

### Comisiones del asociado (% del deal, SOLO si cierra)
| Rol del asociado en el deal | Comisión |
|---|---|
| (a) Solo levanta la oportunidad | **4%** |
| (b) Solo desarrolla y cierra | **6%** |
| (c) End-to-end (levanta + desarrolla + cierra) | **10%** |

El nivel depende de la **elección del asociado** (relacionamiento vs dedicación), no solo de sus
capacidades. La comisión de marca (% que la marca paga a Soluzona) es otra capa, separada.

### Suscripción de las marcas
- **Básica:** la marca gestiona sus oportunidades sola (dashboard de visibilidad).
- **Elevada:** Soluzona asigna un **brand manager** del back office (%, medio o full time según
  volumen) que gestiona las actividades de los asociados de esa marca, tipo CSM/KAM. El brand
  manager es personal de Soluzona, NO un asociado.

### Autoridad
**Soluzona (back office) es la autoridad** del proceso, la calificación, el avance del funnel y la
comisión. WhatsApp captura avances; nunca ejecuta transiciones de dinero.

## 3. El journey del asociado (funnel formal, PPTX de Mario)

```
Prospección ─► Calificación ─► Maduración ─► Propuesta ─► Negociación/Cierre ─► Delivery
```

| Etapa | Acciones clave | CRM (registro forzado) | IA |
|---|---|---|---|
| **Prospección** | Identificar cliente, agendar 1ª reunión, preparar reunión | Alta prospecto, fecha+tipo reunión | **Agente 1: preparación de reunión** (industria, dolores, regulación, presupuesto, año fiscal, resultados) |
| **Calificación** | Discovery, preguntas clave del cuestionario, evaluación de solución | Minuta, respuestas, **score automático**, Estado=Calificado/Descartado, **crear oportunidad en Portal Marca/Soluzona** | **Agente 2: solución que hace FIT** (alternativas ponderadas, beneficios, referencias, plazos) |
| **Maduración** (repetitivo) | Reunión de presentación (con preventas), feedback, seguimiento | Fecha+interlocutores, minuta, **marcar detractores**, interacciones | Alarmas de seguimiento (próximos pasos, llamada de referencia) |
| **Propuesta** | Elaborar propuesta + precio, presentarla, manejar objeciones | Estado=Propuesta Enviada, **ARR/Deal**, feedback, próximos pasos | **Agente 3: manejo de objeciones en línea** |
| **Negociación y Cierre** | Descuentos, condiciones de pago, garantías, aprobación legal, firma/PO | Ajustar ARR/Deal, Estado=Ganado/Perdido, fecha entrega a Delivery | — |

**El front real del asociado es la app MÓVIL + WhatsApp** (captura por audio/texto; mail casi no).
Journey resumido: detecta un dolor en una conversación → pregunta a la app/WhatsApp qué solución
del portafolio aplica → recibe recomendación + **video/PPT del producto + demo de 5 min** →
agenda reunión → la reunión llega al back office y se rutea según la suscripción de la marca
(brand manager o directo a la marca).

**Matching semi-manual:** cuando llega un lead, el operador busca el perfil del cliente y
**aprueba el match** con el asociado (verifica que esté capacitado para presentar esa solución).
No es 100% automático.

## 4. Los 3 módulos (prioridad acordada: 2 → 1 → 3)

1. **Match de soluciones [PRIORITARIO]** — el asociado describe el dolor (texto/audio) y el agente
   con skills sugiere la solución/marca correcta **rankeada con el porqué** ("esta 78/100, fuerte
   en X, débil en Y"), incluyendo calificación go/no-go de la oportunidad.
2. **Insights de mercado** — tendencias, noticias, preparación de reunión (contexto del cliente,
   industria, regulación vigente/futura, año fiscal, competidores).
3. **CRM con seguimiento forzado** — no solo registra: **obliga a ejecutar acciones** ("hiciste la
   reunión de calificación, no agendaste la demo, ha pasado mucho tiempo"). Incluye ranking de
   asociados tipo Uber (gamificación, secundario).

## 5. Calificación de oportunidad (go/no-go)

Cuestionario de Mario con score automático 0-100 (detalle en `cuestionario-calificacion.md`):
dolor (10) + presupuesto (25) + autoridad/decisor (20) + compelling event (25) + consecuencia de
no comprar (15) + proceso de compra (5). Bandas: **≥70 GO · 45-69 revisar/nutrir · <45 NO-GO**.
El compelling event es el factor que mejor califica (Mario y Edu coinciden).

## 6. Modelo de datos de clientes (complejo, NO uno-a-uno)

- **Cliente** = empresa (banco/fintech), con áreas y filiales/RUTs distintos.
- **Persona** = actor con rol; tiene **movilidad** (no puede estar en 2 clientes a la vez).
- **Rol por oportunidad** = sponsor / decisor / aprobador económico / influenciador (+ detractores
  marcados en maduración).
- **La relación de confianza del asociado es con PERSONAS, no con clientes** — si la persona se
  va, la relación se va con ella.
- Se necesita un **mapa de influencia/decisión** (posible grafo) alimentado por asociado + marcas
  + historial. Verificación de posición vía API Apollo / LinkedIn.

### Atribución
- **El primero que registra la oportunidad tiene la prioridad** (regla confirmada).
- Registro dual: CRM Soluzona + portal de la marca. Sin API → **tarea manual** trazada como
  actividad pendiente en el CRM (es un paso formal del funnel al calificar).
- Gap conocido: dedup por `cliente_final` requiere **lista controlada de cuentas** (normalización).

## 7. Alcance del MVP

**DENTRO:**
- Módulo de **Match de soluciones** + calificación go/no-go con score automático.
- **Agente IA + repositorio de skills** (datos dummy al inicio, por confidencialidad).
- **CRM mínimo** con bloques de Puente (trazabilidad + seguimiento forzado).
- **Vista del asociado**: app móvil + WhatsApp (audio/texto).
- **Back office Soluzona** (lo ya construido y validado como base el 10-jul).
- Captura de oportunidad con manejo de atribución (primero que registra).

**FUERA (explícito):**
- Generador de propuestas comercial/económica → fase 2.
- Catálogo visible al cliente final → fase 2.
- Módulo Insights completo → después del Match.
- Vista de la marca completa → tras el core (se deja el gancho de datos).
- CRM externo (Pipedrive/Close) → se evalúa post-MVP (costo por licencia con cientos de asociados; decisión de Cris + Octavio).
- Registro automático en portal de marca → sin API, queda manual.

**Feedback de Charles (10-jul):** ciclos más cortos, y validar que capturamos bien los conceptos
del journey de Mario. MVP con **datos dummy** — el foco es que el motor funcione.

## 8. Decisiones de arquitectura vigentes

- Todo sobre plataforma **Puente OS** (app-builder + Studio + Agent Builder), gate reversible a
  servicio AI dedicado si el low-code no aguanta.
- **Match = retrieval (filtro estructurado por ámbito/industria) + ranking LLM** con explicación.
- Agente WhatsApp con el **Agent Builder de Puente OS**, integrado por API.
- Web como fallback funcional completo del canal WhatsApp.
- Multi-tenant = solo campo `tenant_id`, sin aparato de aislamiento.
- Scoring con datos declarados + verificación del operador (sin scraping LinkedIn; Apollo/LinkedIn
  API solo para verificar posición de personas en el mapa de influencia).

## 9. Preguntas abiertas / próximos pasos

1. **Destilación del conocimiento** — formato y proceso del repositorio de skills a partir de las
   entrevistas (Eduardo, Cristian, Javier, Mario). Mayor impacto en la calidad del match.
2. **Repositorio de las ~12 soluciones** — casos de uso, fortalezas/debilidades, referencias,
   material comercial (video/PPT/demo 5 min). Lo provee Charles.
3. **Nombre canónico** (Soluzona vs NuvaTech) antes de materiales.
4. **CRM Puente vs externo** — post-MVP, decide Cris + Octavio.
5. **Alcance y timing de la vista de la marca** (hoy: gancho de datos + dashboard mínimo).
6. **Onboarding/scoring del asociado** (José Ramón): formalizar el formulario de postulación y
   los criterios (red, seguimiento, experiencia en venta consultiva 6-8m+) → alimenta el matching.
7. Archivar la transcripción de la entrevista con Mario (2-jul) si existe grabación.
