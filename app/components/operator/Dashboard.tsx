import React from 'react';
import { theme, scoreColor } from '../../theme';
import { OPORTUNIDADES, ADVISORS, FEED, advisorById, comisionDeOportunidad, usdK, FeedCard } from '../../data';
import { Card, KpiTile, SectionTitle, StatusDot, Avatar, IconAlert, IconMatch, IconMoney, IconProfile, IconArrow } from '../shared/ui';

const t = theme.colors;
const activa = (e: string) => e !== 'ganada' && e !== 'perdida';

const feedIcon = (tipo: FeedCard['tipo']) => {
  if (tipo === 'seguimiento') return <IconAlert size={16} color={t.warning} />;
  if (tipo === 'match') return <IconMatch size={16} color={t.accent} />;
  if (tipo === 'calificacion') return <IconProfile size={16} color={t.info} />;
  return <IconMoney size={16} color={t.success} />;
};

export default function Dashboard({ onNav }: { onNav: (v: string) => void }) {
  const activas = OPORTUNIDADES.filter(o => activa(o.estado));
  const pipeline = activas.reduce((s, o) => s + o.montoEstimado, 0);
  const comision = activas.reduce((s, o) => s + comisionDeOportunidad(o), 0);
  const advActivos = ADVISORS.filter(a => a.estado === 'activo').length;

  const navFeed = (tipo: FeedCard['tipo']) => tipo === 'match' ? 'match' : tipo === 'calificacion' ? 'match' : tipo === 'incentivo' ? 'marcas' : 'oportunidades';

  return (
    <div>
      <div style={{ display: 'flex', gap: theme.space.md, flexWrap: 'wrap', marginBottom: theme.space.xl }}>
        <KpiTile label="Oportunidades activas" value={String(activas.length)} sub={`${usdK(pipeline)} en pipeline`} />
        <KpiTile label="Comisión advisors (si cierran)" value={usdK(comision)} sub="4% levanta · 6% cierra · 10% end-to-end" color={t.accent} />
        <KpiTile label="Advisors activos" value={String(advActivos)} sub={`${ADVISORS.length - advActivos} en revisión`} />
        <KpiTile label="Ganadas (histórico)" value={String(OPORTUNIDADES.filter(o => o.estado === 'ganada').length)} sub="Este trimestre" color={t.success} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)', gap: theme.space.xl }}>
        <div>
          <SectionTitle>Feed del asistente</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
            {FEED.map(c => (
              <Card key={c.id} hover onClick={() => onNav(navFeed(c.tipo))} style={{ padding: theme.space.lg }}>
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

        <div>
          <SectionTitle action={<span onClick={() => onNav('oportunidades')} style={{ fontSize: 12.5, color: t.accent, fontWeight: 600, cursor: 'pointer' }}>Ver pipeline</span>}>Oportunidades recientes</SectionTitle>
          <Card style={{ padding: theme.space.xs }}>
            {OPORTUNIDADES.slice(0, 6).map((o, i) => {
              const ad = advisorById(o.advisorId);
              return (
                <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, padding: theme.space.md, borderBottom: i < 5 ? `1px solid ${t.border}` : 'none' }}>
                  <Avatar nombre={ad?.nombre ?? '?'} size={30} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: t.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.clienteFinal}</div>
                    <div style={{ fontSize: 11.5, color: t.textMuted }}>{o.ambito}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 650, color: t.text, fontFamily: theme.fontMono }}>{usdK(o.montoEstimado)}</div>
                    <div style={{ fontSize: 10.5, fontWeight: 650, color: scoreColor(o.calificacion.score), fontFamily: theme.fontMono }}>{o.calificacion.score}/100</div>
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
