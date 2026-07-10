import React from 'react';
import { theme, dealEstadoColor, dealEstadoLabel } from '../../theme';
import { DEALS, VENDEDORES, FEED, vendedorById, vendorById, comisionDeDeal, usdK, FeedCard } from '../../data';
import { Card, Chip, KpiTile, SectionTitle, StatusDot, Avatar, IconAlert, IconMatch, IconMoney, IconProfile, IconArrow } from '../shared/ui';

const t = theme.colors;

const feedIcon = (tipo: FeedCard['tipo']) => {
  const p = { size: 16, color: t.accent };
  if (tipo === 'alerta') return <IconAlert {...p} color={t.warning} />;
  if (tipo === 'match') return <IconMatch {...p} />;
  if (tipo === 'comision') return <IconMoney {...p} color={t.success} />;
  return <IconProfile {...p} color={t.info} />;
};

export default function Dashboard({ onNav }: { onNav: (v: string) => void }) {
  const activos = DEALS.filter(d => d.estado !== 'cerrado' && d.estado !== 'perdido');
  const pipeline = activos.reduce((s, d) => s + d.montoEstimado, 0);
  const comisionPotencial = activos.reduce((s, d) => s + comisionDeDeal(d), 0);
  const cobradas = DEALS.filter(d => d.comisionEstado === 'pagada_al_vendedor' || d.comisionEstado === 'cobrada_al_vendor').reduce((s, d) => s + comisionDeDeal(d), 0);
  const vendActivos = VENDEDORES.filter(v => v.estado === 'activo').length;

  return (
    <div>
      <div style={{ display: 'flex', gap: theme.space.md, flexWrap: 'wrap', marginBottom: theme.space.xl }}>
        <KpiTile label="Oportunidades activas" value={String(activos.length)} sub={`${usdK(pipeline)} en pipeline`} />
        <KpiTile label="Comisiones potenciales" value={usdK(comisionPotencial)} sub="Sobre deals activos" color={t.accent} />
        <KpiTile label="Comisiones cobradas" value={usdK(cobradas)} sub="Cerradas y cobradas" color={t.success} />
        <KpiTile label="Vendedores activos" value={String(vendActivos)} sub={`${VENDEDORES.length - vendActivos} en revisión`} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)', gap: theme.space.xl }}>
        {/* Feed proactivo */}
        <div>
          <SectionTitle>Feed del asistente</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
            {FEED.map(c => (
              <Card key={c.id} hover onClick={() => onNav(c.tipo === 'comision' ? 'pipeline' : c.tipo === 'match' ? 'matching' : c.tipo === 'perfilado' ? 'vendedores' : 'pipeline')} style={{ padding: theme.space.lg }}>
                <div style={{ display: 'flex', gap: theme.space.md }}>
                  <div style={{ width: 34, height: 34, borderRadius: 8, background: t.surfaceAlt, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{feedIcon(c.tipo)}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 650, color: t.text, marginBottom: 3 }}>{c.titulo}</div>
                    <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.45 }}>{c.detalle}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8, fontSize: 12, fontWeight: 600, color: t.accent }}>{c.cta}<IconArrow size={13} color={t.accent} /></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Deals recientes */}
        <div>
          <SectionTitle action={<span onClick={() => onNav('pipeline')} style={{ fontSize: 12.5, color: t.accent, fontWeight: 600, cursor: 'pointer' }}>Ver pipeline</span>}>Deals recientes</SectionTitle>
          <Card style={{ padding: theme.space.xs }}>
            {DEALS.slice(0, 6).map((d, i) => {
              const ve = vendedorById(d.vendedorId); const vd = vendorById(d.vendorId);
              return (
                <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, padding: theme.space.md, borderBottom: i < 5 ? `1px solid ${t.border}` : 'none' }}>
                  <Avatar nombre={ve?.nombre ?? '?'} size={30} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: t.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.clienteFinal}</div>
                    <div style={{ fontSize: 11.5, color: t.textMuted }}>{ve?.nombre} → {vd?.nombre}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{usdK(d.montoEstimado)}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginTop: 2 }}>
                      <StatusDot color={dealEstadoColor(d.estado)} />
                      <span style={{ fontSize: 10.5, color: t.textDim }}>{dealEstadoLabel(d.estado)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </div>
  );
}
