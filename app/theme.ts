// ============================================================
// Theme — branding Puente OS (fondo blanco, acento índigo #363090).
// Colores directos (prototipo). CSS inline via React.CSSProperties.
// ============================================================

export const theme = {
  colors: {
    bg:        '#ffffff',
    bgApp:     '#f6f6fa',
    surface:   '#ffffff',
    surfaceAlt:'#f6f6fa',
    surfaceHover: '#f0eef8',

    border:      '#e7e7ef',
    borderStrong:'#d6d6e2',

    text:      '#191933',
    textDim:   '#54546e',
    textMuted: '#8a8aa2',
    textFaint: '#b4b4c6',

    accent:      '#363090', // índigo Puente
    accentLight: '#9f8ec3',
    accentBg:    '#f0eef8',
    accentGlow:  'rgba(54,48,144,0.12)',

    success: '#1f9d55',
    successBg:'#e6f6ec',
    warning: '#c77700',
    warningBg:'#fdf3e3',
    danger:  '#d64545',
    dangerBg:'#fbeceb',
    info:    '#2563eb',
    infoBg:  '#e8f0fe',
    neutral: '#8a8aa2',

    white: '#ffffff',
    black: '#000000',
  },
  font:     "ui-sans-serif, system-ui, -apple-system, 'Inter', sans-serif",
  fontMono: "ui-monospace, 'JetBrains Mono', 'SF Mono', monospace",

  radius:     '10px',
  radiusSm:   '7px',
  radiusXs:   '5px',
  radiusLg:   '14px',
  radiusFull: '999px',

  shadow:   '0 1px 2px rgba(25,25,51,0.04), 0 1px 3px rgba(25,25,51,0.06)',
  shadowMd: '0 4px 12px rgba(25,25,51,0.08)',
  shadowLg: '0 12px 32px rgba(25,25,51,0.12)',

  space: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', xxl: '32px', xxxl: '48px' },
};

// Color por estado del deal (máquina de estados del design doc)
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
