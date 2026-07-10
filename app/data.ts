// ============================================================
// Tipos + seed del prototipo (datos de ejemplo, en memoria).
// No consume Tablas Dinámicas todavía — es el mockup navegable.
// ============================================================

export type Vertical =
  | 'Ciberseguridad' | 'Arquitectura Cloud' | 'Bases de Datos'
  | 'Data & IA' | 'Redes' | 'ERP';

export type VendedorEstado = 'activo' | 'revision' | 'suspendido';

export interface Vendedor {
  id: string;
  nombre: string;
  titulo: string;          // rol/seniority declarado
  verticales: Vertical[];
  empresas: string[];      // empresas donde trabajó (señal)
  linkedin: string;
  contactosSenior: number; // tamaño de red declarada/verificada
  dealsCerrados: number;
  scoreSeniority: number;  // 0-100
  scoreRed: number;        // 0-100
  estado: VendedorEstado;
  ciudad: string;
}

export interface Vendor {
  id: string;
  nombre: string;
  descripcion: string;
  productos: string[];
  verticalesObjetivo: Vertical[];
  ticketMin: number;       // USD
  ticketMax: number;       // USD
  comisionPct: number;     // %
}

export type DealEstado =
  | 'lead_registrado' | 'reunion_agendada' | 'calificado_por_vendor'
  | 'cerrado' | 'perdido';

export type ComisionEstado =
  | 'pendiente' | 'confirmada' | 'cobrada_al_vendor' | 'pagada_al_vendedor';

export interface Deal {
  id: string;
  vendedorId: string;
  vendorId: string;
  clienteFinal: string;
  vertical: Vertical;
  montoEstimado: number;   // USD
  estado: DealEstado;
  comisionEstado: ComisionEstado;
  fechaReunion?: string;   // YYYY-MM-DD
  origen: 'whatsapp' | 'web';
  ultimoAvance: string;
  actualizado: string;     // YYYY-MM-DD
}

export interface Match {
  id: string;
  vendedorId: string;
  vendorId: string;
  scoreMatch: number;      // 0-100
  motivo: string;
  estado: 'sugerido' | 'aceptado' | 'rechazado';
}

export interface FeedCard {
  id: string;
  tipo: 'alerta' | 'match' | 'comision' | 'perfilado';
  titulo: string;
  detalle: string;
  cta: string;
}

export interface Cita { fuente: string; ref: string; }
export interface ChatMsg {
  id: string;
  rol: 'user' | 'assistant';
  texto: string;
  citas?: Cita[];
}

// ---------- Formato ----------
export const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
export const usdK = (n: number) =>
  n >= 1000 ? '$' + (n / 1000).toLocaleString('en-US', { maximumFractionDigits: 0 }) + 'K' : usd(n);

// ---------- Seed ----------
export const VENDORS: Vendor[] = [
  { id: 'vd1', nombre: 'Aegis Security', descripcion: 'Plataforma EDR/XDR y respuesta a incidentes.', productos: ['Aegis XDR', 'Aegis MDR', 'Aegis Cloud Posture'], verticalesObjetivo: ['Ciberseguridad'], ticketMin: 500000, ticketMax: 2500000, comisionPct: 18 },
  { id: 'vd2', nombre: 'NimbusArq', descripcion: 'Migración y arquitectura cloud enterprise.', productos: ['Nimbus Migrate', 'Nimbus Landing Zone', 'Nimbus FinOps'], verticalesObjetivo: ['Arquitectura Cloud', 'Redes'], ticketMin: 600000, ticketMax: 4000000, comisionPct: 15 },
  { id: 'vd3', nombre: 'VaultDB', descripcion: 'Plataforma de datos y bases de datos gestionadas.', productos: ['VaultDB Core', 'VaultDB Replica', 'VaultDB Vault'], verticalesObjetivo: ['Bases de Datos', 'Data & IA'], ticketMin: 500000, ticketMax: 3000000, comisionPct: 20 },
  { id: 'vd4', nombre: 'Cortex AI', descripcion: 'Analytics y modelos de IA para enterprise.', productos: ['Cortex Insights', 'Cortex Copilot', 'Cortex Forecast'], verticalesObjetivo: ['Data & IA'], ticketMin: 700000, ticketMax: 3500000, comisionPct: 20 },
  { id: 'vd5', nombre: 'MeshNet', descripcion: 'SD-WAN y seguridad de red distribuida.', productos: ['MeshNet Edge', 'MeshNet SASE'], verticalesObjetivo: ['Redes', 'Ciberseguridad'], ticketMin: 500000, ticketMax: 2000000, comisionPct: 16 },
  { id: 'vd6', nombre: 'NexusERP', descripcion: 'ERP modular para grandes operaciones.', productos: ['Nexus Finance', 'Nexus Supply', 'Nexus HR'], verticalesObjetivo: ['ERP'], ticketMin: 800000, ticketMax: 4000000, comisionPct: 14 },
];

