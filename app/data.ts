// ============================================================
// Tipos + seed del prototipo (datos de ejemplo, en memoria).
// Modelo tripartito Soluzona: advisors ↔ Soluzona ↔ marcas.
// El match es dolor del cliente → solución rankeada.
// ============================================================

export type Ambito =
  | 'Prevención de Fraude' | 'Identidad Digital' | 'AML'
  | 'Privacidad y Datos' | 'Gobierno de IA';

export type AdvisorEstado = 'activo' | 'revision';

export interface Advisor {
  id: string;
  nombre: string;
  titulo: string;
  ambitos: Ambito[];       // ámbitos para los que califica
  red: string[];           // relaciones / cuentas de confianza
  ciudad: string;
  rankingScore: number;    // gamificación tipo Uber (secundario)
  oportunidadesAbiertas: number;
  negociosCerrados: number;
  estado: AdvisorEstado;
}

export type SuscripcionMarca = 'basica' | 'elevada';

export interface Marca {
  id: string;
  nombre: string;
  ambito: Ambito;
  descripcion: string;
  comisionPct: number;     // comisión marca → Soluzona (capa separada del advisor)
  incentivo?: string;      // ej "USD 200 por reunión"
  suscripcion: SuscripcionMarca;
  brandManager?: string;   // solo suscripción elevada — personal de Soluzona, no un advisor
}

export interface Solucion {
  id: string;
  marcaId: string;
  nombre: string;
  ambito: Ambito;
  casosUso: string[];
  fortalezas: string;
  debilidades: string;
  referencias: string[];
  plazoImplementacion: string;
  tier: 1 | 2 | 3;          // 1 = económica, 2 = media, 3 = premium
  precioRango: string;      // referencia de precio (la gama por presupuesto)
}

export const tierLabel = (t: number) => t === 3 ? '$$$' : t === 2 ? '$$' : '$';

export type FunnelEstado =
  | 'prospeccion' | 'calificacion' | 'maduracion' | 'propuesta' | 'negociacion' | 'ganada' | 'perdida';

export interface Calificacion {
  tienePresupuesto: boolean;
  montoPresupuesto?: number;   // USD/año
  esDecisor: boolean;
  compellingEvent?: string;    // qué lo obliga a decidir
  score: number;               // 0-100 go/no-go
}

// Nivel del asociado en el deal (su elección: relacionamiento vs dedicación) — def. 10-jul.
export type NivelAsociado = 'levanta' | 'cierra' | 'endToEnd';

export interface Oportunidad {
  id: string;
  advisorId: string;
  nivelAsociado: NivelAsociado;
  clienteFinal: string;
  industria: string;
  dolor: string;               // necesidad del cliente (texto/audio)
  ambito: Ambito;
  estado: FunnelEstado;
  calificacion: Calificacion;
  origen: 'app' | 'whatsapp';
  montoEstimado: number;       // USD
  proximaActividad?: string;
  actualizado: string;
}

export interface MatchSolucion {
  solucionId: string;
  score: number;               // 0-100
  motivo: string;
}

export interface FeedCard {
  id: string;
  tipo: 'seguimiento' | 'match' | 'calificacion' | 'incentivo';
  titulo: string;
  detalle: string;
  cta: string;
}

export interface Cita { fuente: string; ref: string; }
export interface ChatMsg { id: string; rol: 'user' | 'assistant'; texto: string; citas?: Cita[]; }

// ---------- Formato ----------
export const usd = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
export const usdK = (n: number) => n >= 1000 ? '$' + (n / 1000).toLocaleString('en-US', { maximumFractionDigits: 0 }) + 'K' : usd(n);

// ---------- Seed: marcas y soluciones (portafolio) ----------
export const MARCAS: Marca[] = [
  { id: 'ma1', nombre: 'FraudGuard', ambito: 'Prevención de Fraude', descripcion: 'Motor de fraude transaccional en tiempo real.', comisionPct: 18, incentivo: 'USD 200 por reunión calificada', suscripcion: 'elevada', brandManager: 'Carolina Díaz' },
  { id: 'ma2', nombre: 'SentinelRisk', ambito: 'Prevención de Fraude', descripcion: 'Detección de fraude por ingeniería social y device.', comisionPct: 16, suscripcion: 'basica' },
  { id: 'ma3', nombre: 'IDVerify', ambito: 'Identidad Digital', descripcion: 'Biometría conductual y verificación de identidad.', comisionPct: 20, suscripcion: 'elevada', brandManager: 'Rodrigo Salas' },
  { id: 'ma4', nombre: 'CleanLedger', ambito: 'AML', descripcion: 'Anti money laundering y monitoreo de transacciones.', comisionPct: 17, suscripcion: 'basica' },
  { id: 'ma5', nombre: 'DataShield', ambito: 'Privacidad y Datos', descripcion: 'Protección de datos personales y cumplimiento normativo.', comisionPct: 15, incentivo: 'USD 150 por reunión', suscripcion: 'basica' },
  { id: 'ma6', nombre: 'AIGovern', ambito: 'Gobierno de IA', descripcion: 'Gobierno y control de modelos de IA en producción.', comisionPct: 19, suscripcion: 'basica' },
];

