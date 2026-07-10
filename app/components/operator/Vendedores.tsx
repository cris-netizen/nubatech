import React from 'react';
import { theme, scoreColor } from '../../theme';
import { VENDEDORES, DEALS, Vendedor, usdK, comisionDeDeal } from '../../data';
import { Card, Chip, ScoreRing, Bar, Avatar, StatusDot, SectionTitle, IconCheck, IconAlert } from '../shared/ui';

const t = theme.colors;

const estadoChip = (e: Vendedor['estado']) => {
  if (e === 'activo') return <Chip label="Activo" color={t.success} bg={t.successBg} />;
  if (e === 'revision') return <Chip label="En revisión" color={t.warning} bg={t.warningBg} />;
  return <Chip label="Suspendido" color={t.danger} bg={t.dangerBg} />;
};

export default function Vendedores() {
  const [sel, setSel] = React.useState<Vendedor>(VENDEDORES[0]);
  const dealsDe = DEALS.filter(d => d.vendedorId === sel.id);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: theme.space.xl, alignItems: 'start' }}>
      <div>
        <SectionTitle>Vendedores ({VENDEDORES.length})</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
          {VENDEDORES.map(v => (
            <Card key={v.id} hover onClick={() => setSel(v)} style={{ padding: theme.space.lg, borderColor: sel.id === v.id ? t.accent : undefined, borderWidth: sel.id === v.id ? 1.5 : 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md }}>
                <Avatar nombre={v.nombre} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 650, color: t.text }}>{v.nombre}</span>
                    {estadoChip(v.estado)}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{v.titulo}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 7, flexWrap: 'wrap' }}>
                    {v.verticales.map(x => <Chip key={x} label={x} />)}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: theme.space.md, alignItems: 'center' }}>
                  <ScoreRing value={v.scoreSeniority} label="senior" />
                  <ScoreRing value={v.scoreRed} label="red" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Detalle */}
      <Card style={{ padding: theme.space.xl, position: 'sticky', top: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, marginBottom: theme.space.lg }}>
          <Avatar nombre={sel.nombre} size={48} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>{sel.nombre}</div>
            <div style={{ fontSize: 12, color: t.textMuted }}>{sel.ciudad} · {sel.linkedin}</div>
          </div>
        </div>

        <div style={{ marginBottom: theme.space.lg }}>{estadoChip(sel.estado)}</div>

        {sel.estado === 'revision' && (
          <div style={{ display: 'flex', gap: 8, background: t.warningBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.lg }}>
            <IconAlert size={16} color={t.warning} />
            <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.4 }}>Datos insuficientes para scoring automático. Requiere verificación manual del operador.</div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.md, marginBottom: theme.space.lg }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Seniority</span><span style={{ fontWeight: 700, color: scoreColor(sel.scoreSeniority) }}>{sel.scoreSeniority}/100</span></div>
            <Bar value={sel.scoreSeniority} color={scoreColor(sel.scoreSeniority)} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Red de contactos</span><span style={{ fontWeight: 700, color: scoreColor(sel.scoreRed) }}>{sel.scoreRed}/100</span></div>
            <Bar value={sel.scoreRed} color={scoreColor(sel.scoreRed)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: theme.space.md, marginBottom: theme.space.lg }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 20, fontWeight: 750, color: t.text }}>{sel.contactosSenior}</div><div style={{ fontSize: 11, color: t.textMuted }}>contactos senior</div></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 20, fontWeight: 750, color: t.text }}>{sel.dealsCerrados}</div><div style={{ fontSize: 11, color: t.textMuted }}>deals cerrados</div></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 20, fontWeight: 750, color: t.text }}>{dealsDe.length}</div><div style={{ fontSize: 11, color: t.textMuted }}>deals activos</div></div>
        </div>

        <div style={{ fontSize: 11.5, fontWeight: 600, color: t.textDim, marginBottom: 6 }}>Empresas (señal de red)</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{sel.empresas.map(e => <Chip key={e} label={e} />)}</div>
      </Card>
    </div>
  );
}