export const VENDEDORES: Vendedor[] = [
  { id: 've1', nombre: 'Rodrigo Fuentes', titulo: 'Ex-CISO, asesor de seguridad', verticales: ['Ciberseguridad'], empresas: ['Banco Falabella', 'Entel'], linkedin: 'in/rodrigofuentes', contactosSenior: 34, dealsCerrados: 7, scoreSeniority: 92, scoreRed: 88, estado: 'activo', ciudad: 'Santiago' },
  { id: 've2', nombre: 'Valentina Rojas', titulo: 'Arquitecta Cloud, ex-Accenture', verticales: ['Arquitectura Cloud', 'Redes'], empresas: ['Accenture', 'AWS'], linkedin: 'in/valentinarojas', contactosSenior: 41, dealsCerrados: 5, scoreSeniority: 85, scoreRed: 90, estado: 'activo', ciudad: 'Santiago' },
  { id: 've3', nombre: 'Matías Herrera', titulo: 'Consultor de datos, ex-Oracle', verticales: ['Bases de Datos', 'Data & IA'], empresas: ['Oracle', 'SONDA'], linkedin: 'in/matiasherrera', contactosSenior: 28, dealsCerrados: 4, scoreSeniority: 80, scoreRed: 72, estado: 'activo', ciudad: 'Valparaíso' },
  { id: 've4', nombre: 'Camila Soto', titulo: 'Lead de Data & IA', verticales: ['Data & IA'], empresas: ['MercadoLibre', 'Cornershop'], linkedin: 'in/camilasoto', contactosSenior: 22, dealsCerrados: 3, scoreSeniority: 76, scoreRed: 68, estado: 'activo', ciudad: 'Santiago' },
  { id: 've5', nombre: 'Andrés Molina', titulo: 'Ingeniero de redes senior, ex-Cisco', verticales: ['Redes'], empresas: ['Cisco', 'Movistar'], linkedin: 'in/andresmolina', contactosSenior: 30, dealsCerrados: 6, scoreSeniority: 83, scoreRed: 79, estado: 'activo', ciudad: 'Concepción' },
  { id: 've6', nombre: 'Francisca Vidal', titulo: 'Consultora ERP, ex-SAP', verticales: ['ERP'], empresas: ['SAP', 'CMPC'], linkedin: 'in/franciscavidal', contactosSenior: 26, dealsCerrados: 4, scoreSeniority: 81, scoreRed: 74, estado: 'activo', ciudad: 'Santiago' },
  { id: 've7', nombre: 'Ignacio Peña', titulo: 'Consultor de seguridad', verticales: ['Ciberseguridad'], empresas: ['—'], linkedin: 'in/ignaciopena', contactosSenior: 0, dealsCerrados: 0, scoreSeniority: 44, scoreRed: 0, estado: 'revision', ciudad: 'Santiago' },
];

export const DEALS: Deal[] = [
  { id: 'dl1', vendedorId: 've1', vendorId: 'vd1', clienteFinal: 'Banco de Chile', vertical: 'Ciberseguridad', montoEstimado: 1400000, estado: 'cerrado', comisionEstado: 'confirmada', fechaReunion: '2026-05-12', origen: 'whatsapp', ultimoAvance: 'Contrato firmado, comienza rollout XDR.', actualizado: '2026-07-02' },
  { id: 'dl2', vendedorId: 've2', vendorId: 'vd2', clienteFinal: 'Latam Airlines', vertical: 'Arquitectura Cloud', montoEstimado: 3200000, estado: 'calificado_por_vendor', comisionEstado: 'pendiente', fechaReunion: '2026-07-08', origen: 'whatsapp', ultimoAvance: 'Vendor validó alcance, propuesta en revisión legal.', actualizado: '2026-07-09' },
  { id: 'dl3', vendedorId: 've3', vendorId: 'vd3', clienteFinal: 'Falabella Retail', vertical: 'Bases de Datos', montoEstimado: 900000, estado: 'reunion_agendada', comisionEstado: 'pendiente', fechaReunion: '2026-07-15', origen: 'web', ultimoAvance: 'Reunión técnica agendada con el equipo de datos.', actualizado: '2026-07-09' },
  { id: 'dl4', vendedorId: 've1', vendorId: 'vd5', clienteFinal: 'Codelco', vertical: 'Redes', montoEstimado: 1800000, estado: 'lead_registrado', comisionEstado: 'pendiente', origen: 'whatsapp', ultimoAvance: 'Contacto inicial con gerente de infraestructura.', actualizado: '2026-07-10' },
  { id: 'dl5', vendedorId: 've4', vendorId: 'vd4', clienteFinal: 'Cencosud', vertical: 'Data & IA', montoEstimado: 2100000, estado: 'reunion_agendada', comisionEstado: 'pendiente', fechaReunion: '2026-07-14', origen: 'whatsapp', ultimoAvance: 'Interés en Cortex Forecast para demanda retail.', actualizado: '2026-07-08' },
  { id: 'dl6', vendedorId: 've5', vendorId: 'vd2', clienteFinal: 'Entel', vertical: 'Redes', montoEstimado: 1200000, estado: 'cerrado', comisionEstado: 'pagada_al_vendedor', fechaReunion: '2026-04-20', origen: 'web', ultimoAvance: 'Deal cerrado y comisión pagada.', actualizado: '2026-06-15' },
  { id: 'dl7', vendedorId: 've6', vendorId: 'vd6', clienteFinal: 'CMPC', vertical: 'ERP', montoEstimado: 2600000, estado: 'calificado_por_vendor', comisionEstado: 'pendiente', fechaReunion: '2026-07-03', origen: 'whatsapp', ultimoAvance: 'Vendor calificó, esperando presupuesto FY27.', actualizado: '2026-07-07' },
  { id: 'dl8', vendedorId: 've2', vendorId: 'vd2', clienteFinal: 'Ripley', vertical: 'Arquitectura Cloud', montoEstimado: 750000, estado: 'perdido', comisionEstado: 'pendiente', origen: 'web', ultimoAvance: 'Cliente pausó el proyecto por presupuesto.', actualizado: '2026-06-28' },
];

