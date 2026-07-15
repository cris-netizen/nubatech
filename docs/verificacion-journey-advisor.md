# Verificación: app del Trusted Advisor vs journey de Mario Barrera

**Fecha:** 13-jul-2026 · **Contra:** levantamiento entrevista Mario (6 etapas, `soluzona-levantamientos-detalle.md` §1)
**Objeto:** prototipo `nubatech-mvp` — vista Advisor (móvil), 9 pantallas: inicio, buscando, reco, solucion, agendar, agendado, ops, avance, perfil.

> ✅ **ACTUALIZACIÓN (13-jul, misma tarde):** todas las brechas de este informe fueron
> **implementadas como mock navegable** y desplegadas (decisión de Cris: "es netamente para ver
> el viaje, después agregamos las funcionalidades agénticas"). La app quedó con 16 pantallas:
> registrar prospecto (estado Prospecto + correo/teléfono), **brief de reunión (IA #1 simulada)**,
> agendar con tipo/lugar/participantes, **cuestionario go/no-go interactivo con score automático
> 0-100 y bandas** (mueve la etapa del funnel), aviso de duplicado + tarea de registro en portal
> de marca, referencias en el detalle de solución, etapa del funnel en Mis oportunidades,
> **detractores/facilitadores** en el avance y **manejo de objeciones en línea (IA #3 simulada)**.
> Los agentes reales (skills + Agent Builder) son el siguiente paso. El análisis de brechas
> original se conserva abajo como registro.

Leyenda: ✅ cumple · 🔶 parcial · ⬜ no existe

## Veredicto por etapa

| # | Etapa (Mario) | Estado | Detalle |
|---|---|---|---|
| 1 | **Prospección** | 🔶 | Ver 1a-1c |
| 2 | **Calificación** | 🔶 | Discovery ✅, evaluación de solución ✅, **cuestionario go/no-go ⬜** |
| 3 | **Maduración** | 🔶 | Avances ✅, **objeciones en línea ⬜**, detractores ⬜ |
| 4 | **Propuesta** | ✅* | Fuera del alcance del advisor en el MVP (la arma Soluzona); generador de propuestas excluido explícitamente |
| 5 | **Negociación y cierre** | ✅* | Vive en el back office (pipeline del operador); el advisor ve su comisión si cierra ✅ |
| 6 | **Entrega a delivery** | ⬜ | No modelada en ninguna vista (el funnel termina en "Ganada") — menor para el MVP |

## Detalle de brechas

### 1a. Identificación del cliente / alta de prospecto — 🔶
- **El flujo actual parte del dolor** ("¿Qué necesita tu cliente?"), que en el journey real es discovery de Calificación. En Prospección el asociado identifica al cliente **sin saber aún si hay negocio** y debe quedar como lead con estado "prospecto", con registro de quién lo identificó.
- Faltan datos requeridos: **correo y teléfono** del contacto (hoy solo cliente + persona al agendar).
- No existe pantalla "registrar prospecto" separada de "buscar solución".

### 1b. Agendamiento de la 1ª reunión — 🔶
- Hoy: cliente, persona de contacto, fecha tentativa, nivel de acompañamiento ✅.
- Faltan: **tipo de reunión (virtual/presencial), lugar/dónde, participantes**.

### 1c. Preparación de la reunión (Agente IA #1) — ⬜ **BRECHA CRÍTICA**
- **Mario lo definió como EL diferenciador central de lo que Soluzona le pide a Puente**, y no existe en la app del advisor.
- Debe entregar en minutos: rubro/industria/competidores, dolores de la industria, regulación vigente y por entrar (ej. Ley 21.719) + qué soluciones la resuelven, inversión anual en tecnología, inicio del año fiscal, salud financiera.
- Los skills ya existen precargados en una suscripción cloud del equipo — hay que traerlos a la app.
- Nota: el chat Asistente AI existe solo en el back office del operador, no en el móvil del advisor.

### 2a. Cuestionario de calificación go/no-go — ⬜ **BRECHA CRÍTICA**
- Las 7 preguntas de Mario con **score automático sobre 100** no están como flujo interactivo en ninguna vista (el score existe solo como dato seed). El diseño ya está listo en `cuestionario-calificacion.md`.
- Tampoco existe la decisión explícita ir/no-ir (Calificado/Descartado) desde el móvil.

### 2b. Evaluación de solución (Agente IA #2) — ✅ con 1 falta
- Ranking con score y porqué ✅, fortalezas/debilidades ✅, plazos ✅, gama por presupuesto ✅.
- **Faltan las referencias** ("LatAm compra por referencia: ¿quién lo tiene? ¿dónde se vendió?"). El dato existe en el modelo (`referencias[]`) pero **no se muestra** en el detalle de la solución.

### 2c. Registro en portal de la marca + atribución — ⬜
- La tarea administrativa pendiente ("visible hasta que alguien la ejecute y la marque como realizada") no está modelada en ninguna vista.
- No hay validación de **oportunidad duplicada** al registrar (regla "el primero que registra tiene prioridad"). Gap ya conocido del eng review.

### 3a. Maduración — 🔶
- Registrar avance por texto/audio ✅; actualiza la próxima actividad ✅.
- Faltan: marcar **detractores y facilitadores**, registro estructurado de feedback por interacción, y **alarmas** de seguimiento hacia el advisor (hoy el feed vive solo en el dashboard del operador).
- La app móvil **no muestra la etapa del funnel** de cada oportunidad (el advisor no sabe si está en calificación o propuesta).

### 3b. Manejo de objeciones en línea (Agente IA #3) — ⬜ **BRECHA CRÍTICA**
- "La persona escribe la objeción en lenguaje natural y el agente le entrega posibles salidas" — no existe en ninguna vista.

### Transversal ✅ — lo que SÍ cumple
- Match dolor→solución con captura por texto/audio (el corazón del journey) ✅
- Los 3 perfiles de asociado según profundidad (4%/6%/10%, elección propia) ✅
- Material comercial (video/demo) + compartir por WhatsApp ✅
- Ruteo según suscripción de la marca ✅
- Comisión visible por oportunidad ✅
- Red de confianza cargable (personas, no empresas) ✅
- Autoatención del vendedor (sin preventa) ✅ en espíritu

## Priorización sugerida (para el próximo ciclo corto con Charles)

1. **Preparación de reunión (IA #1)** — pantalla "Prepárame la reunión" en el móvil. Es el diferenciador declarado; su ausencia es lo primero que Mario va a notar.
2. **Cuestionario go/no-go interactivo** con score automático — el diseño ya existe.
3. **Objeciones en línea (IA #3)** — puede ser el mismo chat del asistente, expuesto en el móvil.
4. Quick wins: mostrar **referencias** en el detalle de solución, **etapa del funnel** en "Mis oportunidades", campos de contacto (correo/teléfono) y tipo de reunión al agendar.
5. Alta de prospecto separada del match (estado "prospecto") + tarea de registro en portal de marca.
