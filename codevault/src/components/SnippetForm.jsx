// src/components/SnippetForm.jsx
// Fenêtre d'ajout ET de modification. Si "snippet" est fourni, les champs
// sont pré-remplis (modification) ; sinon ils sont vides (ajout).
// "projects" alimente la liste "Projet" ; "defaultProjectId" pré-sélectionne
// un projet quand on ajoute un fichier depuis la page d'un projet.
import { useState } from "react";
import { CATEGORIES, LANGUAGES } from "../data/seed";
import Modal from "./Modal";

export default function SnippetForm({ snippet, projects, defaultProjectId, onSave, onClose, notify }) {
  const [form, setForm] = useState({
    title: snippet?.title ?? "",
    desc: snippet?.desc ?? "",
    lang: snippet?.lang ?? "JavaScript",
    cat: snippet?.cat ?? "Frontend",
    // "" = aucun projet
    projectId: snippet?.projectId ?? defaultProjectId ?? "",
    fileName: snippet?.fileName ?? "",
    code: snippet?.code ?? "",
  });
  const [errors, setErrors] = useState({});

  // Met à jour un champ et efface son erreur dès que l'utilisateur retape.
  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault(); // empêche le rechargement de la page

    // Validation : le nom et le code sont obligatoires.
    const next = {};
    if (!form.title.trim()) next.title = "Donne un nom à ton snippet.";
    if (!form.code.trim()) next.code = "Le champ code est vide.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      notify("Complète les champs obligatoires.", "error");
      return;
    }

    onSave({
      title: form.title.trim(),
      desc: form.desc.trim() || "Sans description.",
      lang: form.lang,
      cat: form.cat,
      projectId: form.projectId || null,
      fileName: form.fileName.trim(),
      code: form.code,
    });
  }

  return (
    <Modal
      size="lg"
      title={snippet ? "Modifier le snippet" : "Ajouter un nouveau snippet"}
      subtitle="Enregistre un morceau de code pour le retrouver facilement."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className={`field ${errors.title ? "has-error" : ""}`}>
          <label htmlFor="f-title">Nom du snippet</label>
          <input
            id="f-title"
            autoFocus
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="Ex. Hook personnalisé useFetch"
          />
          {errors.title && <span className="field__error">{errors.title}</span>}
        </div>

        <div className="field">
          <label htmlFor="f-desc">Description</label>
          <input
            id="f-desc"
            value={form.desc}
            onChange={(e) => update("desc", e.target.value)}
            placeholder="À quoi sert ce code ?"
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="f-lang">Langage</label>
            <select id="f-lang" value={form.lang} onChange={(e) => update("lang", e.target.value)}>
              {LANGUAGES.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-cat">Catégorie</label>
            <select id="f-cat" value={form.cat} onChange={(e) => update("cat", e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Projet (dossier spécial) et nom de fichier : tous deux optionnels. */}
        <div className="field-row">
          <div className="field">
            <label htmlFor="f-project">Projet</label>
            <select id="f-project" value={form.projectId} onChange={(e) => update("projectId", e.target.value)}>
              <option value="">Aucun projet</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-file">Nom du fichier</label>
            <input
              id="f-file"
              value={form.fileName}
              onChange={(e) => update("fileName", e.target.value)}
              placeholder="Ex. routes/orders.js"
            />
          </div>
        </div>

        <div className={`field ${errors.code ? "has-error" : ""}`}>
          <label htmlFor="f-code">Code</label>
          <textarea
            id="f-code"
            spellCheck={false}
            value={form.code}
            onChange={(e) => update("code", e.target.value)}
            placeholder="Colle ton code ici"
          />
          {errors.code && <span className="field__error">{errors.code}</span>}
        </div>

        <div className="modal__actions">
          <button type="button" className="btn" onClick={onClose}>
            Annuler
          </button>
          <button type="submit" className="btn btn--primary">
            Enregistrer le snippet
          </button>
        </div>
      </form>
    </Modal>
  );
}