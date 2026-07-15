# Funcionalidades y Primitivos — Soluzona MVP

**Fecha:** 13-jul-2026 · **Base:** debrief de levantamiento (`debrief-levantamiento.md`) + estado real del prototipo (`nubatech-mvp` en Puente Studio, id 2186)
**Taxonomía Puente OS:** Apps · Agents · Workflows · Databases

Leyenda de estado: ✅ prototipado · 🔶 parcial en prototipo · ⬜ pendiente

---

## 1. Vistas por rol (Apps)

Una sola App (Artefacto React/TS) con tres experiencias:

| Vista | Usuario | Pantallas | Estado |
|---|---|---|---|
| **Back office Soluzona** (desktop) | Operador / brand managers | Dashboard, Match de soluciones, Pipeline, Advisors, Marcas, Asistente AI | ✅ validada como base el 10-jul |
| **App del asociado** (móvil + WhatsApp) | Trusted advisor | Inicio (dolor texto/audio), Recomendación, Detalle solución, Agendar, Mis oportunidades, Registrar avance, Perfil | ✅ prototipada (mock de teléfono) |
| **Dashboard de la marca** | Marca (suscripción básica) | Mis oportunidades (solo lectura, filtrado por ámbito) | 🔶 versión básica |

Pantallas esperadas por el cliente (PPTX slide 9): Oportunidades ✅ · Soluciones ✅ (en Marcas) · Marcas ✅ · **Clientes ⬜** · **Reportería ⬜**.

## 2. Módulo Match de soluciones [PRIORITARIO — módulo 2 del cliente]

| Funcionalidad | Detalle | Primitivo | Estado |
|---|---|---|---|
| Captura del dolor | Texto o audio (transcripción); ámbito como filtro | App (advisor) + Agent WhatsApp | ✅ app / ⬜ WhatsApp real |
| Ranking de soluciones | Retrieval (filtro por ámbito) + ranking LLM con score y **porqué** (fortalezas/debilidades) | Agent `match-fit` + DB soluciones/skills | 🔶 mock por keywords (`rankearSoluciones`) |
| Gama por presupuesto | Misma necesidad, distinto tier ($ / $$ / $$$) con rango de precio | DB soluciones (campo tier) | ✅ |
| Material comercial | Video del producto + demo 5 min + **compartir al cliente por WhatsApp** | DB soluciones (assets) + App | ✅ placeholders / ⬜ assets reales (los provee Charles) |
| Calificación go/no-go | Cuestionario de Mario con **score automático 0-100** y bandas GO ≥70 / revisar 45-69 / NO-GO <45 | App (form) + Agent (guía conversacional) + DB oportunidades | ⬜ flujo interactivo (el score existe solo como dato seed) |
| Aprobación del match | El operador verifica que el asociado esté capacitado para presentar la solución (semi-manual) | App (back office) + Workflow de asignación | ⬜ |
| Skills del agente | Repositorio de conocimiento destilado (soluciones, industrias, regulación, framework de venta de Eduardo/Mario) | DB skills + proceso de destilación | ⬜ **crítico — mayor impacto en calidad** |

## 3. Módulo Insights de mercado [módulo 1 — segunda prioridad]

