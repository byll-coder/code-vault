// src/components/SnippetDetail.jsx
// Fenêtre de détail : code complet, dates et toutes les actions.
import { Pencil, Star, Trash2 } from "lucide-react";
import { formatDate } from "../utils/format";
import Modal from "./Modal";
import CodeBlock from "./CodeBlock";
import CopyButton from "./CopyButton";
import SnippetBadges from "./Snippetbadges";

export default function SnippetDetail({ snippet, actions, onClose }) {
  return (
    <Modal size="lg" title={snippet.title} subtitle={snippet.desc} onClose={onClose}>
      <SnippetBadges snippet={snippet} projectName={actions.projectName(snippet.projectId ?? null)} />

      <div className="detail-meta">
        <span>Créé le <b>{formatDate(snippet.created)}</b></span>
        <span>Modifié le <b>{formatDate(snippet.modified)}</b></span>
      </div>

      <CodeBlock code={snippet.code} />

      <div className="modal__actions modal__actions--split">
        <button
          type="button"
          className={`btn ${snippet.fav ? "btn--fav" : ""}`}
          onClick={() => actions.toggleFav(snippet.id)}
        >
          <Star size={16} />
          {snippet.fav ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
        <div className="modal__group">
          <button type="button" className="btn" onClick={() => actions.edit(snippet.id)}>
            <Pencil size={16} /> Modifier
          </button>
          <button type="button" className="btn" onClick={() => actions.askDelete(snippet.id)}>
            <Trash2 size={16} /> Supprimer
          </button>
          <CopyButton
            code={snippet.code}
            notify={actions.notify}
            label="Copier le code"
            className="btn btn--primary"
          />
        </div>
      </div>
    </Modal>
  );
}