export const SOLUCIONES: Solucion[] = [
  { id: 'so1', marcaId: 'ma1', nombre: 'FraudGuard Core', ambito: 'Prevención de Fraude', casosUso: ['Fraude con tarjeta no presente', 'Fraude transaccional online'], fortalezas: 'Muy fuerte en scoring transaccional en tiempo real y baja latencia.', debilidades: 'Menos maduro en fraude por ingeniería social.', referencias: ['Banco grande (CL)', 'Fintech (MX)'], plazoImplementacion: '3-4 meses', tier: 3, precioRango: 'USD 400–800K/año' },
  { id: 'so2', marcaId: 'ma2', nombre: 'SentinelRisk Social', ambito: 'Prevención de Fraude', casosUso: ['Fraude por ingeniería social', 'Cuentas comprometidas / device robado'], fortalezas: 'Líder en fraude por ingeniería social y análisis de dispositivo.', debilidades: 'Requiere más datos de comportamiento para calibrar.', referencias: ['Banco (PE)'], plazoImplementacion: '4-6 meses', tier: 2, precioRango: 'USD 250–500K/año' },
  { id: 'so7', marcaId: 'ma1', nombre: 'GuardLite', ambito: 'Prevención de Fraude', casosUso: ['Reglas de fraude básicas', 'Alertas transaccionales'], fortalezas: 'Opción económica y rápida de implementar; buena para empezar.', debilidades: 'Cobertura limitada, sin machine learning avanzado.', referencias: ['Fintech (CL)'], plazoImplementacion: '1-2 meses', tier: 1, precioRango: 'USD 80–180K/año' },
  { id: 'so3', marcaId: 'ma3', nombre: 'IDVerify Onboarding', ambito: 'Identidad Digital', casosUso: ['Onboarding digital seguro', 'Verificación biométrica'], fortalezas: 'Biometría conductual precisa, buena UX de onboarding.', debilidades: 'Costo más alto por verificación.', referencias: ['Fintech (CL)', 'Banco (CO)'], plazoImplementacion: '2-3 meses', tier: 3, precioRango: 'USD 200–450K/año' },
  { id: 'so8', marcaId: 'ma3', nombre: 'QuickID', ambito: 'Identidad Digital', casosUso: ['Verificación de identidad básica', 'Validación documental'], fortalezas: 'Económica, integración simple por API.', debilidades: 'Sin biometría conductual; más fricción para el usuario.', referencias: ['Fintech (MX)'], plazoImplementacion: '3-5 semanas', tier: 1, precioRango: 'USD 60–120K/año' },
  { id: 'so4', marcaId: 'ma4', nombre: 'CleanLedger AML', ambito: 'AML', casosUso: ['Monitoreo AML', 'Reportes regulatorios UAF'], fortalezas: 'Cobertura regulatoria LatAm y motor de reglas flexible.', debilidades: 'Configuración inicial extensa.', referencias: ['Banco (CL)'], plazoImplementacion: '5-7 meses', tier: 3, precioRango: 'USD 350–700K/año' },
  { id: 'so5', marcaId: 'ma5', nombre: 'DataShield Privacy', ambito: 'Privacidad y Datos', casosUso: ['Cumplimiento ley de protección de datos', 'Gobierno de datos personales'], fortalezas: 'Alineado a la ley 21.719; despliegue rápido.', debilidades: 'Menos foco en datos no estructurados.', referencias: ['Retail financiero (CL)'], plazoImplementacion: '2-4 meses', tier: 2, precioRango: 'USD 150–300K/año' },
  { id: 'so6', marcaId: 'ma6', nombre: 'AIGovern Control', ambito: 'Gobierno de IA', casosUso: ['Control de modelos en producción', 'Auditoría de decisiones de IA'], fortalezas: 'Trazabilidad de modelos y explicabilidad.', debilidades: 'Categoría nueva, pocas referencias locales.', referencias: ['Banco (BR)'], plazoImplementacion: '4-5 meses', tier: 2, precioRango: 'USD 250–500K/año' },
];