| Funcionalidad | Detalle | Primitivo | Estado |
|---|---|---|---|
| Preparación de reunión | Industria, competidores, dolores típicos, regulación vigente/futura, presupuesto de inversión, año fiscal, resultados anteriores | Agent `prep-reunion` (IA #1 del PPTX) | ⬜ (existe el patrón en Puente: skill prep-reunion) |
| Tendencias y noticias | Inteligencia contingente por industria/ámbito para dar temas de conversación | Agent + Workflow de ingesta de fuentes | ⬜ fase posterior al Match |
| Manejo de objeciones en línea | Asistencia en vivo durante la etapa Propuesta (IA #3 del PPTX — **nuevo en el levantamiento**) | Agent `objeciones` sobre skills | ⬜ |

## 4. Módulo CRM con seguimiento forzado [módulo 3]

| Funcionalidad | Detalle | Primitivo | Estado |
|---|---|---|---|
| Pipeline por funnel | Prospección → Calificación → Maduración → Propuesta → Negociación/Cierre → entrega a Delivery | App + DB oportunidades | ✅ (estados alineados al funnel de Mario) |
| Registro forzado por etapa | Minutas, interlocutores, feedback, **detractores**, propuestas, ARR/Deal | DB actividades + App | 🔶 solo próxima actividad |
| Registrar avance (asociado) | Texto/audio desde el teléfono; el back office lo ve al instante | App (advisor) + Agent WhatsApp | ✅ app / ⬜ WhatsApp |
| Alarmas de seguimiento | "Hiciste la calificación, no agendaste la demo, pasó mucho tiempo" → obliga la acción | Workflow `alarmas-seguimiento` + Agent | 🔶 feed estático en dashboard |
| Atribución | Primero que registra gana; unicidad (tenant + cliente_final + ámbito) con **lista controlada de cuentas** | DB (constraint) + Workflow dedup | ⬜ gap conocido |
| Registro dual portal marca | Paso formal al calificar; sin API → actividad manual trazada | Workflow (tarea manual con check) | ⬜ |
| Comisiones del asociado | **4% levanta · 6% desarrolla+cierra · 10% end-to-end**, sobre el deal, solo si cierra | DB oportunidades (campo `nivel_asociado`) + cálculo | 🔶 tasas definidas (`TASAS_COMISION`) pero: advisor móvil usa 10% plano, Dashboard operador usa el modelo viejo (% marca) |
| Ranking de asociados | Gamificación tipo Uber; score de onboarding (red, ejecución, experiencia consultiva — José Ramón) | DB advisors + Agent scoring | 🔶 score visible en perfil, sin lógica |
| Reportería | Vista de reportes para operador (pantalla esperada del PPTX) | App | ⬜ |

## 5. Vista de la marca

| Funcionalidad | Detalle | Primitivo | Estado |
|---|---|---|---|
| Dashboard básico | Oportunidades de su ámbito, solo lectura, sin detalle técnico ni otras marcas | App (marca) | ✅ |
| Suscripción básica vs elevada | Elevada = **brand manager** de Soluzona (%, medio, full time según volumen) gestiona a los asociados de esa marca | DB marcas (campo suscripción) + App | ⬜ |
| Lead inbound de la marca | Bidireccionalidad: marca→Soluzona (lead entrante que el operador rutea a un asociado) | App + Workflow ruteo | ⬜ |
| Incentivos de marca | "USD 200 por reunión calificada" visibles al asociado | DB marcas | ✅ |

## 6. Modelo de datos (Databases — Tablas Dinámicas)

| Tabla | Campos clave | Estado |
|---|---|---|
| `advisors` | ámbitos calificados, red, ranking_score, estado, **nivel por deal (a/b/c)** | 🔶 sin nivel |
| `marcas` | ámbito, comisión marca→Soluzona, incentivos, **suscripción (básica/elevada)**, brand_manager | 🔶 sin suscripción |
| `soluciones` | marca, ámbito, casos de uso, fortalezas/debilidades, referencias, plazo, tier, precio, **assets (video/PPT/demo)** | 🔶 sin assets |
| `oportunidades` | advisor, cliente_final, dolor, ámbito, estado funnel, calificación (score + respuestas), origen, monto, ARR/Deal | 🔶 sin respuestas del cuestionario ni ARR |
| `match_soluciones` | oportunidad, solución, score, motivo, ranking | ✅ (en memoria) |
| `skills` | ámbito, contenido destilado | ⬜ |
| `actividades` | oportunidad, tipo, fecha, resultado, minuta, interlocutores | ⬜ |
| `clientes` | empresa, áreas, filiales/RUTs | ⬜ |
| `personas` | cliente actual (movilidad: 1 a la vez), cargo, verificación (Apollo/LinkedIn) | ⬜ |
| `roles_oportunidad` | persona × oportunidad: sponsor / decisor / aprobador económico / influenciador / **detractor** | ⬜ |

> El trío `clientes` / `personas` / `roles_oportunidad` implementa el mapa de influencia: la
> relación de confianza del asociado es con **personas**, no con empresas.

**Nota:** el prototipo corre con datos seed en memoria (decisión del 10-jul: datos dummy, foco en
que el motor funcione). La migración a Tablas Dinámicas es parte del build real.

## 7. Agents (Agent Builder)

| Agent | Rol | Fase |
|---|---|---|
| `match-fit` | Rankea soluciones contra el dolor, explica el porqué, guía la calificación go/no-go | MVP |
| `whatsapp-advisor` | Canal de captura: dolor, avances, consultas por audio/texto. Nunca mueve dinero | MVP |
| `prep-reunion` | Brief pre-reunión (industria, regulación, año fiscal, competidores) | Post-match |
| `objeciones` | Manejo de objeciones en línea durante Propuesta | Post-match |
| `seguimiento` | Detecta inactividad y fuerza próximas acciones (alimenta alarmas y feed) | MVP (versión simple) |

## 8. Workflows

| Workflow | Qué hace | Fase |
|---|---|---|
| `ingesta-skills` | Carga/actualiza el repositorio de conocimiento destilado y el catálogo de soluciones | MVP |
| `ruteo-reunion` | Reunión agendada → back office → brand manager o marca según suscripción | MVP |
| `alarmas-seguimiento` | Cron de inactividad por etapa → notifica asociado y operador | MVP |
| `atribucion-dedup` | Valida unicidad contra lista controlada de cuentas al registrar oportunidad | MVP |
| `comisiones-cierre` | Al pasar a Ganada: calcula comisión según nivel del asociado (4/6/10) | MVP |
| `registro-portal-marca` | Genera y trackea la tarea manual de registro dual | MVP (manual asistido) |

## 9. Fuera del MVP (explícito del cliente)

- Generador de propuestas comercial/económica → fase 2
- Catálogo visible al cliente final → fase 2
- Módulo Insights completo (tendencias/noticias) → después del Match
- Vista de marca completa → tras el core (queda el gancho de datos)
- CRM externo (Pipedrive/Close) → evaluación post-MVP (Cris + Octavio)
- Registro automático en portal de marca → sin API, queda manual

## 10. Gaps del prototipo vs levantamiento (backlog inmediato)

1. **Comisiones**: Dashboard operador aún usa % de marca (`comisionDeOportunidad`); falta el campo `nivel_asociado` (a/b/c) y usarlo en vez del 10% plano del móvil.
2. **Cuestionario de calificación interactivo** con score automático (hoy el score es solo seed).
3. **Vista de marca**: suscripción básica/elevada + brand manager + lead inbound.
4. **Pantallas Clientes y Reportería** (esperadas por el cliente en el PPTX).
5. **Modelo Cliente/Persona/Rol** con detractores (mapa de influencia).
6. **Aprobación semi-manual del match** por el operador.
7. Sincronizar la copia App Builder → repo git (`~/nubatech/app` quedó atrás, nomenclatura vieja).
