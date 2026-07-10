import React from 'react';
import { theme } from '../../theme';
import { VENDORS } from '../../data';
import { Card, SectionTitle, IconCheck, IconWhatsapp } from '../shared/ui';

const t = theme.colors;
const VERTICALES = ['Ciberseguridad', 'Arquitectura Cloud', 'Bases de Datos', 'Data & IA', 'Redes', 'ERP'];

const inputStyle: React.CSSProperties = {
  width: '100%', border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: '10px 12px',
  fontSize: 13.5, color: t.text, background: t.surface, outline: 'none', fontFamily: theme.font, boxSizing: 'border-box',
};
const labelStyle: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: t.textDim, marginBottom: 6, display: 'block' };

export default function RegistrarLead() {
  const [enviado, setEnviado] = React.useState(false);
  const [cliente, setCliente] = React.useState('');
  const [vendor, setVendor] = React.useState(VENDORS[0].id);
  const [vertical, setVertical] = React.useState(VERTICALES[0]);
  const [monto, setMonto] = React.useState('');

  if (enviado) {
    return (
      <div style={{ maxWidth: 520, margin: '40px auto', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: t.successBg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><IconCheck size={28} color={t.success} /></div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: t.text, margin: '0 0 8px' }}>Lead registrado</h2>
        <p style={{ fontSize: 13.5, color: t.textDim, lineHeight: 1.5, margin: '0 0 20px' }}>Nubatech ya lo ve en su pipeline. Te avisaremos cuando el vendor confirme la reunión. También puedes seguir reportando avances por WhatsApp.</p>
        <button onClick={() => { setEnviado(false); setCliente(''); setMonto(''); }} style={{ background: t.accent, color: '#fff', border: 'none', borderRadius: theme.radiusSm, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Registrar otro lead</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <SectionTitle>Registrar lead</SectionTitle>
      <div style={{ display: 'flex', gap: 8, background: t.successBg, border: `1px solid ${t.border}`, borderRadius: theme.radiusSm, padding: theme.space.md, marginBottom: theme.space.lg }}>
        <IconWhatsapp size={16} color={t.success} />
        <div style={{ fontSize: 12, color: t.textDim, lineHeight: 1.45 }}>También puedes registrar y actualizar leads por WhatsApp. Esta vista web es tu respaldo completo.</div>
      </div>
      <Card style={{ padding: theme.space.xl, display: 'flex', flexDirection: 'column', gap: theme.space.lg }}>
        <div><label style={labelStyle}>Cliente final</label><input style={inputStyle} value={cliente} onChange={e => setCliente(e.target.value)} placeholder="Ej: Banco de Chile" /></div>
        <div><label style={labelStyle}>Vendor</label><select style={inputStyle} value={vendor} onChange={e => setVendor(e.target.value)}>{VENDORS.map(v => <option key={v.id} value={v.id}>{v.nombre}</option>)}</select></div>
        <div style={{ display: 'flex', gap: theme.space.md }}>
          <div style={{ flex: 1 }}><label style={labelStyle}>Vertical</label><select style={inputStyle} value={vertical} onChange={e => setVertical(e.target.value)}>{VERTICALES.map(v => <option key={v} value={v}>{v}</option>)}</select></div>
          <div style={{ flex: 1 }}><label style={labelStyle}>Monto estimado (USD)</label><input style={inputStyle} value={monto} onChange={e => setMonto(e.target.value.replace(/[^0-9]/g, ''))} placeholder="1500000" /></div>
        </div>
        <button onClick={() => cliente.trim() && setEnviado(true)} disabled={!cliente.trim()} style={{ background: cliente.trim() ? t.accent : t.borderStrong, color: '#fff', border: 'none', borderRadius: theme.radiusSm, padding: '12px', fontSize: 14, fontWeight: 650, cursor: cliente.trim() ? 'pointer' : 'not-allowed', marginTop: 4 }}>Registrar lead</button>
      </Card>
    </div>
  );
}
