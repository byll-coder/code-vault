// src/components/ConfirmDialog.jsx
// Demande confirmation avant une suppression définitive.
// Générique : le titre, le message et le texte du bouton sont fournis
// par le parent (snippet ou projet).
import Modal from "./Modal";

export default function ConfirmDialog({ title, message, confirmLabel = "Supprimer", onConfirm, onCancel }) {
  return (
    <Modal size="sm" title={title} subtitle={message} onClose={onCancel}>
      <div className="modal__actions">
        <button type="button" className="btn" onClick={onCancel}>
          Annuler
        </button>
        <button type="button" className="btn btn--danger" onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}