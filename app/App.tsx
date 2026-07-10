import React from 'react';
import { theme } from './theme';
import { vendedorById, VENDEDOR_ACTUAL } from './data';
import { Brand, Avatar, IconDashboard, IconUsers, IconBuilding, IconMatch, IconPipeline, IconChat, IconLead, IconProfile, IconMoney } from './components/shared/ui';
import Dashboard from './components/operator/Dashboard';
import Vendedores from './components/operator/Vendedores';
import Vendors from './components/operator/Vendors';
import Matching from './components/operator/Matching';
import Pipeline from './components/operator/Pipeline';
import Asistente from './components/operator/Asistente';
import MisDeals from './components/vendor/MisDeals';
import RegistrarLead from './components/vendor/RegistrarLead';
import MiPerfil from './components/vendor/MiPerfil';

const t = theme.colors;
type Rol = 'operador' | 'vendedor';

const NAV_OP = [
  { id: 'dashboard', label: 'Dashboard', Icon: IconDashboard },
  { id: 'vendedores', label: 'Vendedores', Icon: IconUsers },
  { id: 'vendors', label: 'Vendors', Icon: IconBuilding },
  { id: 'matching', label: 'Matching', Icon: IconMatch },
  { id: 'pipeline', label: 'Pipeline', Icon: IconPipeline },
  { id: 'asistente', label: 'Asistente AI', Icon: IconChat },
];
const NAV_VE = [
  { id: 'mis-deals', label: 'Mis deals', Icon: IconMoney },
  { id: 'registrar', label: 'Registrar lead', Icon: IconLead },
  { id: 'perfil', label: 'Mi perfil', Icon: IconProfile },
];

const TITULOS: Record<string, string> = {
  dashboard: 'Dashboard', vendedores: 'Vendedores', vendors: 'Vendors', matching: 'Matching',
  pipeline: 'Pipeline de deals', asistente: 'Asistente AI', 'mis-deals': 'Mis deals y comisiones',
  registrar: 'Registrar lead', perfil: 'Mi perfil',
};

export default function App() {
  const [rol, setRol] = React.useState<Rol>('operador');
  const [view, setView] = React.useState('dashboard');
  const nav = rol === 'operador' ? NAV_OP : NAV_VE;
  const vendedor = vendedorById(VENDEDOR_ACTUAL)!;

  const switchRol = (r: Rol) => { setRol(r); setView(r === 'operador' ? 'dashboard' : 'mis-deals'); };

  const render = () => {
    switch (view) {
      case 'dashboard': return <Dashboard onNav={setView} />;
      case 'vendedores': return <Vendedores />;
      case 'vendors': return <Vendors />;
      case 'matching': return <Matching />;
      case 'pipeline': return <Pipeline />;
      case 'asistente': return <Asistente />;
      case 'mis-deals': return <MisDeals />;
      case 'registrar': return <RegistrarLead />;
      case 'perfil': return <MiPerfil />;
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: t.bgApp, fontFamily: theme.font, color: t.text }}>
      <style>{`
        * { box-sizing: border-box; }
        body, html, #root { margin: 0; padding: 0; height: 100%; }
        ::-webkit-scrollbar { width: 9px; height: 9px; }
        ::-webkit-scrollbar-thumb { background: ${t.borderStrong}; border-radius: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        input::placeholder { color: ${t.textFaint}; }
        button { font-family: inherit; }
      `}</style>

      {/* Sidebar */}
      <aside style={{ width: 224, background: t.surface, borderRight: `1px solid ${t.border}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '18px 16px', borderBottom: `1px solid ${t.border}` }}><Brand /></div>
        <nav style={{ padding: theme.space.md, display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: t.textFaint, textTransform: 'uppercase', letterSpacing: '0.06em', padding: '8px 10px 4px' }}>{rol === 'operador' ? 'Operación' : 'Mi cuenta'}</div>
          {nav.map(({ id, label, Icon }) => {
            const active = view === id;
            return (
              <button key={id} onClick={() => setView(id)} style={{
                display: 'flex', alignItems: 'center', gap: 11, padding: '9px 11px', borderRadius: theme.radiusSm,
                border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
                background: active ? t.accentBg : 'transparent', color: active ? t.accent : t.textDim,
                fontSize: 13.5, fontWeight: active ? 650 : 500,
              }}>
                <Icon size={18} color={active ? t.accent : t.textMuted} />{label}
              </button>
            );
          })}
        </nav>
        {/* Role switch */}
        <div style={{ padding: theme.space.md, borderTop: `1px solid ${t.border}` }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: t.textFaint, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 7 }}>Ver como</div>
          <div style={{ display: 'flex', background: t.surfaceAlt, borderRadius: theme.radiusSm, padding: 3 }}>
            {(['operador', 'vendedor'] as Rol[]).map(r => (
              <button key={r} onClick={() => switchRol(r)} style={{
                flex: 1, padding: '7px', border: 'none', borderRadius: theme.radiusXs, cursor: 'pointer', fontSize: 12, fontWeight: 600,
                background: rol === r ? t.surface : 'transparent', color: rol === r ? t.accent : t.textMuted,
                boxShadow: rol === r ? theme.shadow : 'none',
              }}>{r === 'operador' ? 'Operador' : 'Vendedor'}</button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ height: 60, borderBottom: `1px solid ${t.border}`, background: t.surface, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
          <h1 style={{ fontSize: 16, fontWeight: 700, color: t.text, margin: 0, letterSpacing: '-0.01em' }}>{TITULOS[view]}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12.5, color: t.textMuted }}>{rol === 'operador' ? 'Nubatech · Operador' : vendedor.nombre}</span>
            <Avatar nombre={rol === 'operador' ? 'Nubatech' : vendedor.nombre} size={32} />
          </div>
        </header>
        <div style={{ flex: 1, overflowY: 'auto', padding: 24, minWidth: 0 }}>{render()}</div>
      </main>
    </div>
  );
}
