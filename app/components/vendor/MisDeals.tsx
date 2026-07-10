import React from 'react';
import { theme, dealEstadoColor, dealEstadoLabel, comisionEstadoLabel } from '../../theme';
import { DEALS, VENDEDOR_ACTUAL, vendorById, comisionDeDeal, usdK } from '../../data';
import { Card, Chip, StatusDot, KpiTile, SectionTitle, IconWhatsapp } from '../shared/ui';

const t = theme.colors;

export default function MisDeals() {
  const deals = DEALS.filter(d => d.vendedorId === VENDEDOR_ACTUAL);
  const activos = deals.filter(d => d.estado !== 'cerrado' && d.estado !== 'perdido');
  const potencial = activos.reduce((s, d) => s + comisionDeDeal(d), 0);
  const recibida = deals.filter(d => d.comisionEstado === 'pagada_al_vendedor').reduce((s, d) => s + comisionDeDeal(d), 0);
  const porCobrar = deals.filter(d => d.estado === 'cerrado' && d.comisionEstado !== 'pagada_al_vendedor').reduce((s, d) => s + comisionDeDeal(d), 0);

  return (
    <div>
      <div style={{ display: 'flex', gap: theme.space.md, flexWrap: 'wrap', marginBottom: theme.space.xl }}>
        <KpiTile label="Comisión potencial" value={usdK(potencial)} sub={`${activos.length} deals activos`} color={t.accent} />
        <KpiTile label="Comisión por cobrar" value={usdK(porCobrar)} sub="Deals cerrados" color={t.warning} />
        <KpiTile label="Comisión recibida" value={usdK(recibida)} sub="Pagada" color={t.success} />
      </div>

      <SectionTitle>Mis deals</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
        {deals.map(d => {
          const vd = vendorById(d.vendorId);
          return (
            <Card key={d.id} style={{ padding: theme.space.lg }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 650, color: t.text }}>{d.clienteFinal}</span>
                    {d.origen === 'whatsapp' && <IconWhatsapp size={14} color={t.success} />}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{vd?.nombre} · {d.vertical}</div>
                  <div style={{ fontSize: 11.5, color: t.textFaint, marginTop: 5, lineHeight: 1.4 }}>{d.ultimoAvance}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{usdK(d.montoEstimado)}</div>
                  <div style={{ fontSize: 12, color: t.accent, fontWeight: 600 }}>comisión {usdK(comisionDeDeal(d))}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginTop: 6 }}>
                    <StatusDot color={dealEstadoColor(d.estado)} />
                    <span style={{ fontSize: 11, color: t.textDim }}>{dealEstadoLabel(d.estado)}</span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
