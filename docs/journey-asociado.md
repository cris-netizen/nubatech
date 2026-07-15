# Extracción: "El Viaje de Ida y Vuelta de un Asociado" (PPTX)

- **Autor:** Mario Barrera (Soluzona)
- **Archivo:** ~/Desktop/ElViajedeIdayVueltadeUnAsociado.pptx (modificado 13-jul-2026)
- **Branding:** logo Soluzona — navy oscuro + cian (#~00B8D9 aprox), fondo espacial azul/morado

## Funnel (slide 2-3): Prospección → Calificación → Maduración → Propuesta → Negociación y Cierre

| Etapa | Descripción |
|---|---|
| Prospección (*) | Se identifica al cliente y se busca la manera de contactarlo |
| Calificación | Se contacta al cliente, se identifica necesidad/dolor + info para Scoring |
| Maduración | Actividades para mover la fase adelante (cliente y asociado) — repetitivo si se requiere |
| Propuesta | Propuesta comercial y económica competitiva en función del dolor de Calificación |
| Negociación y Cierre | Ajustes de alcance/precio, firma, reunión de cierre interna → hand-off a Delivery |

## Detalle por etapa (acciones + registro CRM + IA)

### 1. Prospección
- **Identificar cliente**: nombre empresa, nombre cliente, datos de contacto → CRM: inscripción, Estado=Prospecto
- **Agendar 1ra reunión**: contactar para coordinar → CRM: fecha reunión + tipo (virtual/presencial)
- **Preparación de reunión** → **AGENTE IA #1: Preparación de la reunión**
  - Rubro / industria / competidores
  - Dolores/necesidades de industria
  - Regulaciones pertinentes
  - Presupuesto de inversión
  - Fecha de inicio año fiscal
  - Resultados económicos anteriores

### 2. Calificación
- **Discovery en 1ra reunión**: escuchar necesidad/dolor → CRM: registro de minuta
- **Preguntas clave** (cuestionario go/no-go de Mario — ver docs/cuestionario-calificacion.md):
  - ¿Existe presupuesto? ¿Cuánto?
  - ¿El interlocutor es decisor? Si no, ¿quién?
  - ¿Hay urgencia? ¿Qué plazo se maneja?
  - ¿Qué pasa si no se efectúa la compra?
  - ¿Quién decide/aprueba la compra?
  - → CRM: **puntaje automático en función de respuestas** + registrar respuestas
- **Evaluación / identificar solución** → **AGENTE IA #2 (Asistente): Solución que hace FIT**
  - Otras soluciones alternativas ponderadas
  - Beneficios de la solución
  - Referencias
  - Plazos de implementación
  - Standards
  - → CRM: Estado=Calificado/Descartado; **crear oportunidad en Portal Marca / Soluzona**; actualizar ponderación

### 3. Maduración (repetitivo)
- **Programar reunión para presentar solución**: identificar interlocutores cliente, coordinar cliente + preventas, agendar → CRM: fecha+tipo, interlocutores, presentación en la oppty
- **Presentación de solución**: identificar detractores, entender feedback, próximos pasos → CRM: minuta, feedback, marcar detractores
- **Seguimiento post-reunión**: **generar alarmas** para interacción de próximos pasos, seguimiento para feedback, proponer llamada de referencia → CRM: registrar interacciones de seguimiento

### 4. Propuesta
- **Elaborar propuesta comercial**: relevar datos para cotizar, doc detallado + precio → CRM: Estado=Propuesta Enviada, registrar propuesta + fecha, **asignar ARR/Deal**
- **Presentación de solución**: agendar, presentar orientado a fortalezas, plazos, manejar objeciones, feedback, próximos pasos → CRM: fecha + interlocutores, feedback, próximos pasos
  - → **AGENTE IA #3: Manejo de objeciones en línea**

### 5. Negociación y Cierre
- **Negociación de términos**: descuentos finales, actualizar doc propuesta, condiciones de pago, garantías → CRM: ajustar ARR/Deal, propuesta actualizada
- **Aprobaciones**: aprobación legal, firma cliente, PO/contrato → CRM: Estado=Ganado/Perdido + fecha
- **Entrega a Delivery**: explicar oferta con énfasis en plazos, informar acuerdos de cierre → CRM: fecha de entrega a Delivery

## Pantallas / interfaces esperadas (slide 9 — vista del Asociado)
1. Oportunidades
2. Soluciones
3. Marcas
4. Clientes
5. Reportería

## Lecturas clave para el diseño
- El CRM es la columna vertebral en TODAS las etapas (registro forzado por acción, no al final)
- 3 puntos de IA explícitos: (1) preparación de reunión [módulo Insights], (2) match de solución FIT [módulo Match], (3) manejo de objeciones en línea [nuevo — no estaba en el design doc v2]
- El scoring go/no-go se calcula AUTOMÁTICO desde las respuestas del cuestionario
- Registro dual confirmado: "Crear Oportunidad en Portal Marca / Soluzona" es un paso del funnel (etapa Calificación, al pasar a Calificado)
- "Ida y vuelta": el funnel termina con hand-off a Delivery y reunión de cierre interna
- Concepto de **ARR/Deal** como campo desde Propuesta
- **Detractores** se marcan en el CRM (alimenta el mapa de influencia Cliente/Persona/Rol)
- Nomenclatura del cliente: "Asociado" (= advisor/trusted advisor)
