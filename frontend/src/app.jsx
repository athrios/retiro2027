// src/App.jsx
import { useState } from 'react';
import { Home } from './pages/Home';
import { Inscritos } from './pages/Inscritos';
import { Custos } from './pages/Custos';


export default function App() {
  const [tab, setTab] = useState('home');
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <div className="app">
      {/* Header */}
      <div className="hdr">
        <div className="hdr-brand">
          <div className="hdr-mark">✝</div>
          <div>
            <div className="hdr-name">Retiro Carnaval 2027</div>
            <div className="hdr-sub">"Na contra mão do mundo, seguindo a direção de Deus"</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="content">
        {tab === 'home'      && <Home toast={showToast} />}
        {tab === 'inscritos' && <Inscritos toast={showToast} />}
        {tab === 'custos'    && <Custos toast={showToast} />}
      </div>

      {/* Bottom nav */}
      <nav className="nav">
        <NavBtn id="home" label="Home" active={tab === 'home'} onClick={setTab}>
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </NavBtn>
        <NavBtn id="inscritos" label="Inscritos" active={tab === 'inscritos'} onClick={setTab}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </NavBtn>
        <NavBtn id="custos" label="Custos" active={tab === 'custos'} onClick={setTab}>
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </NavBtn>
      </nav>

      {toast && <Toast msg={toast} />}
    </div>
  );
}

function NavBtn({ id, label, active, onClick, children }) {
  return (
    <button className={`nav-btn${active ? ' active' : ''}`} onClick={() => onClick(id)}>
      <svg viewBox="0 0 24 24">{children}</svg>
      {label}
    </button>
  );
}