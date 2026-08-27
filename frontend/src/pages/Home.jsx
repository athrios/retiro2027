// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { getDashboard } from '../api';
import { KpiCard, Loading } from '../components';

const R = v => 'R$ ' + Math.abs(parseFloat(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

export function Home() {
  const [data, setData] = useState(null);
  const [dias, setDias] = useState(0);

  useEffect(() => {
    getDashboard().then(d => { if (d?.ok) setData(d); });
    setDias(Math.max(0, Math.ceil((new Date('2027-02-05') - new Date()) / 864e5)));
  }, []);

  if (!data) return <Loading />;

  const pct = Math.round((data.totalInscritos / 60) * 100);

  return (
    <>
      {/* Hero */}
      <div className="hero">
        <div className="hero-tag">🚪 Vagas disponíveis</div>
        <div className="hero-num">{data.vagasRestantes}</div>
        <div className="hero-label">vagas restantes</div>
        <div className="hero-hint">{data.totalInscritos} de 60 confirmados</div>
        <div className="bar"><div className="bar-f" style={{ width: `${pct}%` }} /></div>
      </div>

      {/* KPIs */}
      <div className="card-row">
        <KpiCard label="👥 Inscritos"   value={data.totalInscritos} hint="de 60 vagas" />
        <KpiCard label="💰 Recebido"    value={R(data.totalRecebido)} hint="em pagamentos" />
      </div>
      <div className="card-row">
        <KpiCard label="📊 Custos"      value={R(data.totalCustos)} />
        <KpiCard label="📅 Dias"        value={dias} hint="para o retiro" />
      </div>
    </>
  );
}