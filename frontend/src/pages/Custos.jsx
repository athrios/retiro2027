// src/pages/Custos.jsx
import { useEffect, useState } from 'react';
import { getCustos, addCusto, updateCusto, deleteCusto } from '../api';
import { Modal, KpiCard, Loading } from '../components';

const R = v => 'R$ ' + Math.abs(parseFloat(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

export function Custos({ toast }) {
  const [custos, setCustos]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm]         = useState({ item: '', valor: '' });
  const [saving, setSaving]     = useState(false);

  const load = async () => {
    setLoading(true);
    const d = await getCustos();
    if (d?.ok) setCustos(d.custos);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const total = custos.reduce((s, c) => s + (parseFloat(c.valor) || 0), 0);

  const openNew = () => { setEditItem(null); setForm({ item: '', valor: '' }); setModal(true); };
  const openEdit = (c) => { setEditItem(c); setForm({ item: c.item, valor: c.valor }); setModal(true); };

  const handleSave = async () => {
    if (!form.item) { toast('Informe o item!'); return; }
    setSaving(true);
    const data = { item: form.item, valor: parseFloat(form.valor) || 0 };
    const res = editItem
      ? await updateCusto({ ...data, id: editItem.id })
      : await addCusto(data);
    setSaving(false);
    if (res?.ok) { toast(res.msg); setModal(false); load(); }
    else toast('Erro ao salvar.');
  };

  const handleDelete = async (id) => {
    if (!confirm('Remover este custo?')) return;
    const res = await deleteCusto({ id });
    if (res?.ok) { toast(res.msg); load(); }
    else toast('Erro ao remover.');
  };

  if (loading) return <Loading />;

  return (
    <>
      <div className="sec-row">
        <div className="sec">Custos do evento</div>
        <button className="btn btn-primary btn-sm" onClick={openNew}>+ Novo</button>
      </div>

      <div className="card">
        {custos.length === 0 && <div className="empty">Nenhum custo cadastrado.</div>}
        {custos.map(c => (
          <div key={c.id} className="custo-row">
            <span className="custo-lbl">{c.item}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="custo-val">{R(c.valor)}</span>
              <div className="custo-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}>✏️</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {custos.length > 0 && (
        <div className="card-row">
          <KpiCard label="Total" value={R(total)} />
          <KpiCard label="Custo/pessoa" value={R(total / 60)} hint="base 60 vagas" />
        </div>
      )}

      <Modal open={modal} title={editItem ? 'Editar Custo' : 'Novo Custo'} onClose={() => setModal(false)}
        actions={<>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</button>
          <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
        </>}>
        <div className="form-group"><label>Item</label>
          <input value={form.item} onChange={e => setForm({ ...form, item: e.target.value })} placeholder="Ex: Sítio, Alimentação..." />
        </div>
        <div className="form-group"><label>Valor (R$)</label>
          <input type="number" value={form.valor} onChange={e => setForm({ ...form, valor: e.target.value })} placeholder="0" />
        </div>
      </Modal>
    </>
  );
}