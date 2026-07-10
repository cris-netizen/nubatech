import React from 'react';
import { theme, dealEstadoColor, dealEstadoLabel, comisionEstadoLabel } from '../../theme';
import { DEALS, Deal, DealEstado, vendedorById, vendorById, comisionDeDeal, usdK } from '../../data';
import { Card, Chip, StatusDot, Avatar, IconWhatsapp, IconArrow, IconCheck } from '../shared/ui';

const t = theme.colors;
const COLS: DealEstado[] = ['lead_registrado', 'reunion_agendada', 'calificado_por_vendor', 'cerrado', 'perdido'];
const NEXT: Partial<Record<DealEstado, DealEstado>> = {
  lead_registrado: 'reunion_agendada',
  reunion_agendada: 'calificado_por_vendor',
  calificado_por_vendor: 'cerrado',
};

export default function Pipeline() {
  const [deals, setDeals] = React.useState<Deal[]>(DEALS);
  const avanzar = (id: string) => setDeals(prev => prev.map(d => {
    if (d.id !== id) return d;
    const n = NEXT[d.estado];
    if (!n) return d;
    return { ...d, estado: n, comisionEstado: n === 'cerrado' ? 'confirmada' : d.comisionEstado };
  }));

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, background: t.accentBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.xl }}>
        <IconCheck size={16} color={t.accent} />
        <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>Nubatech (operador) es la autoridad del cierre: solo el operador marca un deal como <b>cerrado</b> y gatilla la comisión, tras verificar con el vendor. WhatsApp captura avances, nunca transiciones de dinero.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS.length}, minmax(210px, 1fr))`, gap: theme.space.md, overflowX: 'auto' }}>
        {COLS.map(col => {
          const items = deals.filter(d => d.estado === col);
          const total = items.reduce((s, d) => s + d.montoEstimado, 0);
          return (
            <div key={col} style={{ minWidth: 210 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: theme.space.sm, paddingBottom: 6, borderBottom: `2px solid ${dealEstadoColor(col)}` }}>
                <StatusDot color={dealEstadoColor(col)} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: t.text }}>{dealEstadoLabel(col)}</span>
                <span style={{ fontSize: 11, color: t.textMuted, marginLeft: 'auto' }}>{items.length}</span>
              </div>
              <div style={{ fontSize: 11, color: t.textMuted, marginBottom: theme.space.sm }}>{usdK(total)}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
                {items.map(d => {
                  const ve = vendedorById(d.vendedorId); const vd = vendorById(d.vendorId);
                  return (
                    <Card key={d.id} style={{ padding: theme.space.md }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 650, color: t.text }}>{d.clienteFinal}</div>
                        {d.origen === 'whatsapp' && <IconWhatsapp size={14} color={t.success} />}
                      </div>
                      <div style={{ fontSize: 11, color: t.textMuted, margin: '3px 0 8px' }}>{ve?.nombre} → {vd?.nombre}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{usdK(d.montoEstimado)}</span>
                        <span style={{ fontSize: 11, color: t.accent, fontWeight: 600 }}>com. {usdK(comisionDeDeal(d))}</span>
                      </div>
                      <div style={{ fontSize: 10.5, color: t.textFaint, lineHeight: 1.4, marginBottom: 8 }}>{d.ultimoAvance}</div>
                      {(d.estado === 'cerrado') && <Chip label={comisionEstadoLabel(d.comisionEstado)} color={t.success} bg={t.successBg} />}
                      {NEXT[d.estado] && (
                        <button onClick={() => avanzar(d.id)} style={{ display: 'flex', alignItems: 'center', gap: 4, width: '100%', justifyContent: 'center', marginTop: 4, background: d.estado === 'calificado_por_vendor' ? t.accent : t.surface, color: d.estado === 'calificado_por_vendor' ? '#fff' : t.accent, border: d.estado === 'calificado_por_vendor' ? 'none' : `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '6px 10px', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>
                          {d.estado === 'calificado_por_vendor' ? 'Marcar cerrado' : `A ${dealEstadoLabel(NEXT[d.estado]!)}`}<IconArrow size={12} color={d.estado === 'calificado_por_vendor' ? '#fff' : t.accent} />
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
