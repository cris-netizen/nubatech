// ============================================================
// Theme — Light tech-minimal (Vercel/Linear light). Ver DESIGN.md.
// Frío casi-blanco, hairlines, radios chicos, mono para datos,
// sin sombras, CTA negro rectangular. Jerarquía por estructura.
// ============================================================

export const theme = {
  colors: {
    bg:        '#ffffff',
    bgApp:     '#fbfbfc',   // canvas gris frío casi blanco
    surface:   '#ffffff',
    surfaceAlt:'#f7f7f8',   // panel interior / subtle
    surfaceHover: '#f4f4f5',

    border:      '#eaeaea',  // hairline 1px
    borderStrong:'#dcdcde',

    text:      '#0a0a0a',    // negro real
    textDim:   '#52525b',
    textMuted: '#71717a',
    textFaint: '#a1a1aa',

    accent:      '#2563eb',  // azul preciso, solo funcional
    accentStrong:'#1d4ed8',
    accentLight: '#93b4f5',
    accentBg:    '#eff4ff',
    accentGlow:  'rgba(37,99,235,0.10)',

    cta:       '#0a0a0a',    // acción principal: negro rectangular
    ctaHover:  '#262626',
    ctaText:   '#ffffff',

    success: '#16a34a', successBg: '#edf7ef',
    warning: '#d97706', warningBg: '#fbf3e6',
    danger:  '#dc2626', dangerBg:  '#fcecec',
    info:    '#2563eb', infoBg:    '#eff4ff',
    neutral: '#a1a1aa',

    white: '#ffffff',
    black: '#000000',
  },
  font:     "'APK Protocol', 'Söhne', ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif",
  fontMono: "'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace",

  // radios chicos — nada de pills salvo puntos/rings circulares
  radius:     '6px',
  radiusSm:   '5px',
  radiusXs:   '4px',
  radiusLg:   '8px',
  radiusFull: '999px',

  // sombras casi nulas — la estructura la dan los bordes
  shadow:   '0 1px 1px rgba(10,10,15,0.02)',
  shadowMd: '0 2px 6px rgba(10,10,15,0.04)',
  shadowLg: '0 8px 28px rgba(10,10,15,0.08)',

  space: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', xxl: '32px', xxxl: '48px' },
};

export const dealEstadoColor = (e: string) => {
  switch (e) {
    case 'lead_registrado':      return theme.colors.neutral;
    case 'reunion_agendada':     return theme.colors.info;
    case 'calificado_por_vendor':return theme.colors.accent;
    case 'cerrado':              return theme.colors.success;
    case 'perdido':              return theme.colors.danger;
    default:                     return theme.colors.neutral;
  }
};

export const dealEstadoLabel = (e: string) => {
  switch (e) {
    case 'lead_registrado':      return 'Lead registrado';
    case 'reunion_agendada':     return 'Reunión agendada';
    case 'calificado_por_vendor':return 'Calificado';
    case 'cerrado':              return 'Cerrado';
    case 'perdido':              return 'Perdido';
    default:                     return e;
  }
};

export const comisionEstadoLabel = (e: string) => {
  switch (e) {
    case 'pendiente':           return 'Pendiente';
    case 'confirmada':          return 'Confirmada';
    case 'cobrada_al_vendor':   return 'Cobrada al vendor';
    case 'pagada_al_vendedor':  return 'Pagada al vendedor';
    default:                    return e;
  }
};

export const scoreColor = (s: number) => {
  if (s >= 80) return theme.colors.success;
  if (s >= 60) return theme.colors.accent;
  if (s >= 40) return theme.colors.warning;
  return theme.colors.danger;
};