// ---------- Seed: advisors ----------
export const ADVISORS: Advisor[] = [
  { id: 'ad1', nombre: 'Eduardo Beltrán', titulo: 'Trusted advisor · ex banca', ambitos: ['Prevención de Fraude', 'Identidad Digital', 'AML'], red: ['CISO Banco de Chile', 'Gerente riesgo Falabella'], ciudad: 'Santiago', rankingScore: 96, oportunidadesAbiertas: 5, negociosCerrados: 12, estado: 'activo' },
  { id: 'ad2', nombre: 'Cristian Ojeda', titulo: 'Gerente general · advisor', ambitos: ['Privacidad y Datos', 'Gobierno de IA', 'Prevención de Fraude'], red: ['Banca Panamá', 'Transbank'], ciudad: 'Santiago', rankingScore: 90, oportunidadesAbiertas: 4, negociosCerrados: 9, estado: 'activo' },
  { id: 'ad3', nombre: 'Javier Rubinsztein', titulo: 'Advisor senior', ambitos: ['Identidad Digital', 'AML'], red: ['Fintech (CL)', 'Banco (CO)'], ciudad: 'Santiago', rankingScore: 84, oportunidadesAbiertas: 3, negociosCerrados: 6, estado: 'activo' },
  { id: 'ad4', nombre: 'Mario Barrera', titulo: 'Advisor · especialista fraude', ambitos: ['Prevención de Fraude', 'AML'], red: ['Banca (PE)', 'Banca (PA)'], ciudad: 'Santiago', rankingScore: 88, oportunidadesAbiertas: 4, negociosCerrados: 8, estado: 'activo' },
  { id: 'ad5', nombre: 'Nuevo asociado', titulo: 'Advisor en incorporación', ambitos: ['Privacidad y Datos'], red: [], ciudad: 'Santiago', rankingScore: 12, oportunidadesAbiertas: 0, negociosCerrados: 0, estado: 'revision' },
];

// ---------- Seed: oportunidades ----------
export const OPORTUNIDADES: Oportunidad[] = [
  { id: 'op1', advisorId: 'ad1', nivelAsociado: 'endToEnd', clienteFinal: 'Banco de Chile', industria: 'Banca', dolor: 'El motor de fraude actual deja pasar mucho fraude por ingeniería social; necesitan reforzar antes de la próxima auditoría.', ambito: 'Prevención de Fraude', estado: 'maduracion', calificacion: { tienePresupuesto: true, montoPresupuesto: 600000, esDecisor: true, compellingEvent: 'Auditoría regulatoria en 4 meses', score: 92 }, origen: 'whatsapp', montoEstimado: 1400000, proximaActividad: 'Demo con equipo de riesgo', actualizado: '2026-07-09' },
  { id: 'op2', advisorId: 'ad2', nivelAsociado: 'cierra', clienteFinal: 'Banco Panamá', industria: 'Banca', dolor: 'Órdenes de clientes de alto patrimonio llegan por WhatsApp sin quedar registradas; necesitan control y trazabilidad.', ambito: 'Privacidad y Datos', estado: 'propuesta', calificacion: { tienePresupuesto: true, montoPresupuesto: 400000, esDecisor: false, compellingEvent: 'Riesgo operacional en wealth management', score: 78 }, origen: 'app', montoEstimado: 900000, proximaActividad: 'Ajustar propuesta económica', actualizado: '2026-07-08' },
  { id: 'op3', advisorId: 'ad3', nivelAsociado: 'endToEnd', clienteFinal: 'Fintech Andes', industria: 'Fintech', dolor: 'Onboarding con mucho fraude de identidad; pierden usuarios buenos por fricción.', ambito: 'Identidad Digital', estado: 'calificacion', calificacion: { tienePresupuesto: true, montoPresupuesto: 250000, esDecisor: true, compellingEvent: 'Meta de crecimiento del directorio', score: 71 }, origen: 'whatsapp', montoEstimado: 650000, proximaActividad: 'Discovery técnico', actualizado: '2026-07-10' },
  { id: 'op4', advisorId: 'ad4', nivelAsociado: 'endToEnd', clienteFinal: 'Banco Perú', industria: 'Banca', dolor: 'Necesitan cumplir nueva normativa AML; el sistema actual no genera los reportes exigidos.', ambito: 'AML', estado: 'negociacion', calificacion: { tienePresupuesto: true, montoPresupuesto: 800000, esDecisor: true, compellingEvent: 'Normativa AML obligatoria (multa por incumplir)', score: 95 }, origen: 'whatsapp', montoEstimado: 2100000, proximaActividad: 'Cierre con mesa de compra', actualizado: '2026-07-07' },
  { id: 'op5', advisorId: 'ad1', nivelAsociado: 'levanta', clienteFinal: 'Cencosud Financiero', industria: 'Retail financiero', dolor: 'Deben adecuarse a la ley 21.719 de protección de datos antes de diciembre.', ambito: 'Privacidad y Datos', estado: 'prospeccion', calificacion: { tienePresupuesto: false, esDecisor: false, compellingEvent: 'Ley 21.719 entra en vigencia en diciembre', score: 34 }, origen: 'app', montoEstimado: 500000, proximaActividad: 'Confirmar presupuesto y decisor', actualizado: '2026-07-10' },
  { id: 'op6', advisorId: 'ad2', nivelAsociado: 'endToEnd', clienteFinal: 'Banco Brasil Sur', industria: 'Banca', dolor: 'Usan modelos de IA para crédito sin control ni trazabilidad; el regulador lo está mirando.', ambito: 'Gobierno de IA', estado: 'ganada', calificacion: { tienePresupuesto: true, montoPresupuesto: 500000, esDecisor: true, compellingEvent: 'Presión regulatoria', score: 88 }, origen: 'app', montoEstimado: 1200000, actualizado: '2026-06-20' },
];

