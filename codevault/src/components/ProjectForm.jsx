// src/components/ProjectForm.jsx
// Fenêtre de création / modification d'un projet (dossier spécial).
import { useState } from "react";
import Modal from "./Modal";

export default function ProjectForm({ project, onSave, onClose, notify }) {
  const [form, setForm] = useState({
    name: project?.name ?? "",
    desc: project?.desc ?? "",
    pinned: project?.pinned ?? false,
  });
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Donne un nom à ton projet.");
      notify("Complète les champs obligatoires.", "error");
      return;
    }
    onSave({ name: form.name.trim(), desc: form.desc.trim(), pinned: form.pinned });
  }

  return (
    <Modal
      title={project ? "Modifier le projet" : "Créer un nouveau projet"}
      subtitle="Regroupe dans un dossier les morceaux de code d’un projet à ne pas oublier."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className={`field ${error ? "has-error" : ""}`}>
          <label htmlFor="p-name">Nom du projet</label>
          <input
            id="p-name"
            autoFocus
            value={form.name}
            onChange={(e) => {
              setForm((f) => ({ ...f, name: e.target.value }));
              setError("");
            }}
            placeholder="Ex. Application de livraison"
          />
          {error && <span className="field__error">{error}</span>}
        </div>

        <div className="field">
          <label htmlFor="p-desc">Description</label>
          <input
            id="p-desc"
            value={form.desc}
            onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
            placeholder="De quoi s’agit-il ?"
          />
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={form.pinned}
            onChange={(e) => setForm((f) => ({ ...f, pinned: e.target.checked }))}
          />
          <span>À ne pas oublier (affiché en haut du tableau de bord)</span>
        </label>

        <div className="modal__actions">
          <button type="button" className="btn" onClick={onClose}>
            Annuler
          </button>
          <button type="submit" className="btn btn--primary">
            {project ? "Enregistrer le projet" : "Créer le projet"}
          </button>
        </div>
      </form>
    </Modal>
  );
}