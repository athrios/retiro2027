// src/pages/Inscritos.jsx
import { useEffect, useState } from 'react';
import { getInscritos, addInscrito, addParcela } from '../api';
import { Modal, Loading } from '../components';

const R = v => 'R$ ' + Math.abs(parseFloat(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

const statBadge = (i) => {
  if (parseFloat(i.saldo) >= 0) return <span className="badge b-green">✓ Quitado</span>;
  if (i.parcelas?.length)       return <span className="badge b-amber">⏳ Parcial</span>;
  return                               <span className="badge b-red">✗ Sem pagto</span>;
};

export function Inscritos({ toast }) {
  const [inscritos, setInscritos] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [modalIns, setModalIns]   = useState(false);
  const [modalPar, setModalPar]   = useState(null); // { id, nome, num }
  const [form, setForm]           = useState({ nome: '', valor: '', forma: 'parcelado', p1val: '', p1data: '' });
  const [parForm, setParForm]     = useState({ val: '', data: '' });
  const [saving, setSaving]       = useState(false);

  const load = async () => {
    setLoading(true);
    const d = await getInscritos();
    if (d?.ok) setInscritos(d.inscritos);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const lista = inscritos.filter(i => i.nome?.toLowerCase().includes(search.toLowerCase()));

  const handleSaveIns = async () => {
    if (!form.nome) { toast('Informe o nome!'); return; }
    setSaving(true);
    const res = await addInscrito({
      nome: form.nome,
      valor: parseFloat(form.valor) || 0,
      saldo: form.p1val ? parseFloat(form.p1val) - parseFloat(form.valor) : -(parseFloat(form.valor) || 0),
      avista: form.forma === 'avista',
      parcelado: form.forma === 'parcelado',
      p1val: parseFloat(form.p1val) || 0,
      p1data: form.p1data,
    });
    setSaving(false);
    if (res?.ok) { toast(res.msg); setModalIns(false); setForm({ nome:'', valor:'', forma:'parcelado', p1val:'', p1data:'' }); load(); }
    else toast('Erro ao salvar.');
  };

  const handleSavePar = async () => {
    if (!parForm.val || !parForm.data) { toast('Preencha valor e data!'); return; }
    setSaving(true);
    const res = await addParcela({ id: modalPar.id, parcelaNum: modalPar.num, val: parseFloat(parForm.val), data: parForm.data });
    setSaving(false);
    if (res?.ok) { toast(res.msg); setModalPar(null); setParForm({ val:'', data:'' }); load(); }
    else toast('Erro ao salvar.');
  };

  if (loading) return <Loading />;

  return (
    <>
      <div className="sec-row">
        <div className="sec">Inscritos ({inscritos.length})</div>
        <button className="btn btn-primary btn-sm" onClick={() => setModalIns(true)}>+ Novo</button>
      </div>

      <input className="search" placeholder="🔍 Buscar inscrito..." value={search} onChange={e => setSearch(e.target.value)} />

      <div className="list">
        {lista.length === 0 && <div className="empty">Nenhum inscrito encontrado.</div>}
        {lista.map(i => (
          <div key={i.id} className="item">
            <div className="item-top">
              <div>
                <div className="item-name">{i.nome}</div>
                <div className="item-sub">
                  Valor: <strong>{R(i.valor)}</strong> · Saldo:{' '}
                  <strong style={{ color: parseFloat(i.saldo) >= 0 ? 'var(--green)' : 'var(--red)' }}>{R(i.saldo)}</strong>
                </div>
              </div>
              {statBadge(i)}
            </div>
            <div className="chips">
              {i.parcelas?.map((p, n) => (
                <span key={n} className="chip">P{n + 1} · {p.data} · {R(p.val)}</span>
              ))}
              {(i.parcelas?.length || 0) < 6 && (
                <button className="btn btn-ghost btn-sm" onClick={() => setModalPar({ id: i.id, nome: i.nome, num: (i.parcelas?.length || 0) + 1 })}>
                  + Parcela
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Novo Inscrito */}
      <Modal open={modalIns} title="Novo Inscrito" onClose={() => setModalIns(false)}
        actions={<>
          <button className="btn btn-primary" onClick={handleSaveIns} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</button>
          <button className="btn btn-ghost" onClick={() => setModalIns(false)}>Cancelar</button>
        </>}>
        <div className="form-group"><label>Nome completo</label>
          <input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} placeholder="Nome do inscrito" />
        </div>
        <div className="form-row-2">
          <div className="form-group"><label>Valor (R$)</label>
            <input type="number" value={form.valor} onChange={e => setForm({ ...form, valor: e.target.value })} placeholder="560" />
          </div>
          <div className="form-group"><label>Forma</label>
            <select value={form.forma} onChange={e => setForm({ ...form, forma: e.target.value })}>
              <option value="avista">À vista</option>
              <option value="parcelado">Parcelado</option>
            </select>
          </div>
        </div>
        <div className="form-row-2">
          <div className="form-group"><label>1ª Parcela (R$)</label>
            <input type="number" value={form.p1val} onChange={e => setForm({ ...form, p1val: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group"><label>Data</label>
            <input value={form.p1data} onChange={e => setForm({ ...form, p1data: e.target.value })} placeholder="dd/mm" />
          </div>
        </div>
      </Modal>

      {/* Modal: Nova Parcela */}
      <Modal open={!!modalPar} title={`Parcela — ${modalPar?.nome}`} onClose={() => setModalPar(null)}
        actions={<>
          <button className="btn btn-primary" onClick={handleSavePar} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</button>
          <button className="btn btn-ghost" onClick={() => setModalPar(null)}>Cancelar</button>
        </>}>
        <div className="form-row-2">
          <div className="form-group"><label>Valor (R$)</label>
            <input type="number" value={parForm.val} onChange={e => setParForm({ ...parForm, val: e.target.value })} placeholder="0" />
          </div>
          <div className="form-group"><label>Data</label>
            <input value={parForm.data} onChange={e => setParForm({ ...parForm, data: e.target.value })} placeholder="dd/mm" />
          </div>
        </div>
      </Modal>
    </>
  );
}