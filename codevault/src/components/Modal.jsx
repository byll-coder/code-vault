// src/components/Modal.jsx
// Fenêtre modale générique, réutilisée par le formulaire, le détail
// et la confirmation de suppression. Elle gère : le fond sombre, la
// fermeture avec Échap ou au clic en dehors, et le bouton de fermeture.
import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ title, subtitle, size = "md", onClose, children }) {
  // Fermeture avec la touche Échap.
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    // On ferme seulement si le clic est sur le fond lui-même (pas sur la fenêtre).
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`modal modal--${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal__head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p className="muted">{subtitle}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}