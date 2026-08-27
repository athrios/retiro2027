// src/components/Toast.jsx
export function Toast({ msg }) {
  return <div className="toast">{msg}</div>;
}

// src/components/Modal.jsx
export function Modal({ open, title, onClose, children, actions }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{title}</div>
        {children}
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

// src/components/KpiCard.jsx
export function KpiCard({ label, value, hint }) {
  return (
    <div className="kpi">
      <div className="lbl">{label}</div>
      <div className="val" style={{ color: '#273323' }}>{value}</div>
      {hint && <div className="hint">{hint}</div>}
    </div>
  );
}

// src/components/Loading.jsx
export function Loading() {
  return (
    <div className="loading">
      <div className="spinner" />
      Carregando...
    </div>
  );
}