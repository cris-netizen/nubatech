import React from 'react';
import { theme, scoreColor } from '../../theme';
import { OPORTUNIDADES, SOLUCIONES, MARCAS, Ambito, Oportunidad, rankearSoluciones, marcaById, solucionById, usdK } from '../../data';
import { Card, Chip, ScoreRing, SectionTitle, IconWhatsapp, IconCheck, IconAlert } from '../shared/ui';

const t = theme.colors;
const AMBITOS: Ambito[] = ['Prevención de Fraude', 'Identidad Digital', 'AML', 'Privacidad y Datos', 'Gobierno de IA'];

const inputStyle: React.CSSProperties = { width: '100%', border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '10px 12px', fontSize: 13.5, color: t.text, background: t.surface, outline: 'none', fontFamily: theme.font, boxSizing: 'border-box' };

export default function MatchSoluciones() {
  const [opId, setOpId] = React.useState(OPORTUNIDADES[0].id);
  const op = OPORTUNIDADES.find(o => o.id === opId)!;
  const [dolor, setDolor] = React.useState(op.dolor);
  const [ambito, setAmbito] = React.useState<Ambito>(op.ambito);

  const selectOp = (id: string) => {
    const o = OPORTUNIDADES.find(x => x.id === id)!;
    setOpId(id); setDolor(o.dolor); setAmbito(o.ambito);
  };

  const ranking = rankearSoluciones(ambito, dolor);
  const cal = op.calificacion;
  const goColor = cal.score >= 70 ? t.success : cal.score >= 45 ? t.warning : t.danger;
  const goLabel = cal.score >= 70 ? 'GO — priorizar' : cal.score >= 45 ? 'Revisar' : 'NO-GO por ahora';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.4fr) 320px', gap: theme.space.xl, alignItems: 'start' }}>
      <div>
        {/* Entrada del dolor */}
        <Card style={{ padding: theme.space.lg, marginBottom: theme.space.lg }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.space.md }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: t.text }}>Dolor del cliente</span>
            <select value={opId} onChange={e => selectOp(e.target.value)} style={{ ...inputStyle, width: 'auto', fontSize: 12, padding: '6px 10px' }}>
              {OPORTUNIDADES.map(o => <option key={o.id} value={o.id}>{o.clienteFinal}</option>)}
            </select>
          </div>
          <textarea value={dolor} onChange={e => setDolor(e.target.value)} rows={3} style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.45 }} />
          <div style={{ display: 'flex', gap: theme.space.md, alignItems: 'center', marginTop: theme.space.md }}>
            <select value={ambito} onChange={e => setAmbito(e.target.value as Ambito)} style={{ ...inputStyle, width: 'auto' }}>
              {AMBITOS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: t.textMuted }}><IconWhatsapp size={14} color={t.success} /> capturado por {op.origen === 'whatsapp' ? 'WhatsApp (audio)' : 'la app'}</span>
          </div>
        </Card>

        {/* Ranking de soluciones */}
        <SectionTitle>Soluciones sugeridas · rankeadas</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
          {ranking.map((m, i) => {
            const s = solucionById(m.solucionId)!; const marca = marcaById(s.marcaId)!;
            return (
              <Card key={m.solucionId} style={{ padding: theme.space.lg, borderColor: i === 0 ? scoreColor(m.score) : undefined, borderWidth: i === 0 ? 1.5 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.lg }}>
                  <ScoreRing value={m.score} size={52} label="match" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 700, color: t.text }}>{s.nombre}</span>
                      {i === 0 && <Chip label="Mejor calce" color={t.success} bg={t.successBg} />}
                    </div>
                    <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{marca.nombre} · comisión {marca.comisionPct}% · {s.plazoImplementacion}</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.space.md, marginTop: theme.space.md, paddingTop: theme.space.md, borderTop: `1px solid ${t.border}` }}>
                  <div style={{ display: 'flex', gap: 7 }}><IconCheck size={15} color={t.success} /><div><div style={{ fontSize: 11, fontWeight: 700, color: t.success, marginBottom: 2 }}>Fuerte en</div><div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.4 }}>{s.fortalezas}</div></div></div>
                  <div style={{ display: 'flex', gap: 7 }}><IconAlert size={15} color={t.warning} /><div><div style={{ fontSize: 11, fontWeight: 700, color: t.warning, marginBottom: 2 }}>Débil en</div><div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.4 }}>{s.debilidades}</div></div></div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: theme.space.md }}>
                  {s.casosUso.map(c => <Chip key={c} label={c} />)}
                  {s.referencias.length > 0 && <Chip label={`Ref: ${s.referencias.join(', ')}`} color={t.accent} bg={t.accentBg} />}
                </div>
              </Card>
            );
          })}
          {!ranking.length && <div style={{ fontSize: 13, color: t.textMuted, padding: theme.space.lg }}>Sin soluciones en este ámbito.</div>}
        </div>
      </div>

      {/* Calificación go/no-go */}
      <Card style={{ padding: theme.space.xl, position: 'sticky', top: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: theme.space.md }}>Calificación de la oportunidad</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md, marginBottom: theme.space.lg }}>
          <ScoreRing value={cal.score} size={56} />
          <div><div style={{ fontSize: 15, fontWeight: 750, color: goColor }}>{goLabel}</div><div style={{ fontSize: 11.5, color: t.textMuted }}>{op.clienteFinal} · {op.industria}</div></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.sm }}>
          {[
            { k: '¿Tiene presupuesto?', v: cal.tienePresupuesto ? (cal.montoPresupuesto ? usdK(cal.montoPresupuesto) + '/año' : 'Sí') : 'No confirmado', ok: cal.tienePresupuesto },
            { k: '¿El interlocutor decide?', v: cal.esDecisor ? 'Sí' : 'No / por confirmar', ok: cal.esDecisor },
            { k: 'Compelling event', v: cal.compellingEvent ?? '—', ok: !!cal.compellingEvent },
          ].map(row => (
            <div key={row.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '8px 10px', background: t.surfaceAlt, borderRadius: theme.radiusSm }}>
              <span style={{ fontSize: 11.5, color: t.textDim }}>{row.k}</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: row.ok ? t.success : t.warning, textAlign: 'right', maxWidth: 150 }}>{row.v}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: t.textFaint, lineHeight: 1.45, marginTop: theme.space.md }}>El score go/no-go prioriza qué oportunidades trabajar. La calificación la valida Soluzona antes de avanzar el funnel.</div>
      </Card>
    </div>
  );
}
