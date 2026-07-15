# DESIGN.md — Sistema de diseño Nubatech / Soluzona

**Light tech-minimal** (Vercel / Linear light) para toda la app: back office de Soluzona,
app móvil del trusted advisor y vista de marca. Frío, preciso, de alto contraste. La
jerarquía la da la **estructura** (hairlines, tipografía, mono para datos), no el color ni
las sombras.

> Regla de oro: casi-blanco frío + hairlines de 1px + negro real + **un** acento azul solo
> funcional + **monospace para todo número/dato**. Sin sombras, sin pills, radios chicos.

---

## 1. Color (tokens)

```
/* Canvas y superficies */
--bg          #FFFFFF
--bg-app      #FBFBFC   /* canvas gris frío casi blanco */
--surface     #FFFFFF
--surface-sub #F7F7F8
--surface-hov #F4F4F5

/* Bordes (hairline 1px) */
--border        #EAEAEA
--border-strong #DCDCDE

/* Texto */
--text        #0A0A0A   /* negro real */
--text-dim    #52525B
--text-muted  #71717A
--text-faint  #A1A1AA

/* Acento — azul preciso, SOLO funcional (seleccionado, links, dato clave) */
--accent        #2563EB
--accent-strong #1D4ED8
--accent-bg     #EFF4FF

/* Acción principal — negro, rectángulo (NO azul, NO pill) */
--cta       #0A0A0A
--cta-hover #262626
--cta-text  #FFFFFF

/* Chips neutros */
--chip-bg   #F7F7F8   --chip-text #52525B

/* Semánticos (restringidos, solo estado real) */
--success #16A34A --success-bg #EDF7EF
--warning #D97706 --warning-bg #FBF3E6
--danger  #DC2626 --danger-bg  #FCECEC
--info    #2563EB --info-bg     #EFF4FF
```

Jerarquía de color: **azul** = seleccionado/link/dato clave; **negro** = la única acción
principal por pantalla; **gris** = todo lo demás. Nada de color decorativo, nada de círculos
de color, nada de gradientes.

---

## 2. Tipografía

Dos familias. Grotesca para UI, **monospace para datos** (el sello "tech").

```
--font: "APK Protocol", "Söhne", ui-sans-serif, system-ui, -apple-system, "Inter", sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, "SF Mono", "Menlo", monospace;
```

**Monospace obligatorio en:** cifras (montos, comisiones, precios, rangos USD), scores
(`92/100`), contadores, y cualquier metadata numérica. Alinea a la derecha en tablas/listas.

**Micro-labels:** los encabezados de sección secundarios y labels de KPI van en **MAYÚSCULAS**
10.5–11px con `letter-spacing: 0.05em`, color `--text-muted` (patrón Vercel/Linear).

**Escala:**
| Rol | px | weight | fuente |
|-----|----|--------|--------|
| Valor KPI / número grande | 24–25 | 650 | **mono** |
| H1 pantalla | 20–22 | 650 | sans |
| Título de item | 14–15 | 650 | sans |
| Micro-label (KPI, eyebrow) | 10.5–11 | 600 · UPPER · tracking | sans |
| Body | 13–15 | 400–500 | sans |
| Dato inline (monto, score) | 12–13 | 600 | **mono** |

---

## 3. Espaciado, radios, sombras

```
--space: 4 / 8 / 12 / 16 / 24 / 32 / 48
--radius-xs 4  --radius-sm 5  --radius 6  --radius-lg 8   /* radios CHICOS */
--radius-full 999   /* solo para círculos: puntos de estado, rings */
--shadow    0 1px 1px rgba(10,10,15,.02)   /* casi nula */
--shadow-lg 0 8px 28px rgba(10,10,15,.08)  /* solo modales/overlays */
```

Botones y tarjetas usan radio 6–8, **nunca pills**. La separación entre superficies la da el
**borde hairline**, no la sombra. Whitespace generoso; densidad por estructura, no por apretar.

---

## 4. Iconografía
Íconos de línea, stroke **1.6px**, monocromo `--text-dim`/`--text-muted`. Sin íconos en
círculos de color ni decorativos. La mascota (line art) es el único gráfico expresivo.

---

## 5. Componentes
- **Botón primario (CTA):** rectángulo radio 6, fondo `--cta` (negro), texto blanco 15/600.
  Uno por pantalla. Disabled = `--border-strong`.
- **Botón secundario:** `--surface` + borde `--border`, texto `--text` (o `--accent`).
- **Tarjeta:** `--surface`, borde hairline, radio 8, **sin sombra**; hover = borde `--border-strong`.
- **Tarjeta seleccionable:** seleccionada = fondo `--accent-bg` + borde `--accent`.
- **Chip:** radio 4–5, `--chip-bg`, texto 11/500. Estados usan los `-bg` semánticos.
- **Avatar:** cuadrado radio 6, fondo `--surface-sub`, borde hairline, **iniciales en mono**
  `--text-dim` (no círculo de color).
- **Score ring:** anillo fino (2.5px) con color semántico; **número en mono**, label UPPER.
- **KPI tile:** label UPPER tracking `--text-muted`; **valor en mono** 24/650; borde hairline, sin sombra.
- **Fila de lista:** icono + label izquierda, **dato en mono** a la derecha; separador hairline.
- **Input/textarea:** borde hairline, radio 6, **label visible arriba** (nunca placeholder-como-label); focus borde `--accent`.
- **Marco de teléfono** (app advisor): dispositivo en pantallas grandes; bottom nav con íconos de línea, acento en el activo.

---

## 6. Motion
Transiciones 120–160ms `ease`, solo lo que aclara (selección, hover de borde, aparición de estado).
Loading = spinner fino con acento azul. Nada decorativo.

---

## 7. Estados obligatorios (cada vista)
Loading (spinner + contexto) · Empty (título con calidez + acción primaria) · Error (mensaje + recuperación) · Success (confirmación + próximo paso).

## 8. Accesibilidad
Contraste AA (`--text`/`--text-dim` sobre blanco). Touch targets ≥ 44px. Clickeable se ve
clickeable sin hover. Foco visible con `--accent`.

## 9. AI-slop: qué NO hacer
Sin gradientes morado/índigo/azul-a-morado. Sin grilla de 3 features con ícono-en-círculo.
Sin todo centrado ni bordes de color en tarjetas. Sin emojis de diseño. Sin pills amistosos.
Sin sombras blandas por todos lados. El acento es **un solo azul**; el resto gris + blanco frío.
