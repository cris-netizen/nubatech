import React from 'react';
import { theme, scoreColor } from '../../theme';
import { OPORTUNIDADES, Oportunidad, FunnelEstado, advisorById, usdK, comisionDeOportunidad, NIVEL_LABEL, nivelPct } from '../../data';
import { Card, Chip, StatusDot, IconWhatsapp, IconArrow, IconAlert } from '../shared/ui';

const t = theme.colors;

const COLS: { id: FunnelEstado; label: string; color: string }[] = [
  { id: 'prospeccion', label: 'Prospección', color: t.neutral },
  { id: 'calificacion', label: 'Calificación', color: t.info },
  { id: 'maduracion', label: 'Maduración', color: t.accentLight },
  { id: 'propuesta', label: 'Propuesta', color: t.accent },
  { id: 'negociacion', label: 'Negociación', color: t.warning },
  { id: 'ganada', label: 'Ganada', color: t.success },
];
const NEXT: Partial<Record<FunnelEstado, FunnelEstado>> = {
  prospeccion: 'calificacion', calificacion: 'maduracion', maduracion: 'propuesta', propuesta: 'negociacion', negociacion: 'ganada',
};

export default function Oportunidades() {
  const [ops, setOps] = React.useState<Oportunidad[]>(OPORTUNIDADES);
  const avanzar = (id: string) => setOps(prev => prev.map(o => o.id === id && NEXT[o.estado] ? { ...o, estado: NEXT[o.estado]! } : o));

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, background: t.accentBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.xl }}>
        <IconAlert size={16} color={t.accent} />
        <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>El CRM no solo registra: fuerza el seguimiento. Las oportunidades sin próxima actividad se marcan en rojo. Soluzona avanza el funnel tras validar cada etapa.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS.length}, minmax(200px, 1fr))`, gap: theme.space.md, overflowX: 'auto' }}>
        {COLS.map(col => {
          const items = ops.filter(o => o.estado === col.id);
          const total = items.reduce((s, o) => s + o.montoEstimado, 0);
          return (
            <div key={col.id} style={{ minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: theme.space.sm, paddingBottom: 6, borderBottom: `2px solid ${col.color}` }}>
                <StatusDot color={col.color} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: t.text }}>{col.label}</span>
                <span style={{ fontSize: 11, color: t.textMuted, marginLeft: 'auto' }}>{items.length}</span>
              </div>
              <div style={{ fontSize: 11, color: t.textMuted, marginBottom: theme.space.sm }}>{usdK(total)}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
                {items.map(o => {
                  const ad = advisorById(o.advisorId);
                  const sinActividad = !o.proximaActividad && o.estado !== 'ganada';
                  return (
                    <Card key={o.id} style={{ padding: theme.space.md, borderColor: sinActividad ? t.danger : undefined }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 650, color: t.text }}>{o.clienteFinal}</div>
                        {o.origen === 'whatsapp' && <IconWhatsapp size={14} color={t.success} />}
                      </div>
                      <div style={{ fontSize: 11, color: t.textMuted, margin: '3px 0 7px' }}>{ad?.nombre} · {o.ambito}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{usdK(o.montoEstimado)}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: scoreColor(o.calificacion.score) }}>{o.calificacion.score}/100</span>
                      </div>
                      <div style={{ fontSize: 10.5, color: t.textMuted, marginBottom: 7 }} title={NIVEL_LABEL[o.nivelAsociado]}>Advisor {nivelPct(o.nivelAsociado)} · {usdK(comisionDeOportunidad(o))} si cierra</div>
                      {o.proximaActividad ? (
                        <div style={{ fontSize: 10.5, color: t.textDim, lineHeight: 1.4, marginBottom: 8 }}>→ {o.proximaActividad}</div>
                      ) : o.estado !== 'ganada' ? (
                        <div style={{ display: 'flex', gap: 5, alignItems: 'center', fontSize: 10.5, color: t.danger, fontWeight: 600, marginBottom: 8 }}><IconAlert size={12} color={t.danger} /> Sin próxima actividad</div>
                      ) : null}
                      {NEXT[o.estado] && (
                        <button onClick={() => avanzar(o.id)} style={{ display: 'flex', alignItems: 'center', gap: 4, width: '100%', justifyContent: 'center', background: o.estado === 'negociacion' ? t.cta : t.surface, color: o.estado === 'negociacion' ? '#fff' : t.accent, border: o.estado === 'negociacion' ? 'none' : `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '6px 10px', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>
                          {o.estado === 'negociacion' ? 'Marcar ganada' : 'Avanzar'}<IconArrow size={12} color={o.estado === 'negociacion' ? '#fff' : t.accent} />
                        </button>
                      )}
                    </Card>
                  );
                })}
                {!items.length && <div style={{ fontSize: 11.5, color: t.textFaint, padding: theme.space.md, textAlign: 'center' }}>—</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
