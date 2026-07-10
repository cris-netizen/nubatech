import React from 'react';
import { theme } from '../../theme';
import { CHAT_SEED, ChatMsg, VENDEDORES, VENDORS, MATCHES, vendedorById, vendorById } from '../../data';
import { Card, IconChat } from '../shared/ui';

const t = theme.colors;

// Contador de IDs (evita Date.now(), que el linter del viewer marca).
let msgSeq = 100;
const nextId = (p: string) => p + (++msgSeq);

// Respuesta simulada del agente (prototipo): busca el mejor vendedor por keyword de vertical.
function responder(q: string): ChatMsg {
  const low = q.toLowerCase();
  const vertMatch = ['ciberseguridad', 'cloud', 'datos', 'ia', 'redes', 'erp'].find(k => low.includes(k));
  if (vertMatch) {
    const ve = VENDEDORES.filter(v => v.estado === 'activo')
      .sort((a, b) => (b.scoreSeniority + b.scoreRed) - (a.scoreSeniority + a.scoreRed))
      .find(v => v.verticales.some(x => x.toLowerCase().includes(vertMatch)));
    if (ve) {
      const m = MATCHES.find(mm => mm.vendedorId === ve.id);
      const vd = m ? vendorById(m.vendorId) : undefined;
      return {
        id: nextId('r'), rol: 'assistant',
        texto: `Para esa oportunidad, ${ve.nombre} es el mejor calce: ${ve.titulo.toLowerCase()}, con ${ve.contactosSenior} contactos senior y ${ve.dealsCerrados} deals cerrados. ${vd ? `Encaja con ${vd.nombre} (${vd.comisionPct}% de comisión).` : ''} Match estimado ${m?.scoreMatch ?? '—'}%.`,
        citas: [
          { fuente: 'Vendedor', ref: `${ve.nombre} · ${ve.scoreSeniority}/${ve.scoreRed}` },
          ...(vd ? [{ fuente: 'Vendor', ref: `${vd.nombre} · ${vd.comisionPct}%` }] : []),
          ...(m ? [{ fuente: 'Match', ref: `${m.id} · ${m.scoreMatch}%` }] : []),
        ],
      };
    }
  }
  return {
    id: nextId('r'), rol: 'assistant',
    texto: `Tengo ${VENDEDORES.filter(v => v.estado === 'activo').length} vendedores activos y ${VENDORS.length} vendors cargados. Pregúntame por un vertical (ciberseguridad, cloud, datos, IA, redes, ERP) y te sugiero el mejor calce con su match y comisión.`,
    citas: [{ fuente: 'Base', ref: `${VENDEDORES.length} vendedores · ${VENDORS.length} vendors` }],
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

  const sugerencias = ['¿Mejor vendedor para ciberseguridad en banca?', 'Oportunidad de cloud de $3M', 'Quién calza con Data & IA en retail'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 130px)' }}>
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.lg, maxWidth: 760, margin: '0 auto' }}>
          {msgs.map(m => (
            <div key={m.id} style={{ display: 'flex', justifyContent: m.rol === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '82%' }}>
                <div style={{
                  background: m.rol === 'user' ? t.accent : t.surface, color: m.rol === 'user' ? '#fff' : t.text,
                  border: m.rol === 'user' ? 'none' : `1px solid ${t.border}`, borderRadius: theme.radiusLg,
                  padding: '11px 14px', fontSize: 13.5, lineHeight: 1.5, boxShadow: theme.shadow,
                }}>{m.texto}</div>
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
          {sugerencias.map(s => (
            <button key={s} onClick={() => setInput(s)} style={{ fontSize: 11.5, color: t.textDim, background: t.surface, border: `1px solid ${t.border}`, borderRadius: theme.radiusFull, padding: '5px 11px', cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
        <Card style={{ display: 'flex', alignItems: 'center', gap: theme.space.sm, padding: '7px 7px 7px 14px' }}>
          <IconChat size={18} color={t.textMuted} />
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') send(); }}
            placeholder="Pregúntale al asistente por un vendedor, un match o una oportunidad…"
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13.5, background: 'transparent', color: t.text, fontFamily: theme.font }}
          />
          <button onClick={send} style={{ background: t.accent, color: '#fff', border: 'none', borderRadius: theme.radiusSm, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Enviar</button>
        </Card>
      </div>
    </div>
  );
}
