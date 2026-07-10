import React from 'react';
import { theme, scoreColor } from '../../theme';
import { vendedorById, VENDEDOR_ACTUAL } from '../../data';
import { Card, Chip, Bar, Avatar, ScoreRing, SectionTitle } from '../shared/ui';

const t = theme.colors;

export default function MiPerfil() {
  const v = vendedorById(VENDEDOR_ACTUAL)!;
  return (
    <div style={{ maxWidth: 620, margin: '0 auto' }}>
      <SectionTitle>Mi perfil</SectionTitle>
      <Card style={{ padding: theme.space.xl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.lg, marginBottom: theme.space.xl }}>
          <Avatar nombre={v.nombre} size={56} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: t.text }}>{v.nombre}</div>
            <div style={{ fontSize: 13, color: t.textMuted }}>{v.titulo}</div>
            <div style={{ fontSize: 12, color: t.textFaint, marginTop: 2 }}>{v.ciudad} · {v.linkedin}</div>
          </div>
          <div style={{ display: 'flex', gap: theme.space.md }}>
            <ScoreRing value={v.scoreSeniority} size={56} label="senior" />
            <ScoreRing value={v.scoreRed} size={56} label="red" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.md, marginBottom: theme.space.xl }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Seniority</span><span style={{ fontWeight: 700, color: scoreColor(v.scoreSeniority) }}>{v.scoreSeniority}/100</span></div>
            <Bar value={v.scoreSeniority} color={scoreColor(v.scoreSeniority)} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Red de contactos</span><span style={{ fontWeight: 700, color: scoreColor(v.scoreRed) }}>{v.scoreRed}/100</span></div>
            <Bar value={v.scoreRed} color={scoreColor(v.scoreRed)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: theme.space.lg, marginBottom: theme.space.xl }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 22, fontWeight: 750, color: t.text }}>{v.contactosSenior}</div><div style={{ fontSize: 11.5, color: t.textMuted }}>contactos senior</div></div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 22, fontWeight: 750, color: t.text }}>{v.dealsCerrados}</div><div style={{ fontSize: 11.5, color: t.textMuted }}>deals cerrados</div></div>
        </div>

        <div style={{ marginBottom: theme.space.lg }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 7 }}>Mis verticales</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{v.verticales.map(x => <Chip key={x} label={x} color={t.accent} bg={t.accentBg} />)}</div>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 7 }}>Empresas donde trabajé</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{v.empresas.map(e => <Chip key={e} label={e} />)}</div>
        </div>
      </Card>
    </div>
  );
}
