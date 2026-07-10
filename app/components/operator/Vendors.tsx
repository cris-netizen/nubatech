import React from 'react';
import { theme } from '../../theme';
import { VENDORS, DEALS, comisionDeDeal, usdK } from '../../data';
import { Card, Chip, SectionTitle, IconBuilding } from '../shared/ui';

const t = theme.colors;

export default function Vendors() {
  return (
    <div>
      <SectionTitle>Vendors ({VENDORS.length})</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: theme.space.md }}>
        {VENDORS.map(vd => {
          const deals = DEALS.filter(d => d.vendorId === vd.id);
          const activos = deals.filter(d => d.estado !== 'cerrado' && d.estado !== 'perdido');
          const comisionAcum = deals.filter(d => d.estado === 'cerrado').reduce((s, d) => s + comisionDeDeal(d), 0);
          return (
            <Card key={vd.id} hover style={{ padding: theme.space.xl }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, marginBottom: theme.space.md }}>
                <div style={{ width: 40, height: 40, borderRadius: 9, background: t.accentBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><IconBuilding size={20} color={t.accent} /></div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{vd.nombre}</div>
                  <div style={{ fontSize: 11.5, color: t.textMuted }}>Comisión {vd.comisionPct}% · {usdK(vd.ticketMin)}–{usdK(vd.ticketMax)}</div>
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.45, marginBottom: theme.space.md }}>{vd.descripcion}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, marginBottom: 5 }}>Productos</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: theme.space.md }}>{vd.productos.map(p => <Chip key={p} label={p} />)}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, marginBottom: 5 }}>Verticales objetivo</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: theme.space.md }}>{vd.verticalesObjetivo.map(x => <Chip key={x} label={x} color={t.accent} bg={t.accentBg} />)}</div>
              <div style={{ display: 'flex', gap: theme.space.lg, borderTop: `1px solid ${t.border}`, paddingTop: theme.space.md }}>
                <div><div style={{ fontSize: 17, fontWeight: 750, color: t.text }}>{activos.length}</div><div style={{ fontSize: 10.5, color: t.textMuted }}>oportunidades</div></div>
                <div><div style={{ fontSize: 17, fontWeight: 750, color: t.success }}>{usdK(comisionAcum)}</div><div style={{ fontSize: 10.5, color: t.textMuted }}>comisión generada</div></div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