export const MATCHES: Match[] = [
  { id: 'mt1', vendedorId: 've1', vendorId: 'vd1', scoreMatch: 94, motivo: 'Ex-CISO con red directa en banca; Aegis busca cuentas financieras.', estado: 'sugerido' },
  { id: 'mt2', vendedorId: 've2', vendorId: 'vd2', scoreMatch: 91, motivo: 'Arquitecta cloud con contactos en aerolíneas y retail; calza con NimbusArq.', estado: 'sugerido' },
  { id: 'mt3', vendedorId: 've4', vendorId: 'vd4', scoreMatch: 87, motivo: 'Lead de Data & IA con red en retail; Cortex AI apunta a demanda predictiva.', estado: 'sugerido' },
  { id: 'mt4', vendedorId: 've3', vendorId: 'vd3', scoreMatch: 82, motivo: 'Ex-Oracle; VaultDB necesita cuentas con bases de datos legadas.', estado: 'aceptado' },
  { id: 'mt5', vendedorId: 've5', vendorId: 'vd5', scoreMatch: 79, motivo: 'Ingeniero de redes ex-Cisco; MeshNet busca operaciones distribuidas.', estado: 'sugerido' },
];

export const FEED: FeedCard[] = [
  { id: 'fc1', tipo: 'alerta', titulo: '3 leads sin avance hace 5 días', detalle: 'Rodrigo Fuentes tiene 3 leads en "lead registrado" sin movimiento. Riesgo de enfriamiento.', cta: 'Ver leads' },
  { id: 'fc2', tipo: 'match', titulo: 'Match de alta confianza (94%)', detalle: 'Rodrigo Fuentes ↔ Aegis Security. Red directa en banca, encaja con el foco del vendor.', cta: 'Revisar match' },
  { id: 'fc3', tipo: 'comision', titulo: 'Comisión lista para confirmar', detalle: 'Deal Banco de Chile (Aegis) cerrado: comisión de $252K por confirmar.', cta: 'Ir al deal' },
  { id: 'fc4', tipo: 'perfilado', titulo: 'Vendedor en revisión', detalle: 'Ignacio Peña quedó en "revisión": faltan señales de red y experiencia. Requiere verificación manual.', cta: 'Revisar perfil' },
];

export const CHAT_SEED: ChatMsg[] = [
  { id: 'c1', rol: 'user', texto: '¿Qué vendedor conviene para una oportunidad de ciberseguridad en banca de $1.5M?' },
  { id: 'c2', rol: 'assistant', texto: 'Rodrigo Fuentes es el mejor calce: ex-CISO con 34 contactos senior verificados y 7 deals cerrados en el vertical. Aegis Security paga 18% de comisión en ese rango. Match estimado 94%.', citas: [{ fuente: 'Vendedor', ref: 'Rodrigo Fuentes · score 92/88' }, { fuente: 'Vendor', ref: 'Aegis Security · 18% · $0.5M–2.5M' }, { fuente: 'Match', ref: 'mt1 · 94%' }] },
];

// El vendedor "logueado" en la vista del vendedor (rol oferta)
export const VENDEDOR_ACTUAL = 've1';

// Helpers de lookup
export const vendorById = (id: string) => VENDORS.find(v => v.id === id);
export const vendedorById = (id: string) => VENDEDORES.find(v => v.id === id);
export const comisionDeDeal = (d: Deal) => Math.round(d.montoEstimado * ((vendorById(d.vendorId)?.comisionPct ?? 0) / 100));
