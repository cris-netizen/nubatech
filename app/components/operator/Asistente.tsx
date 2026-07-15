import React from 'react';
import { theme } from '../../theme';
import { CHAT_SEED, ChatMsg, SOLUCIONES, MARCAS, Ambito, rankearSoluciones, solucionById, marcaById } from '../../data';
import { Card, IconChat } from '../shared/ui';

const t = theme.colors;

let msgSeq = 100;
const nextId = (p: string) => p + (++msgSeq);

const AMBITO_KW: [Ambito, string[]][] = [
  ['Prevención de Fraude', ['fraude', 'ingeniería social', 'tarjeta', 'transaccional']],
  ['Identidad Digital', ['identidad', 'onboarding', 'biometr', 'verificación']],
  ['AML', ['aml', 'lavado', 'money laundering', 'reporte']],
  ['Privacidad y Datos', ['privacidad', 'datos personales', 'protección de datos', '21.719']],
  ['Gobierno de IA', ['ia', 'modelo', 'inteligencia artificial', 'gobierno']],
];

function responder(q: string): ChatMsg {
  const low = q.toLowerCase();
  const hit = AMBITO_KW.find(([, kws]) => kws.some(k => low.includes(k)));
  if (hit) {
    const ambito = hit[0];
    const ranking = rankearSoluciones(ambito, q);
    if (ranking.length) {
      const top = ranking[0]; const s = solucionById(top.solucionId)!; const marca = marcaById(s.marcaId)!;
      const second = ranking[1] ? solucionById(ranking[1].solucionId) : undefined;
      return {
        id: nextId('r'), rol: 'assistant',
        texto: `Para ese dolor (${ambito}), ${s.nombre} de ${marca.nombre} es el mejor calce: ${s.fortalezas} ${second ? `${second.nombre} queda segundo.` : ''} Antes de avanzar, califica la oportunidad: ¿hay presupuesto, es el decisor, hay compelling event?`,
        citas: [
          { fuente: 'Solución', ref: `${s.nombre} · ${top.score}%` },
          ...(second && ranking[1] ? [{ fuente: 'Solución', ref: `${second.nombre} · ${ranking[1].score}%` }] : []),
          { fuente: 'Ámbito', ref: ambito },
        ],
      };
    }
  }
  return {
    id: nextId('r'), rol: 'assistant',
    texto: `Tengo ${SOLUCIONES.length} soluciones de ${MARCAS.length} marcas cargadas. Descríbeme el dolor del cliente (fraude, identidad, AML, privacidad de datos, gobierno de IA) y te sugiero la mejor solución rankeada, con el porqué.`,
    citas: [{ fuente: 'Portafolio', ref: `${SOLUCIONES.length} soluciones · ${MARCAS.length} marcas` }],
  };
}

export default function Asistente() {
  const [msgs, setMsgs] = React.useState<ChatMsg[]>(CHAT_SEED);
  const [input, setInput] = React.useState('');
  const endRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    const userMsg: ChatMsg = { id: nextId('u'), rol: 'user', texto: q };
    setInput('');
    setMsgs(prev => [...prev, userMsg]);
    setTimeout(() => setMsgs(prev => [...prev, responder(q)]), 350);
  };

  const sugerencias = ['Fraude por ingeniería social en un banco', 'Onboarding con fraude de identidad en fintech', 'Cumplir la ley de protección de datos'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 130px)' }}>
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.lg, maxWidth: 760, margin: '0 auto' }}>
          {msgs.map(m => (
            <div key={m.id} style={{ display: 'flex', justifyContent: m.rol === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '82%' }}>
                <div style={{ background: m.rol === 'user' ? t.accent : t.surface, color: m.rol === 'user' ? '#fff' : t.text, border: m.rol === 'user' ? 'none' : `1px solid ${t.border}`, borderRadius: theme.radiusLg, padding: '11px 14px', fontSize: 13.5, lineHeight: 1.5, boxShadow: theme.shadow }}>{m.texto}</div>
                {m.citas && m.citas.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 7 }}>
                    {m.citas.map((c, i) => (
                      <span key={i} style={{ display: 'inline-flex', gap: 5, alignItems: 'center', fontSize: 11, background: t.accentBg, color: t.accent, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '3px 8px' }}>
                        <span style={{ fontWeight: 700 }}>{c.fuente}</span><span style={{ color: t.textDim }}>{c.ref}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: '0 auto', width: '100%', paddingTop: theme.space.md }}>
        <div style={{ display: 'flex', gap: 7, marginBottom: theme.space.sm, flexWrap: 'wrap' }}>
          {sugerencias.map(s => <button key={s} onClick={() => setInput(s)} style={{ fontSize: 11.5, color: t.textDim, background: t.surface, border: `1px solid ${t.border}`, borderRadius: theme.radiusFull, padding: '5px 11px', cursor: 'pointer' }}>{s}</button>)}
        </div>
        <Card style={{ display: 'flex', alignItems: 'center', gap: theme.space.sm, padding: '7px 7px 7px 14px' }}>
          <IconChat size={18} color={t.textMuted} />
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send(); }} placeholder="Describe el dolor del cliente y te sugiero la solución…" style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13.5, background: 'transparent', color: t.text, fontFamily: theme.font }} />
          <button onClick={send} style={{ background: t.cta, color: '#fff', border: 'none', borderRadius: theme.radiusSm, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Enviar</button>
        </Card>
      </div>
    </div>
  );
}
