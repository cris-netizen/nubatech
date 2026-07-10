import React from 'react';
import { theme, scoreColor } from '../../theme';

const t = theme.colors;

// ---------- Iconos SVG inline (sin document.*) ----------
type IconProps = { size?: number; color?: string };
const svg = (path: React.ReactNode) => ({ size = 18, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{path}</svg>
);
export const IconDashboard = svg(<><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>);
export const IconUsers = svg(<><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 6.2a3 3 0 0 1 0 5.6"/><path d="M17.5 20a5 5 0 0 0-2.5-4.3"/></>);
export const IconBuilding = svg(<><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/></>);
export const IconMatch = svg(<><circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/><path d="M10 12h4"/></>);
export const IconPipeline = svg(<><path d="M4 6h16M4 12h10M4 18h6"/></>);
export const IconChat = svg(<><path d="M4 5h16v11H9l-4 3.5V16H4z"/></>);
export const IconLead = svg(<><path d="M12 4v16M4 12h16"/></>);
export const IconProfile = svg(<><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></>);
export const IconMoney = svg(<><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></>);
export const IconWhatsapp = svg(<><path d="M4 20l1.4-4A8 8 0 1 1 9 19.2z"/><path d="M9 10c0 3 2 5 5 5"/></>);
export const IconCheck = svg(<path d="M5 12l4.5 4.5L19 7"/>);
export const IconAlert = svg(<><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.5v.5"/></>);
export const IconArrow = svg(<path d="M7 5l7 7-7 7"/>);
export const IconClock = svg(<><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></>);

// ---------- Wordmark ----------
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round"><path d="M5 18V7M5 7h7a4 4 0 0 1 0 8H5"/></svg>
      </div>
      {!compact && (
        <div style={{ lineHeight: 1.1 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: t.text, letterSpacing: '-0.01em' }}>Nubatech</div>
          <div style={{ fontSize: 10.5, color: t.textMuted, letterSpacing: '0.02em' }}>powered by Puente OS</div>
        </div>
      )}
    </div>
  );
}

// ---------- Primitivos ----------
export function Card({ children, style, onClick, hover }: { children: React.ReactNode; style?: React.CSSProperties; onClick?: () => void; hover?: boolean }) {
  const [h, setH] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: t.surface, border: `1px solid ${h ? t.borderStrong : t.border}`,
        borderRadius: theme.radius, boxShadow: h ? theme.shadowMd : theme.shadow,
        transition: 'all .15s ease', cursor: onClick ? 'pointer' : 'default', ...style,
      }}
    >{children}</div>
  );
}

export function Chip({ label, color, bg }: { label: string; color?: string; bg?: string }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 600,
      color: color ?? t.textDim, background: bg ?? t.surfaceAlt, border: `1px solid ${t.border}`,
      padding: '3px 9px', borderRadius: theme.radiusFull, whiteSpace: 'nowrap',
    }}>{label}</span>
  );
}

export function StatusDot({ color }: { color: string }) {
  return <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, display: 'inline-block', flexShrink: 0 }} />;
}

export function ScoreRing({ value, size = 44, label }: { value: number; size?: number; label?: string }) {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - value / 100);
  const col = scoreColor(value);
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={t.border} strokeWidth={3.5} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth={3.5} strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: size > 40 ? 13 : 11, fontWeight: 700, color: col }}>{value}</span>
        {label && <span style={{ fontSize: 7.5, color: t.textMuted, marginTop: -1 }}>{label}</span>}
      </div>
    </div>
  );
}

export function Bar({ value, color }: { value: number; color?: string }) {
  return (
    <div style={{ height: 6, borderRadius: 3, background: t.surfaceAlt, overflow: 'hidden', width: '100%' }}>
      <div style={{ height: '100%', width: `${Math.min(100, value)}%`, background: color ?? t.accent, borderRadius: 3 }} />
    </div>
  );
}

export function Avatar({ nombre, size = 34 }: { nombre: string; size?: number }) {
  const initials = nombre.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: t.accentBg, color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.36, flexShrink: 0 }}>{initials}</div>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.space.md }}>
      <h2 style={{ fontSize: 15, fontWeight: 700, color: t.text, margin: 0, letterSpacing: '-0.01em' }}>{children}</h2>
      {action}
    </div>
  );
}

export function KpiTile({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <Card style={{ padding: theme.space.lg, flex: 1, minWidth: 150 }}>
      <div style={{ fontSize: 11.5, color: t.textMuted, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 750, color: color ?? t.text, letterSpacing: '-0.02em' }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: t.textDim, marginTop: 4 }}>{sub}</div>}
    </Card>
  );
}
