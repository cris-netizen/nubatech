import React from 'react';
import { theme } from './theme';
import AdvisorMobile from './components/advisor/AdvisorMobile';
// Vistas de back office (operator/) y marca (marca/) desconectadas a pedido del cliente:
// el prototipo publicado muestra solo la app del trusted advisor. Los componentes siguen
// en el código para reconectarlos cuando se retome el back office.

const t = theme.colors;

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: t.bgApp, fontFamily: theme.font, color: t.text, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 16px' }}>
      <style>{`
        * { box-sizing: border-box; }
        body, html, #root { margin: 0; padding: 0; height: 100%; }
        ::-webkit-scrollbar { width: 9px; height: 9px; }
        ::-webkit-scrollbar-thumb { background: ${t.borderStrong}; border-radius: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        input::placeholder, textarea::placeholder { color: ${t.textFaint}; }
        button, textarea, input, select { font-family: inherit; }
        @keyframes gspin { to { transform: rotate(360deg); } }
      `}</style>
      <AdvisorMobile />
    </div>
  );
}
