export default function Confirm({ title, text, okLabel = "Aceptar", danger, onOk, onCancel }) {
  return (
    <div className="modal-bg" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{title}</div>
        {text && <div className="modal-text">{text}</div>}
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
          <button className={"btn " + (danger ? "btn-danger" : "btn-primary")} onClick={onOk}>{okLabel}</button>
        </div>
      </div>
    </div>
  );
}
