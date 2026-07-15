import React from 'react';
import { theme, scoreColor } from '../../theme';
import { ADVISORS, OPORTUNIDADES, Advisor } from '../../data';
import { Card, Chip, ScoreRing, Bar, Avatar, SectionTitle, IconAlert } from '../shared/ui';

const t = theme.colors;
const estadoChip = (e: Advisor['estado']) => e === 'activo'
  ? <Chip label="Activo" color={t.success} bg={t.successBg} />
  : <Chip label="En revisión" color={t.warning} bg={t.warningBg} />;

export default function Advisors() {
  const [sel, setSel] = React.useState<Advisor>(ADVISORS[0]);
  const ops = OPORTUNIDADES.filter(o => o.advisorId === sel.id);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: theme.space.xl, alignItems: 'start' }}>
      <div>
        <SectionTitle>Advisors ({ADVISORS.length})</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
          {ADVISORS.map(a => (
            <Card key={a.id} hover onClick={() => setSel(a)} style={{ padding: theme.space.lg, borderColor: sel.id === a.id ? t.accent : undefined, borderWidth: sel.id === a.id ? 1.5 : 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md }}>
                <Avatar nombre={a.nombre} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 650, color: t.text }}>{a.nombre}</span>
                    {estadoChip(a.estado)}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{a.titulo}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 7, flexWrap: 'wrap' }}>{a.ambitos.map(x => <Chip key={x} label={x} />)}</div>
                </div>
                <ScoreRing value={a.rankingScore} label="ranking" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card style={{ padding: theme.space.xl, position: 'sticky', top: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, marginBottom: theme.space.lg }}>
          <Avatar nombre={sel.nombre} size={48} />
          <div><div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>{sel.nombre}</div><div style={{ fontSize: 12, color: t.textMuted }}>{sel.ciudad}</div></div>
        </div>
        <div style={{ marginBottom: theme.space.lg }}>{estadoChip(sel.estado)}</div>

        {sel.estado === 'revision' && (
          <div style={{ display: 'flex', gap: 8, background: t.warningBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.lg }}>
            <IconAlert size={16} color={t.warning} />
            <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.4 }}>Advisor en incorporación: aún sin red ni ámbitos verificados. Requiere validación de Soluzona.</div>
          </div>
        )}

        <div style={{ marginBottom: theme.space.lg }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Ranking (gamificación)</span><span style={{ fontWeight: 700, color: scoreColor(sel.rankingScore) }}>{sel.rankingScore}/100</span></div>
          <Bar value={sel.rankingScore} color={scoreColor(sel.rankingScore)} />
        </div>

        <div style={{ display: 'flex', gap: theme.space.lg, marginBottom: theme.space.lg }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 20, fontWeight: 750, color: t.text }}>{sel.oportunidadesAbiertas}</div><div style={{ fontSize: 11, color: t.textMuted }}>oportunidades</div></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 20, fontWeight: 750, color: t.text }}>{sel.negociosCerrados}</div><div style={{ fontSize: 11, color: t.textMuted }}>cerrados</div></div>
        </div>

        <div style={{ fontSize: 11.5, fontWeight: 600, color: t.textDim, marginBottom: 6 }}>Ámbitos que califica</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: theme.space.lg }}>{sel.ambitos.map(x => <Chip key={x} label={x} color={t.accent} bg={t.accentBg} />)}</div>
        {sel.red.length > 0 && (<>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: t.textDim, marginBottom: 6 }}>Red (relaciones de confianza)</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{sel.red.map(r => <Chip key={r} label={r} />)}</div>
        </>)}
      </Card>
    </div>
  );
}
