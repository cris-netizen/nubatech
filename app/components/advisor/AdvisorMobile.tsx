import React from 'react';
import { theme, scoreColor } from '../../theme';
import { OPORTUNIDADES, Ambito, Oportunidad, Solucion, NivelAsociado, FunnelEstado, rankearSoluciones, solucionById, marcaById, advisorById, ADVISOR_ACTUAL, NIVEL_LABEL, nivelPct, comisionDeOportunidad, tierLabel, usdK } from '../../data';
import { Brand, Chip, ScoreRing, Bar, IconWhatsapp, IconCheck, IconArrow, IconProfile } from '../shared/ui';

const t = theme.colors;
const AMBITOS: Ambito[] = ['Prevención de Fraude', 'Identidad Digital', 'AML', 'Privacidad y Datos', 'Gobierno de IA'];

const ESTADO_LABEL: Record<FunnelEstado, string> = { prospeccion: 'Prospección', calificacion: 'Calificación', maduracion: 'Maduración', propuesta: 'Propuesta', negociacion: 'Negociación', ganada: 'Ganada', perdida: 'No priorizada' };
const ESTADO_COLOR: Record<FunnelEstado, string> = { prospeccion: t.neutral, calificacion: t.info, maduracion: t.accentLight, propuesta: t.accent, negociacion: t.warning, ganada: t.success, perdida: t.danger };

