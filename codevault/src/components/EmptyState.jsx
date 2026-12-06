// src/components/EmptyState.jsx
// État vide : une icône, un titre, une explication et (optionnel) un bouton.
export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="empty">
      <span className="empty__icon">
        <Icon size={22} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action && (
        <button
          type="button"
          className={`btn ${action.primary ? "btn--primary" : ""}`}
          onClick={action.onClick}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}