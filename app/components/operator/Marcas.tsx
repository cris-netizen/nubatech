import React from 'react';
import { theme } from '../../theme';
import { MARCAS, SOLUCIONES } from '../../data';
import { Card, Chip, SectionTitle, IconBuilding, IconMoney } from '../shared/ui';

const t = theme.colors;

export default function Marcas() {
  return (
    <div>
      <SectionTitle>Marcas y soluciones ({MARCAS.length} marcas · {SOLUCIONES.length} soluciones)</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: theme.space.md }}>
        {MARCAS.map(m => {
          const sols = SOLUCIONES.filter(s => s.marcaId === m.id);
          return (
            <Card key={m.id} style={{ padding: theme.space.xl }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, marginBottom: theme.space.sm }}>
                <div style={{ width: 40, height: 40, borderRadius: 9, background: t.accentBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><IconBuilding size={20} color={t.accent} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{m.nombre}</div>
                    <Chip label={m.suscripcion === 'elevada' ? 'Suscripción elevada' : 'Suscripción básica'} color={m.suscripcion === 'elevada' ? t.accent : t.textMuted} bg={m.suscripcion === 'elevada' ? t.accentBg : t.surfaceAlt} />
                  </div>
                  <div style={{ fontSize: 11.5, color: t.textMuted }}>{m.ambito} · comisión {m.comisionPct}%{m.brandManager ? ` · brand manager: ${m.brandManager}` : ''}</div>
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.45, marginBottom: theme.space.md }}>{m.descripcion}</div>
              {m.incentivo && (
                <div style={{ display: 'flex', gap: 7, alignItems: 'center', background: t.successBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '7px 10px', marginBottom: theme.space.md }}>
                  <IconMoney size={15} color={t.success} /><span style={{ fontSize: 11.5, color: t.textDim, fontWeight: 600 }}>Incentivo: {m.incentivo}</span>
                </div>
              )}
              <div style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>Soluciones</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
                {sols.map(s => (
                  <div key={s.id} style={{ padding: theme.space.md, background: t.surfaceAlt, borderRadius: theme.radiusSm }}>
                    <div style={{ fontSize: 13, fontWeight: 650, color: t.text, marginBottom: 4 }}>{s.nombre}</div>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 6 }}>{s.casosUso.map(c => <Chip key={c} label={c} />)}</div>
                    <div style={{ fontSize: 11.5, color: t.textDim, lineHeight: 1.4 }}><b style={{ color: t.success }}>Fuerte:</b> {s.fortalezas}</div>
                    <div style={{ fontSize: 11, color: t.textMuted, marginTop: 4 }}>Implementación: {s.plazoImplementacion}</div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