// Iconos extra
const IconMic = ({ size = 20, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3" /></svg>;
const IconPlay = ({ size = 20, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none"><path d="M8 5v14l11-7z" /></svg>;
const IconHome = ({ size = 20, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M4 11l8-6 8 6M6 10v9h12v-9" /></svg>;
const IconCoin = ({ size = 20, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg>;
const IconBack = ({ size = 22, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>;
const IconShare = ({ size = 18, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="12" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="17" cy="18" r="2.5" /><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6" /></svg>;
const IconSpark = ({ size = 16, color = 'currentColor' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></svg>;

type Screen =
  | 'inicio' | 'buscando' | 'reco' | 'solucion' | 'agendar' | 'agendado'
  | 'prospecto' | 'prospectoOk' | 'prepLoading' | 'prepBrief'
  | 'calificar' | 'califResultado' | 'objecion'
  | 'ops' | 'avance' | 'perfil';

// ---- Cuestionario go/no-go (ponderación de docs/cuestionario-calificacion.md) ----
type Pregunta = { id: string; titulo: string; opciones: [string, number][] };
const CUESTIONARIO: Pregunta[] = [
  { id: 'dolor', titulo: '¿Qué tipo de dolor o necesidad tiene?', opciones: [['Normativo / regulatorio (obligatorio)', 10], ['De negocio, con impacto claro', 8], ['Problemática operativa o técnica', 6], ['Interés exploratorio', 2], ['No hay dolor identificado', 0]] },
  { id: 'ppto', titulo: '¿Existe presupuesto para resolverlo?', opciones: [['Sí, asignado para este año', 15], ['Sí, pero recién el próximo año', 5], ['No hay / no sabe', 0]] },
  { id: 'monto', titulo: '¿De cuánto presupuesto hablamos?', opciones: [['≥ USD 500K/año', 10], ['USD 80K – 500K/año', 5], ['< USD 80K/año', 2], ['No definido', 0]] },
  { id: 'decisor', titulo: '¿Tu interlocutor decide una compra así?', opciones: [['Sí, es el decisor', 12], ['No, pero llegamos al decisor', 8], ['No, y no tenemos acceso', 2]] },
  { id: 'comite', titulo: 'Si decide un comité, ¿cada cuánto sesiona?', opciones: [['Decisión individual o comité ≤ 1 mes', 8], ['Comité cada 2–3 meses', 4], ['Comité lento / no se sabe', 1]] },
  { id: 'urgencia', titulo: '¿Hay urgencia / compelling event?', opciones: [['Sí, con plazo definido (ley, meta, EOL)', 25], ['Urgencia declarada, sin plazo firme', 12], ['Sin urgencia real ("me gustaría")', 3]] },
  { id: 'consecuencia', titulo: '¿Qué pasa si NO compra?', opciones: [['Sanción grave / pierde licencia', 15], ['Multa o costo mayor que la solución', 10], ['Multa menor (puede vivir con ella)', 4], ['Sin consecuencia relevante', 0]] },
  { id: 'proceso', titulo: '¿Quién aprueba y cómo se compra?', opciones: [['Proceso claro, acceso a quien aprueba', 5], ['Entra mesa de compra (re-negocia)', 3], ['Proceso de compra desconocido', 1]] },
];
const SCORE_MAX = 100;

export default function AdvisorMobile() {
  const advisor = advisorById(ADVISOR_ACTUAL)!;
  const [screen, setScreen] = React.useState<Screen>('inicio');
  const [dolor, setDolor] = React.useState('');
  const [ambito, setAmbito] = React.useState<Ambito>('Prevención de Fraude');
  const [sol, setSol] = React.useState<Solucion | null>(null);
  const [grabando, setGrabando] = React.useState(false);
  const [compartido, setCompartido] = React.useState(false);
  const [ops, setOps] = React.useState<Oportunidad[]>(OPORTUNIDADES.filter(o => o.advisorId === ADVISOR_ACTUAL));
  const [opSel, setOpSel] = React.useState<Oportunidad | null>(null);
  const [avanceTxt, setAvanceTxt] = React.useState('');
  const [nivel, setNivel] = React.useState<NivelAsociado>('endToEnd');
  const [red, setRed] = React.useState<string[]>(advisor.red);
  const [redNombre, setRedNombre] = React.useState('');
  const [redCargo, setRedCargo] = React.useState('');
  // Etapa 1: prospecto + preparación de reunión
  const [pEmpresa, setPEmpresa] = React.useState('');
  const [pContacto, setPContacto] = React.useState('');
  const [pCargo, setPCargo] = React.useState('');
  const [pCorreo, setPCorreo] = React.useState('');
  const [pFono, setPFono] = React.useState('');
  // Etapa 2: calificación
  const [resp, setResp] = React.useState<Record<string, number>>({});
  const [respLabel, setRespLabel] = React.useState<Record<string, string>>({});
  const [detractores, setDetractores] = React.useState<string[]>([]);
  // Etapa 3: objeciones
  const [objTxt, setObjTxt] = React.useState('');
  const [objResp, setObjResp] = React.useState(false);

  const ranking = rankearSoluciones(ambito, dolor);
  const empresaCtx = pEmpresa.trim() || opSel?.clienteFinal || 'el prospecto';

  const buscar = () => { if (!dolor.trim()) return; setScreen('buscando'); setTimeout(() => setScreen('reco'), 850); };
  const toggleMic = () => {
    if (!grabando) { setGrabando(true); }
    else { setGrabando(false); setDolor('El motor de fraude del banco deja pasar mucho fraude por ingeniería social y quieren reforzar antes de la auditoría.'); }
  };
  const agregarContacto = () => {
    if (!redNombre.trim()) return;
    setRed(prev => [...prev, redCargo.trim() ? `${redNombre.trim()} · ${redCargo.trim()}` : redNombre.trim()]);
    setRedNombre(''); setRedCargo('');
  };

  const score = CUESTIONARIO.reduce((s, q) => s + (resp[q.id] ?? 0), 0);
  const respondidas = CUESTIONARIO.filter(q => respLabel[q.id] != null).length;
  const banda = score >= 70 ? 'GO' : score >= 45 ? 'REVISAR' : 'NO-GO';
  const bandaColor = score >= 70 ? t.success : score >= 45 ? t.warning : t.danger;
  const duplicada = opSel ? ops.some(o => o.id !== opSel.id && o.clienteFinal === opSel.clienteFinal && o.ambito === opSel.ambito) : false;

  const cerrarCalificacion = () => {
    if (!opSel) { setScreen('ops'); return; }
    const nuevoEstado: FunnelEstado = score >= 70 ? 'maduracion' : score >= 45 ? 'calificacion' : 'perdida';
    setOps(prev => prev.map(o => o.id === opSel.id ? { ...o, estado: nuevoEstado, calificacion: { ...o.calificacion, score } } : o));
    setScreen('ops');
  };

  const scroll: React.CSSProperties = { flex: 1, overflowY: 'auto', padding: '16px', WebkitOverflowScrolling: 'touch' };
  const bigBtn = (bg: string): React.CSSProperties => ({ width: '100%', padding: '13px', border: 'none', borderRadius: 6, background: bg, color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: theme.font });
  const inputSt: React.CSSProperties = { width: '100%', border: `1px solid ${t.border}`, borderRadius: 10, padding: '11px 12px', fontSize: 14, color: t.text, background: t.surface, outline: 'none', fontFamily: theme.font, boxSizing: 'border-box', marginBottom: 10 };
  const label = (txt: string) => <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 5 }}>{txt}</div>;
  const iaTag = <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 700, color: t.accent, background: t.accentBg, borderRadius: 5, padding: '2px 7px', textTransform: 'uppercase', letterSpacing: '0.05em' }}><IconSpark size={11} color={t.accent} /> Agente IA</span>;

  const topBar = (titulo: string, back?: () => void) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '34px 16px 12px', borderBottom: `1px solid ${t.border}`, background: t.surface, flexShrink: 0 }}>
      {back ? <button onClick={back} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}><IconBack color={t.text} /></button> : <Brand compact />}
      <span style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{titulo}</span>
    </div>
  );

  const body = () => {
    // ============ INICIO — hub del journey ============
    if (screen === 'inicio') return (<>
      {topBar('Hola, ' + advisor.nombre.split(' ')[0])}
      <div style={scroll}>
        <div style={{ fontSize: 20, fontWeight: 750, color: t.text, lineHeight: 1.3, marginBottom: 6 }}>¿Qué necesita tu cliente?</div>
        <div style={{ fontSize: 13.5, color: t.textDim, lineHeight: 1.5, marginBottom: 16 }}>Escríbelo o mándalo por audio y te digo qué solución del portafolio le calza.</div>
        <div style={{ background: t.surfaceAlt, borderRadius: 14, padding: 12, marginBottom: 12, border: grabando ? `1.5px solid ${t.danger}` : `1px solid ${t.border}` }}>
          <textarea value={dolor} onChange={e => setDolor(e.target.value)} rows={3} placeholder="Ej: el motor de fraude del banco deja pasar mucho fraude por ingeniería social…" style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: t.text, resize: 'none', fontFamily: theme.font, lineHeight: 1.45, boxSizing: 'border-box' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <select value={ambito} onChange={e => setAmbito(e.target.value as Ambito)} style={{ border: `1px solid ${t.border}`, borderRadius: 8, padding: '6px 8px', fontSize: 12, color: t.textDim, background: t.surface, fontFamily: theme.font }}>
              {AMBITOS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <button onClick={toggleMic} style={{ display: 'flex', alignItems: 'center', gap: 6, background: grabando ? t.danger : t.success, color: '#fff', border: 'none', borderRadius: 6, padding: '8px 14px', fontSize: 12.5, fontWeight: 650, cursor: 'pointer' }}>
              <IconMic size={16} color="#fff" />{grabando ? 'Grabando… toca para transcribir' : 'Grabar audio'}
            </button>
          </div>
        </div>
        <button onClick={buscar} style={{ ...bigBtn(dolor.trim() ? t.cta : t.borderStrong) }}>Buscar solución</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 10, fontSize: 11.5, color: t.textMuted }}><IconWhatsapp size={14} color={t.success} /> También puedes mandarme el dolor por WhatsApp</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 10px' }}>
          <div style={{ height: 1, background: t.border, flex: 1 }} /><span style={{ fontSize: 11, color: t.textMuted }}>tu journey</span><div style={{ height: 1, background: t.border, flex: 1 }} />
        </div>
        {([
          ['Registrar un prospecto', 'Identificaste un cliente al que ir a tocar la puerta', () => setScreen('prospecto'), false],
          ['Prepárame la reunión', 'Industria, dolores, regulación y salud financiera en minutos', () => { setScreen('prepLoading'); setTimeout(() => setScreen('prepBrief'), 1100); }, true],
          ['Me pusieron una objeción', 'Escríbela y te doy salidas al instante', () => { setObjTxt(''); setObjResp(false); setScreen('objecion'); }, true],
        ] as [string, string, () => void, boolean][]).map(([titulo, sub, go, ia]) => (
          <button key={titulo} onClick={go} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: '12px 13px', cursor: 'pointer', marginBottom: 8, fontFamily: theme.font }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 2 }}>
                <span style={{ fontSize: 13.5, fontWeight: 650, color: t.text }}>{titulo}</span>{ia && iaTag}
              </div>
              <div style={{ fontSize: 11.5, color: t.textMuted, lineHeight: 1.4 }}>{sub}</div>
            </div>
            <IconArrow size={15} color={t.textMuted} />
          </button>
        ))}
      </div>
    </>);

    // ============ ETAPA 1a — REGISTRAR PROSPECTO ============
    if (screen === 'prospecto') return (<>
      {topBar('Registrar prospecto', () => setScreen('inicio'))}
      <div style={scroll}>
        <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5, marginBottom: 14, background: t.accentBg, borderRadius: 10, padding: 12 }}>Aún no sabes si hay negocio — queda como <b style={{ color: t.text }}>prospecto</b> a tu nombre. Después preparas la reunión y calificas.</div>
        {label('Empresa')}
        <input value={pEmpresa} onChange={e => setPEmpresa(e.target.value)} placeholder="Ej: Banco Bice" style={inputSt} />
        {label('Nombre del contacto')}
        <input value={pContacto} onChange={e => setPContacto(e.target.value)} placeholder="Ej: Andrea Soto" style={inputSt} />
        {label('Cargo')}
        <input value={pCargo} onChange={e => setPCargo(e.target.value)} placeholder="Ej: CISO" style={inputSt} />
        {label('Correo')}
        <input value={pCorreo} onChange={e => setPCorreo(e.target.value)} placeholder="andrea@..." style={inputSt} />
        {label('Teléfono')}
        <input value={pFono} onChange={e => setPFono(e.target.value)} placeholder="+56 9 ..." style={inputSt} />
        <button onClick={() => { if (pEmpresa.trim()) setScreen('prospectoOk'); }} style={{ ...bigBtn(pEmpresa.trim() ? t.cta : t.borderStrong), marginTop: 4 }}>Guardar prospecto</button>
      </div>
    </>);

    if (screen === 'prospectoOk') return (<>
      {topBar('Prospecto registrado')}
      <div style={{ ...scroll, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: t.successBg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}><IconCheck size={32} color={t.success} /></div>
        <div style={{ fontSize: 18, fontWeight: 750, color: t.text, marginBottom: 6 }}>{pEmpresa || 'Prospecto'}</div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}><Chip label="Estado: Prospecto" color={t.neutral} bg={t.surfaceAlt} /><Chip label={`Identificado por ${advisor.nombre.split(' ')[0]}`} /></div>
        <div style={{ fontSize: 13, color: t.textDim, lineHeight: 1.5, marginBottom: 20, maxWidth: 270 }}>{pContacto ? `${pContacto}${pCargo ? ' · ' + pCargo : ''} quedó registrado como contacto.` : 'Quedó registrado en tu cartera.'} El siguiente paso es prepararte para la primera reunión.</div>
        <button onClick={() => { setScreen('prepLoading'); setTimeout(() => setScreen('prepBrief'), 1100); }} style={bigBtn(t.cta)}>Prepárame la reunión</button>
        <button onClick={() => setScreen('agendar')} style={{ ...bigBtn(t.surface), color: t.accent, border: `1px solid ${t.border}`, marginTop: 10 }}>Agendar 1ª reunión</button>
      </div>
    </>);

    // ============ ETAPA 1b — PREPARACIÓN DE REUNIÓN (Agente IA #1) ============
    if (screen === 'prepLoading') return (<>
      {topBar('Preparando…')}
      <div style={{ ...scroll, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', border: `4px solid ${t.accentBg}`, borderTopColor: t.accent, animation: 'gspin 0.8s linear infinite' }} />
        <div style={{ fontSize: 14, color: t.textDim, textAlign: 'center', maxWidth: 250 }}>Leyendo industria, regulación y contexto financiero de {empresaCtx}…</div>
      </div>
    </>);

    if (screen === 'prepBrief') return (<>
      {topBar('Brief de reunión', () => setScreen('inicio'))}
      <div style={scroll}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 17, fontWeight: 750, color: t.text }}>{empresaCtx}</span>{iaTag}
        </div>
        <div style={{ fontSize: 11.5, color: t.textMuted, marginBottom: 14 }}>Banca · generado en 40 segundos · con citas a skills del equipo</div>
        {([
          ['Industria y competidores', 'Banca retail y corporativa. Compite con Santander, BCI y Itaú en digital. Tendencia del sector: fusión de las áreas de fraude y ciberseguridad — pregúntale qué problemas han tenido los que ya lo hicieron.'],
          ['Dolores típicos del rubro', 'Fraude por ingeniería social en alza (el motor transaccional no lo ve), presión por reducir falsos positivos en onboarding, y trazabilidad de modelos de IA de crédito frente al regulador.'],
          ['Regulación que lo afecta', 'Ley 21.719 de protección de datos entra en vigencia en diciembre 2026 — multas de hasta 4% de ingresos. CMF además está mirando gobierno de IA. Soluciones del portafolio que aplican: DataShield Privacy, AIGovern Control.'],
          ['Inversión y año fiscal', 'Invierte ~USD 12M/año en tecnología. Su año fiscal parte en enero: las compras grandes se gatillan entre marzo y junio — estás a tiempo.'],
          ['Salud financiera', 'Resultados positivos los últimos 3 años, utilidad creciendo 8% anual. Tiene con qué comprar.'],
          ['Temas para abrir la conversación', '1) La fusión fraude+ciber que están evaluando. 2) El plazo de la 21.719 y qué les falta. 3) La referencia del banco peruano que resolvió lo mismo en 4 meses.'],
        ] as [string, string][]).map(([titulo, texto]) => (
          <div key={titulo} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 13, marginBottom: 9 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 }}>{titulo}</div>
            <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5 }}>{texto}</div>
          </div>
        ))}
        <button onClick={() => setScreen('agendar')} style={{ ...bigBtn(t.cta), marginTop: 6 }}>Agendar la reunión</button>
      </div>
    </>);

    // ============ BUSCANDO / RECO / SOLUCIÓN (match dolor → solución, IA #2) ============
    if (screen === 'buscando') return (<>
      {topBar('Buscando…')}
      <div style={{ ...scroll, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', border: `4px solid ${t.accentBg}`, borderTopColor: t.accent, animation: 'gspin 0.8s linear infinite' }} />
        <div style={{ fontSize: 14, color: t.textDim, textAlign: 'center', maxWidth: 240 }}>Buscando la mejor solución del portafolio para ese dolor…</div>
      </div>
    </>);

    if (screen === 'reco') return (<>
      {topBar('Soluciones', () => setScreen('inicio'))}
      <div style={scroll}>
        <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.45, marginBottom: 14, background: t.accentBg, borderRadius: 10, padding: 12 }}>De mejor a peor calce. <b>Misma necesidad, distinto presupuesto</b>: elige según lo que pueda pagar el cliente.</div>
        {ranking.map((m, i) => {
          const s = solucionById(m.solucionId)!; const marca = marcaById(s.marcaId)!;
          return (
            <button key={m.solucionId} onClick={() => { setSol(s); setCompartido(false); setScreen('solucion'); }} style={{ display: 'block', width: '100%', textAlign: 'left', background: t.surface, border: `1.5px solid ${i === 0 ? scoreColor(m.score) : t.border}`, borderRadius: 14, padding: 14, marginBottom: 10, cursor: 'pointer', fontFamily: theme.font }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <ScoreRing value={m.score} size={46} label="calce" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 14.5, fontWeight: 700, color: t.text }}>{s.nombre}</span>
                    {i === 0 && <Chip label="Mejor calce" color={t.success} bg={t.successBg} />}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: t.accent, fontFamily: theme.fontMono }}>{tierLabel(s.tier)}</span>
                    <span style={{ fontSize: 11.5, color: t.textMuted, fontFamily: theme.fontMono }}>{s.precioRango}</span>
                  </div>
                </div>
                <IconArrow size={16} color={t.textMuted} />
              </div>
              <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.4, marginTop: 8 }}>{s.fortalezas}</div>
              <div style={{ fontSize: 11, color: t.textMuted, marginTop: 4 }}>{marca.nombre} · implementación {s.plazoImplementacion}</div>
            </button>
          );
        })}
      </div>
    </>);

    if (screen === 'solucion' && sol) { const marca = marcaById(sol.marcaId)!; return (<>
      {topBar(sol.nombre, () => setScreen('reco'))}
      <div style={scroll}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 12, color: t.textMuted }}>{marca.nombre}</span>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: t.accent }}>{tierLabel(sol.tier)}</span>
          <span style={{ fontSize: 12, color: t.textDim }}>{sol.precioRango}</span>
        </div>
        {[['Video del producto', '3 min'], ['Demo en vivo', '5 min']].map(([lbl, dur]) => (
          <div key={lbl} style={{ position: 'relative', height: 150, borderRadius: 14, background: '#232338', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6, cursor: 'pointer' }}>
            <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconPlay size={24} color="#fff" /></div>
            <span style={{ color: '#fff', fontSize: 13, fontWeight: 650 }}>{lbl}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>{dur}</span>
          </div>
        ))}
        <button onClick={() => setCompartido(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', background: compartido ? t.successBg : t.surface, color: compartido ? t.success : t.text, border: `1px solid ${compartido ? t.success : t.border}`, borderRadius: 10, padding: '11px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', marginBottom: 14, fontFamily: theme.font }}>
          {compartido ? <><IconCheck size={16} color={t.success} /> Enviado al cliente por WhatsApp</> : <><IconShare size={16} color={t.text} /> Compartir video con el cliente</>}
        </button>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.success, marginBottom: 4 }}>Fuerte en</div>
        <div style={{ fontSize: 13, color: t.textDim, lineHeight: 1.45, marginBottom: 10 }}>{sol.fortalezas}</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.warning, marginBottom: 4 }}>Ojo con</div>
        <div style={{ fontSize: 13, color: t.textDim, lineHeight: 1.45, marginBottom: 12 }}>{sol.debilidades}</div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>Referencias (acá se compra por referencia)</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>{sol.referencias.map(r => <Chip key={r} label={r} color={t.accent} bg={t.accentBg} />)}</div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>Casos de uso</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>{sol.casosUso.map(c => <Chip key={c} label={c} />)}</div>
        <button onClick={() => setScreen('agendar')} style={bigBtn(t.cta)}>Le interesa — agendar reunión</button>
      </div>
    </>); }

    // ============ AGENDAR (dónde, cuándo, tipo, participantes) ============
    if (screen === 'agendar') return (<>
      {topBar('Agendar reunión', () => setScreen(sol ? 'solucion' : 'inicio'))}
      <div style={scroll}>
        <div style={{ fontSize: 13.5, color: t.textDim, lineHeight: 1.5, marginBottom: 16 }}>{sol ? <>Agenda la reunión para presentar <b style={{ color: t.text }}>{sol.nombre}</b>.</> : <>Agenda la primera reunión con <b style={{ color: t.text }}>{empresaCtx}</b>.</>}</div>
        {label('Cliente')}
        <input defaultValue={pEmpresa} style={inputSt} />
        {label('Persona de contacto')}
        <input defaultValue={pContacto} style={inputSt} />
        {label('Fecha y hora')}
        <input placeholder="Ej: martes 15, 10:00" style={inputSt} />
        {label('Tipo de reunión')}
        <select style={{ ...inputSt, appearance: 'auto' }}><option>Virtual</option><option>Presencial</option></select>
        {label('Lugar / link')}
        <input placeholder="Ej: oficinas del cliente, Meet…" style={inputSt} />
        {label('Participantes')}
        <input placeholder="Ej: Andrea Soto (CISO), gerente de riesgo" style={inputSt} />
        <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 5 }}>¿Hasta dónde acompañas este negocio?</div>
        <div style={{ fontSize: 11.5, color: t.textMuted, lineHeight: 1.45, marginBottom: 8 }}>Tu comisión depende de tu rol. La eliges tú, según tu disponibilidad.</div>
        {(Object.keys(NIVEL_LABEL) as NivelAsociado[]).map(n => (
          <button key={n} onClick={() => setNivel(n)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', textAlign: 'left', background: nivel === n ? t.accentBg : t.surface, border: `1.5px solid ${nivel === n ? t.accent : t.border}`, borderRadius: 10, padding: '10px 12px', marginBottom: 8, cursor: 'pointer', fontFamily: theme.font }}>
            <span style={{ fontSize: 13, fontWeight: nivel === n ? 700 : 500, color: nivel === n ? t.accent : t.text }}>{NIVEL_LABEL[n]}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, fontFamily: theme.fontMono }}>{nivelPct(n)}</span>
          </button>
        ))}
        <button onClick={() => setScreen('agendado')} style={{ ...bigBtn(t.cta), marginTop: 6 }}>Confirmar reunión</button>
      </div>
    </>);

    // ============ AGENDADO — ruteo + tarea portal marca ============
    if (screen === 'agendado') { const marca = sol ? marcaById(sol.marcaId)! : null; return (<>
      {topBar('Listo')}
      <div style={{ ...scroll, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: t.successBg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}><IconCheck size={32} color={t.success} /></div>
        <div style={{ fontSize: 18, fontWeight: 750, color: t.text, marginBottom: 8 }}>Reunión agendada</div>
        <div style={{ fontSize: 13.5, color: t.textDim, lineHeight: 1.5, marginBottom: 14, maxWidth: 270 }}>La oportunidad quedó registrada. Si el negocio se cierra, ganas tu comisión.</div>
        {marca && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: t.accentBg, borderRadius: 10, padding: '10px 14px', marginBottom: 10 }}>
            <IconArrow size={15} color={t.accent} /><span style={{ fontSize: 12, color: t.textDim }}>{marca.suscripcion === 'elevada' && marca.brandManager ? <>Enviada a <b style={{ color: t.text }}>{marca.brandManager}</b>, brand manager de {marca.nombre}</> : <>Enviada al back office y a <b style={{ color: t.text }}>{marca.nombre}</b></>}</span>
          </div>
        )}
        {marca && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, background: t.warningBg ?? t.surfaceAlt, border: `1px solid ${t.warning}`, borderRadius: 10, padding: '10px 14px', marginBottom: 20, maxWidth: 290, textAlign: 'left' }}>
            <span style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>⏳ <b style={{ color: t.text }}>Tarea pendiente del back office:</b> registrar la oportunidad en el portal de {marca.nombre}. El primero que registra tiene prioridad.</span>
          </div>
        )}
        <button onClick={() => setScreen('ops')} style={bigBtn(t.cta)}>Ver mis oportunidades</button>
        <button onClick={() => { setDolor(''); setScreen('inicio'); }} style={{ ...bigBtn(t.surface), color: t.accent, border: `1px solid ${t.border}`, marginTop: 10 }}>Registrar otra</button>
      </div>
    </>); }

    // ============ ETAPA 2 — CALIFICAR (go/no-go con score automático) ============
    if (screen === 'calificar' && opSel) return (<>
      {topBar('Calificar oportunidad', () => setScreen('ops'))}
      <div style={scroll}>
        <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{opSel.clienteFinal}</div>
        <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 12 }}>{opSel.ambito}</div>
        <div style={{ position: 'sticky', top: -16, zIndex: 3, background: t.bg, padding: '6px 0 10px', marginBottom: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
            <span style={{ fontSize: 12, color: t.textDim }}>{respondidas}/{CUESTIONARIO.length} respondidas</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: bandaColor, fontFamily: theme.fontMono }}>{score}/{SCORE_MAX}</span>
          </div>
          <Bar value={score} color={bandaColor} />
        </div>
        {CUESTIONARIO.map((q, qi) => (
          <div key={q.id} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 650, color: t.text, marginBottom: 7 }}>{qi + 1}. {q.titulo}</div>
            {q.opciones.map(([txt, pts]) => {
              const activo = respLabel[q.id] === txt;
              return (
                <button key={txt} onClick={() => { setResp(prev => ({ ...prev, [q.id]: pts })); setRespLabel(prev => ({ ...prev, [q.id]: txt })); }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', textAlign: 'left', background: activo ? t.accentBg : t.surface, border: `1.5px solid ${activo ? t.accent : t.border}`, borderRadius: 9, padding: '9px 11px', marginBottom: 6, cursor: 'pointer', fontFamily: theme.font }}>
                  <span style={{ fontSize: 12.5, fontWeight: activo ? 650 : 450, color: activo ? t.accent : t.textDim, lineHeight: 1.35 }}>{txt}</span>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: activo ? t.accent : t.textFaint, fontFamily: theme.fontMono, flexShrink: 0, marginLeft: 8 }}>+{pts}</span>
                </button>
              );
            })}
          </div>
        ))}
        <button onClick={() => setScreen('califResultado')} style={{ ...bigBtn(respondidas === CUESTIONARIO.length ? t.cta : t.borderStrong) }}>Ver resultado</button>
      </div>
    </>);

    if (screen === 'califResultado' && opSel) return (<>
      {topBar('Resultado', () => setScreen('calificar'))}
      <div style={{ ...scroll, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 30 }}>
        <ScoreRing value={score} size={92} label="go/no-go" />
        <div style={{ fontSize: 22, fontWeight: 800, color: bandaColor, margin: '14px 0 4px' }}>{banda}</div>
        <div style={{ fontSize: 13, color: t.textDim, lineHeight: 1.5, maxWidth: 280, marginBottom: 16 }}>
          {banda === 'GO' && <>Necesidad + presupuesto + urgencia. Se prioriza: pasa a <b style={{ color: t.text }}>maduración</b>.</>}
          {banda === 'REVISAR' && <>Falta información o madurez. Se trabaja antes de invertir fuerte — queda en <b style={{ color: t.text }}>calificación</b>.</>}
          {banda === 'NO-GO' && <>Sin presupuesto o sin compelling event. No se prioriza por ahora — vuelve a la cartera.</>}
        </div>
        {duplicada && (
          <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45, background: t.surfaceAlt, border: `1px solid ${t.warning}`, borderRadius: 10, padding: '10px 14px', marginBottom: 10, maxWidth: 290, textAlign: 'left' }}>⚠️ <b style={{ color: t.text }}>Posible duplicado:</b> ya existe una oportunidad para {opSel.clienteFinal} en {opSel.ambito}. Siempre es una sola — el primero que la registró tiene prioridad.</div>
        )}
        {banda !== 'NO-GO' && (
          <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45, background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 10, padding: '10px 14px', marginBottom: 18, maxWidth: 290, textAlign: 'left' }}>⏳ Se creó la tarea para el back office: <b style={{ color: t.text }}>registrar la oportunidad en el portal de la marca</b> (manual, con credenciales de Soluzona), visible hasta que alguien la marque realizada.</div>
        )}
        <button onClick={cerrarCalificacion} style={bigBtn(t.cta)}>Guardar calificación</button>
      </div>
    </>);

    // ============ ETAPA 3 — OBJECIONES EN LÍNEA (Agente IA #3) ============
    if (screen === 'objecion') return (<>
      {topBar('Manejar objeción', () => setScreen(opSel ? 'avance' : 'inicio'))}
      <div style={scroll}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: t.text }}>¿Qué te dijeron?</span>{iaTag}
        </div>
        <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5, marginBottom: 12 }}>Escribe la objeción tal como te la dijeron (o mándala por audio en plena reunión) y te doy salidas al instante.</div>
        <div style={{ background: t.surfaceAlt, borderRadius: 14, padding: 12, marginBottom: 12, border: `1px solid ${t.border}` }}>
          <textarea value={objTxt} onChange={e => { setObjTxt(e.target.value); setObjResp(false); }} rows={3} placeholder='Ej: "es muy caro, el directorio no va a aprobar ese monto este año"' style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: t.text, resize: 'none', fontFamily: theme.font, lineHeight: 1.45, boxSizing: 'border-box' }} />
        </div>
        <button onClick={() => { if (objTxt.trim()) setObjResp(true); }} style={{ ...bigBtn(objTxt.trim() ? t.cta : t.borderStrong), marginBottom: 16 }}>Dame salidas</button>
        {objResp && (<>
          {([
            ['Reencuadra el costo', 'No compares el precio contra cero: compáralo contra el costo de no resolver. Si la multa de la 21.719 llega a 4% de ingresos, la solución se paga sola. Pregunta: "¿cuánto les costaría un incidente el año que viene?"'],
            ['Baja el ticket de entrada', 'Existe una opción tier económico del mismo ámbito para partir este año y escalar el próximo (misma necesidad, distinto presupuesto). Propón partir con un alcance acotado.'],
            ['Usa la referencia', 'El banco peruano aprobó el mismo monto tras una llamada de referencia con su par. Ofrece coordinar esa llamada — acá se compra por referencia.'],
          ] as [string, string][]).map(([titulo, texto]) => (
            <div key={titulo} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 13, marginBottom: 9 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 }}>{titulo}</div>
              <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5 }}>{texto}</div>
            </div>
          ))}
          <div style={{ fontSize: 11, color: t.textMuted, textAlign: 'center', marginTop: 4 }}>Fuentes: skills de venta consultiva del equipo + repositorio de soluciones</div>
        </>)}
      </div>
    </>);

    // ============ MIS OPORTUNIDADES ============
    if (screen === 'ops') return (<>
      {topBar('Mis oportunidades')}
      <div style={scroll}>
        <div style={{ background: t.accentBg, borderRadius: 12, padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 11.5, color: t.textDim, marginBottom: 4 }}>Comisión potencial (si cierran)</div>
          <div style={{ fontSize: 24, fontWeight: 650, color: t.accent, fontFamily: theme.fontMono }}>{usdK(ops.filter(o => o.estado !== 'perdida').reduce((s, o) => s + comisionDeOportunidad(o), 0))}</div>
          <div style={{ fontSize: 11, color: t.textMuted, marginTop: 4 }}>Según tu rol en cada negocio: levantar 4% · desarrollar y cerrar 6% · todo 10%</div>
        </div>
        {ops.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 16px' }}>
            <div style={{ fontSize: 14, fontWeight: 650, color: t.text, marginBottom: 6 }}>Aún no tienes oportunidades</div>
            <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5, marginBottom: 16 }}>Cuando detectes un dolor en una conversación, regístralo y aparecerá acá.</div>
            <button onClick={() => setScreen('inicio')} style={{ ...bigBtn(t.cta), width: 'auto', padding: '11px 18px' }}>Registrar una oportunidad</button>
          </div>
        ) : ops.map(o => (
          <div key={o.id} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
            <button onClick={() => { setOpSel(o); setAvanceTxt(''); setScreen('avance'); }} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: theme.font }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ fontSize: 14, fontWeight: 650, color: t.text }}>{o.clienteFinal}</div>
                <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, fontFamily: theme.fontMono }}>{usdK(comisionDeOportunidad(o))}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '4px 0 6px', flexWrap: 'wrap' }}>
                <Chip label={ESTADO_LABEL[o.estado]} color={ESTADO_COLOR[o.estado]} bg={t.surfaceAlt} />
                <span style={{ fontSize: 11, color: t.textMuted }}>{NIVEL_LABEL[o.nivelAsociado]} · {nivelPct(o.nivelAsociado)}</span>
              </div>
              {o.proximaActividad && <div style={{ fontSize: 11.5, color: t.accent, fontWeight: 600 }}>→ {o.proximaActividad}</div>}
            </button>
            <div style={{ display: 'flex', gap: 7, marginTop: 9 }}>
              {(o.estado === 'prospeccion' || o.estado === 'calificacion') && (
                <button onClick={() => { setOpSel(o); setResp({}); setRespLabel({}); setScreen('calificar'); }} style={{ flex: 1, background: t.cta, color: '#fff', border: 'none', borderRadius: 7, padding: '8px', fontSize: 12, fontWeight: 650, cursor: 'pointer', fontFamily: theme.font }}>Calificar (go/no-go)</button>
              )}
              <button onClick={() => { setOpSel(o); setAvanceTxt(''); setScreen('avance'); }} style={{ flex: 1, background: t.surface, color: t.accent, border: `1px solid ${t.border}`, borderRadius: 7, padding: '8px', fontSize: 12, fontWeight: 650, cursor: 'pointer', fontFamily: theme.font }}>Registrar avance</button>
            </div>
          </div>
        ))}
      </div>
    </>);

    // ============ AVANCE (maduración: feedback, detractores, objeciones) ============
    if (screen === 'avance' && opSel) return (<>
      {topBar('Registrar avance', () => setScreen('ops'))}
      <div style={scroll}>
        <div style={{ fontSize: 15, fontWeight: 700, color: t.text }}>{opSel.clienteFinal}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '4px 0 14px' }}>
          <Chip label={ESTADO_LABEL[opSel.estado]} color={ESTADO_COLOR[opSel.estado]} bg={t.surfaceAlt} />
          <span style={{ fontSize: 11.5, color: t.textMuted }}>{opSel.ambito}</span>
        </div>
        <div style={{ fontSize: 12.5, color: t.textDim, lineHeight: 1.5, marginBottom: 12 }}>Cuéntame cómo va (por texto o audio). Queda registrado y el back office lo ve al toque.</div>
        <div style={{ background: t.surfaceAlt, borderRadius: 14, padding: 12, marginBottom: 12, border: grabando ? `1.5px solid ${t.danger}` : `1px solid ${t.border}` }}>
          <textarea value={avanceTxt} onChange={e => setAvanceTxt(e.target.value)} rows={3} placeholder="Ej: tuve la reunión, quedaron de revisar internamente y volvemos a hablar el jueves…" style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: 14, color: t.text, resize: 'none', fontFamily: theme.font, lineHeight: 1.45, boxSizing: 'border-box' }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button onClick={() => { if (!grabando) setGrabando(true); else { setGrabando(false); setAvanceTxt('Tuve la reunión, quedaron de revisarlo internamente; retomamos el jueves.'); } }} style={{ display: 'flex', alignItems: 'center', gap: 6, background: grabando ? t.danger : t.success, color: '#fff', border: 'none', borderRadius: 6, padding: '8px 14px', fontSize: 12.5, fontWeight: 650, cursor: 'pointer' }}>
              <IconMic size={16} color="#fff" />{grabando ? 'Grabando… toca para transcribir' : 'Audio'}
            </button>
          </div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 5 }}>¿Alguien se mostró en contra o a favor?</div>
        <div style={{ fontSize: 11.5, color: t.textMuted, lineHeight: 1.45, marginBottom: 8 }}>Marca detractores y facilitadores — con eso se arma el material para bajar objeciones.</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
          {detractores.map(d => <Chip key={d} label={d} color={d.startsWith('👍') ? t.success : t.danger} bg={t.surfaceAlt} />)}
        </div>
        <div style={{ display: 'flex', gap: 7, marginBottom: 16 }}>
          <button onClick={() => setDetractores(prev => [...prev, '👎 Gerente TI (detractor)'])} style={{ flex: 1, background: t.surface, color: t.danger, border: `1px solid ${t.border}`, borderRadius: 8, padding: '9px', fontSize: 12, fontWeight: 650, cursor: 'pointer', fontFamily: theme.font }}>+ Detractor</button>
          <button onClick={() => setDetractores(prev => [...prev, '👍 Sponsor de riesgo (facilitador)'])} style={{ flex: 1, background: t.surface, color: t.success, border: `1px solid ${t.border}`, borderRadius: 8, padding: '9px', fontSize: 12, fontWeight: 650, cursor: 'pointer', fontFamily: theme.font }}>+ Facilitador</button>
        </div>
        <button onClick={() => { setObjTxt(''); setObjResp(false); setScreen('objecion'); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, width: '100%', background: t.accentBg, color: t.accent, border: `1px solid ${t.accent}`, borderRadius: 8, padding: '10px', fontSize: 12.5, fontWeight: 650, cursor: 'pointer', marginBottom: 12, fontFamily: theme.font }}><IconSpark size={14} color={t.accent} /> ¿Te pusieron una objeción? Manéjala con IA</button>
        <button onClick={() => {
          if (!avanceTxt.trim()) return;
          setOps(prev => prev.map(o => o.id === opSel.id ? { ...o, proximaActividad: avanceTxt.slice(0, 60) } : o));
          setScreen('ops');
        }} style={bigBtn(avanceTxt.trim() ? t.cta : t.borderStrong)}>Guardar avance</button>
      </div>
    </>);

    // ============ PERFIL ============
    if (screen === 'perfil') return (<>
      {topBar('Mi perfil')}
      <div style={scroll}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: t.accentBg, color: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 750, fontSize: 19 }}>{advisor.nombre.split(' ').map(p => p[0]).slice(0, 2).join('')}</div>
          <div><div style={{ fontSize: 16, fontWeight: 700, color: t.text }}>{advisor.nombre}</div><div style={{ fontSize: 12, color: t.textMuted }}>{advisor.titulo}</div></div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}><span style={{ color: t.textDim }}>Mi score de advisor</span><span style={{ fontWeight: 700, color: scoreColor(advisor.rankingScore) }}>{advisor.rankingScore}/100</span></div>
          <Bar value={advisor.rankingScore} color={scoreColor(advisor.rankingScore)} />
          <div style={{ fontSize: 11, color: t.textMuted, marginTop: 6 }}>Mejor score = más leads asignados. Se calcula con tu red, tu experiencia B2B consultiva y tu capacidad de ejecución.</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 6 }}>Ámbitos que califico</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>{advisor.ambitos.map(x => <Chip key={x} label={x} color={t.accent} bg={t.accentBg} />)}</div>
        <div style={{ fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 4 }}>Mi red de confianza</div>
        <div style={{ fontSize: 11.5, color: t.textMuted, lineHeight: 1.45, marginBottom: 8 }}>Tu red son <b style={{ color: t.textDim }}>personas</b>, no empresas: si cambian de empresa, tu relación va con ellas. Mientras más completa, mejores leads te asignamos.</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {red.map(r => <Chip key={r} label={r} />)}
          {red.length === 0 && <span style={{ fontSize: 12, color: t.textFaint }}>Aún no has cargado contactos.</span>}
        </div>
        <div style={{ background: t.surfaceAlt, border: `1px solid ${t.border}`, borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.text, marginBottom: 8 }}>Agregar contacto de confianza</div>
          <input value={redNombre} onChange={e => setRedNombre(e.target.value)} placeholder="Nombre (ej: Andrea Soto)" style={{ ...inputSt, marginBottom: 8, fontSize: 13.5 }} />
          <input value={redCargo} onChange={e => setRedCargo(e.target.value)} placeholder="Cargo y empresa (ej: CISO, Banco Estado)" style={{ ...inputSt, fontSize: 13.5 }} />
          <button onClick={agregarContacto} style={{ ...bigBtn(redNombre.trim() ? t.cta : t.borderStrong), padding: '11px' }}>Agregar a mi red</button>
        </div>
      </div>
    </>);

    return null;
  };

  const navItems: [Screen, string, any][] = [['inicio', 'Inicio', IconHome], ['ops', 'Oportunidades', IconCoin], ['perfil', 'Perfil', IconProfile]];
  const activeNav: Screen = (['reco', 'solucion', 'agendar', 'agendado', 'buscando', 'prospecto', 'prospectoOk', 'prepLoading', 'prepBrief', 'objecion'] as Screen[]).includes(screen) ? 'inicio' : (screen === 'avance' || screen === 'calificar' || screen === 'califResultado' ? 'ops' : screen);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
      <div style={{ width: 380, height: 760, maxHeight: 'calc(100vh - 40px)', background: t.bg, borderRadius: 40, border: `10px solid #1a1a2e`, boxShadow: theme.shadowLg, overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 130, height: 22, background: '#1a1a2e', borderRadius: '0 0 16px 16px', zIndex: 5 }} />
        {body()}
        <div style={{ display: 'flex', borderTop: `1px solid ${t.border}`, background: t.surface, flexShrink: 0 }}>
          {navItems.map(([id, label, Icon]) => {
            const on = activeNav === id;
            return (
              <button key={id} onClick={() => setScreen(id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '10px 0 14px', border: 'none', background: 'none', cursor: 'pointer', color: on ? t.accent : t.textMuted }}>
                <Icon size={21} color={on ? t.accent : t.textMuted} /><span style={{ fontSize: 10.5, fontWeight: on ? 700 : 500 }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