export const FEED: FeedCard[] = [
  { id: 'fc1', tipo: 'match', titulo: 'Solución sugerida (94%)', detalle: 'Para el dolor de Banco de Chile (fraude por ingeniería social), SentinelRisk Social es el mejor calce. Ver el ranking completo.', cta: 'Ver match' },
  { id: 'fc2', tipo: 'seguimiento', titulo: 'Oportunidad sin avance', detalle: 'Fintech Andes lleva 2 días sin próxima actividad definida. El advisor debe agendar el discovery.', cta: 'Ver oportunidad' },
  { id: 'fc3', tipo: 'calificacion', titulo: 'Oportunidad sin calificar bien', detalle: 'Cencosud Financiero tiene score 34: sin presupuesto confirmado ni decisor. Definir go/no-go.', cta: 'Calificar' },
  { id: 'fc4', tipo: 'incentivo', titulo: 'Incentivo de marca activo', detalle: 'FraudGuard paga USD 200 por reunión calificada. 3 cuentas potenciales en tu cartera.', cta: 'Ver cuentas' },
];

export const CHAT_SEED: ChatMsg[] = [
  { id: 'c1', rol: 'user', texto: 'El cliente tiene mucho fraude por ingeniería social en un banco. ¿Qué solución le ofrezco?' },
  { id: 'c2', rol: 'assistant', texto: 'Para fraude por ingeniería social, SentinelRisk Social es el mejor calce (líder en ese vector, análisis de dispositivo). FraudGuard Core queda segundo: muy fuerte en transaccional pero menos maduro en ingeniería social. Antes de avanzar, califica la oportunidad: ¿hay presupuesto, es el decisor, hay un compelling event?', citas: [{ fuente: 'Solución', ref: 'SentinelRisk Social · 94%' }, { fuente: 'Solución', ref: 'FraudGuard Core · 71%' }, { fuente: 'Skill', ref: 'Fraude ingeniería social vs transaccional' }] },
];

export const ADVISOR_ACTUAL = 'ad1';

// Comisiones del advisor sobre el deal (solo si cierra) — def. reunión 10-jul.
export const TASAS_COMISION: Record<NivelAsociado, number> = { levanta: 0.04, cierra: 0.06, endToEnd: 0.10 };
export const NIVEL_LABEL: Record<NivelAsociado, string> = {
  levanta: 'Levanta la oportunidad', cierra: 'Desarrolla y cierra', endToEnd: 'End-to-end',
};
export const nivelPct = (n: NivelAsociado) => Math.round(TASAS_COMISION[n] * 100) + '%';
export const comisionAdvisor = (monto: number, tasa: number) => Math.round(monto * tasa);

// Helpers
export const marcaById = (id: string) => MARCAS.find(m => m.id === id);
export const solucionById = (id: string) => SOLUCIONES.find(s => s.id === id);
export const advisorById = (id: string) => ADVISORS.find(a => a.id === id);
// Comisión del advisor por la oportunidad: % del deal según su nivel, solo si cierra.
export const comisionDeOportunidad = (o: Oportunidad) =>
  comisionAdvisor(o.montoEstimado, TASAS_COMISION[o.nivelAsociado]);

// Motor de match (prototipo): rankea soluciones del ámbito por keywords del dolor.
export function rankearSoluciones(ambito: Ambito, dolor: string): MatchSolucion[] {
  const low = dolor.toLowerCase();
  const cands = SOLUCIONES.filter(s => s.ambito === ambito);
  return cands.map(s => {
    let score = 60;
    const uso = s.casosUso.join(' ').toLowerCase();
    for (const kw of ['ingeniería social', 'transaccional', 'tarjeta', 'onboarding', 'aml', 'reporte', 'privacidad', 'datos', 'ia', 'modelo']) {
      if (low.includes(kw) && (uso.includes(kw) || s.fortalezas.toLowerCase().includes(kw))) score += 12;
    }
    score = Math.min(98, score);
    return { solucionId: s.id, score, motivo: s.fortalezas };
  }).sort((a, b) => b.score - a.score);
}
