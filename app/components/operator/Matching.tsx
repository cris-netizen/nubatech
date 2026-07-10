import React from 'react';
import { theme, scoreColor } from '../../theme';
import { MATCHES, Match, vendedorById, vendorById } from '../../data';
import { Card, Chip, ScoreRing, Avatar, SectionTitle, IconMatch, IconBuilding, IconCheck } from '../shared/ui';

const t = theme.colors;

export default function Matching() {
  const [matches, setMatches] = React.useState<Match[]>(MATCHES);
  const set = (id: string, estado: Match['estado']) => setMatches(prev => prev.map(m => m.id === id ? { ...m, estado } : m));

  const sugeridos = matches.filter(m => m.estado === 'sugerido');
  const decididos = matches.filter(m => m.estado !== 'sugerido');

  const row = (m: Match) => {
    const ve = vendedorById(m.vendedorId); const vd = vendorById(m.vendorId);
    return (
      <Card key={m.id} style={{ padding: theme.space.lg }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.lg, flexWrap: 'wrap' }}>
          <ScoreRing value={m.scoreMatch} size={52} label="match" />
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, flex: 1, minWidth: 260 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar nombre={ve?.nombre ?? '?'} size={34} />
              <div><div style={{ fontSize: 13, fontWeight: 650, color: t.text }}>{ve?.nombre}</div><div style={{ fontSize: 11, color: t.textMuted }}>{ve?.verticales.join(', ')}</div></div>
            </div>
            <IconMatch size={20} color={t.accentLight} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: t.accentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBuilding size={17} color={t.accent} /></div>
              <div><div style={{ fontSize: 13, fontWeight: 650, color: t.text }}>{vd?.nombre}</div><div style={{ fontSize: 11, color: t.textMuted }}>Comisión {vd?.comisionPct}%</div></div>
            </div>
          </div>
          {m.estado === 'sugerido' ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => set(m.id, 'rechazado')} style={{ background: t.surface, color: t.textDim, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '8px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>Descartar</button>
              <button onClick={() => set(m.id, 'aceptado')} style={{ background: t.accent, color: '#fff', border: 'none', borderRadius: theme.radiusSm, padding: '8px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>Aceptar match</button>
            </div>
          ) : (
            <Chip label={m.estado === 'aceptado' ? 'Aceptado' : 'Descartado'} color={m.estado === 'aceptado' ? t.success : t.textMuted} bg={m.estado === 'aceptado' ? t.successBg : t.surfaceAlt} />
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: theme.space.md, paddingTop: theme.space.md, borderTop: `1px solid ${t.border}` }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, whiteSpace: 'nowrap' }}>Por qué</span>
          <span style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.45 }}>{m.motivo}</span>
        </div>
      </Card>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, background: t.accentBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.xl }}>
        <IconMatch size={16} color={t.accent} />
        <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>El motor filtra candidatos por vertical y ticket, y el asistente rankea el shortlist explicando el porqué de cada match. El operador acepta o descarta.</div>
      </div>
      <SectionTitle>Matches sugeridos ({sugeridos.length})</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm, marginBottom: theme.space.xl }}>
        {sugeridos.length ? sugeridos.map(row) : <div style={{ fontSize: 13, color: t.textMuted, padding: theme.space.lg }}>No hay matches pendientes.</div>}
      </div>
      {decididos.length > 0 && (<>
        <SectionTitle>Decididos ({decididos.length})</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>{decididos.map(row)}</div>
      </>)}
    </div>
  );
}
