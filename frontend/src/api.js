const BASE = import.meta.env.DEV
  ? import.meta.env.VITE_APPS_SCRIPT_URL
  : '/api/sheets.js';

async function request(action, data) {
  let url = BASE + '?action=' + action;
  if (data) url += '&data=' + encodeURIComponent(JSON.stringify(data));
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

export const getInscritos   = ()  => request('inscritos');
export const getCustos      = ()  => request('custos');
export const getDashboard   = ()  => request('dashboard');
export const addInscrito    = (d) => request('addInscrito', d);
export const updateInscrito = (d) => request('updateInscrito', d);
export const addParcela     = (d) => request('addParcela', d);
export const addCusto       = (d) => request('addCusto', d);
export const updateCusto    = (d) => request('updateCusto', d);
export const deleteCusto    = (d) => request('deleteCusto', d);