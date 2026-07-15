import React from 'react';
import { theme, scoreColor } from '../../theme';
import { MARCAS, OPORTUNIDADES, advisorById, usdK } from '../../data';
import { Card, Chip, KpiTile, SectionTitle, StatusDot, IconMoney } from '../shared/ui';

const t = theme.colors;
const estadoLabel: Record<string, string> = { prospeccion: 'Prospección', calificacion: 'Calificación', maduracion: 'Maduración', propuesta: 'Propuesta', negociacion: 'Negociación', ganada: 'Ganada', perdida: 'Perdida' };
const estadoColor: Record<string, string> = { prospeccion: t.neutral, calificacion: t.info, maduracion: t.accentLight, propuesta: t.accent, negociacion: t.warning, ganada: t.success, perdida: t.danger };

// Marca "logueada" en el prototipo
const MARCA_ACTUAL = 'ma1';

export default function DashboardMarca() {
  const marca = MARCAS.find(m => m.id === MARCA_ACTUAL)!;
  // La marca solo ve oportunidades de su ámbito (confidencialidad)
  const ops = OPORTUNIDADES.filter(o => o.ambito === marca.ambito);
  const activas = ops.filter(o => o.estado !== 'ganada' && o.estado !== 'perdida');
  const valor = activas.reduce((s, o) => s + o.montoEstimado, 0);

  return (
    <div>
      <div style={{ display: 'flex', gap: theme.space.md, alignItems: 'center', marginBottom: theme.space.lg }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: t.text }}>{marca.nombre}</div>
        <Chip label={marca.ambito} color={t.accent} bg={t.accentBg} />
        <Chip label={marca.suscripcion === 'elevada' ? 'Suscripción elevada' : 'Suscripción básica'} color={marca.suscripcion === 'elevada' ? t.accent : t.textMuted} bg={marca.suscripcion === 'elevada' ? t.accentBg : t.surfaceAlt} />
        {marca.incentivo && <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center', fontSize: 11.5, color: t.success, fontWeight: 600 }}><IconMoney size={14} color={t.success} />{marca.incentivo}</span>}
      </div>

      {marca.suscripcion === 'elevada' && marca.brandManager ? (
        <Card style={{ padding: theme.space.lg, marginBottom: theme.space.lg, display: 'flex', alignItems: 'center', gap: theme.space.md }}>
          <div style={{ width: 38, height: 38, borderRadius: 8, background: t.accentBg, color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 750, fontSize: 14 }}>{marca.brandManager.split(' ').map(p => p[0]).slice(0, 2).join('')}</div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: t.text }}>{marca.brandManager} — tu brand manager en Soluzona</div>
            <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>Gestiona las actividades de los advisors de tu marca y empuja cada oportunidad. Escríbele directo por cualquier avance.</div>
          </div>
        </Card>
      ) : (
        <div style={{ fontSize: 12, color: t.textDim, background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.lg, lineHeight: 1.45 }}>
          Con la suscripción básica gestionas tus oportunidades directamente. Con la <b style={{ color: t.text }}>suscripción elevada</b>, Soluzona asigna un brand manager dedicado que gestiona a los advisors de tu marca.
        </div>
      )}

      <div style={{ display: 'flex', gap: theme.space.md, flexWrap: 'wrap', marginBottom: theme.space.xl }}>
        <KpiTile label="Oportunidades activas" value={String(activas.length)} sub="Soluzona trabajando" />
        <KpiTile label="Valor en pipeline" value={usdK(valor)} sub="Estimado" color={t.accent} />
        <KpiTile label="Ganadas" value={String(ops.filter(o => o.estado === 'ganada').length)} sub="Histórico" color={t.success} />
      </div>

      <SectionTitle>Mis oportunidades</SectionTitle>
      <div style={{ display: 'flex', gap: 8, background: t.accentBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.md }}>
        <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>Vista de solo lectura: ves el avance y la próxima actividad de tus oportunidades, sin el detalle técnico ni las de otras marcas.</div>
      </div>
      <Card style={{ padding: theme.space.xs }}>
        {ops.map((o, i) => {
          const ad = advisorById(o.advisorId);
          return (
            <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, padding: theme.space.md, borderBottom: i < ops.length - 1 ? `1px solid ${t.border}` : 'none' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 650, color: t.text }}>{o.clienteFinal}</div>
                <div style={{ fontSize: 11.5, color: t.textMuted }}>{o.industria} · advisor {ad?.nombre}</div>
                {o.proximaActividad && <div style={{ fontSize: 11.5, color: t.accent, marginTop: 3, fontWeight: 600 }}>Próxima: {o.proximaActividad}</div>}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{usdK(o.montoEstimado)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end', marginTop: 4 }}>
                  <StatusDot color={estadoColor[o.estado]} />
                  <span style={{ fontSize: 11, color: t.textDim }}>{estadoLabel[o.estado]}</span>
                </div>
              </div>
            </div>
          );
        })}
        {!ops.length && <div style={{ fontSize: 13, color: t.textMuted, padding: theme.space.lg, textAlign: 'center' }}>Sin oportunidades en tu ámbito todavía.</div>}
      </Card>
    </div>
  );
}
