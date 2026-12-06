// src/components/SnippetCard.jsx
// Carte d'un snippet. Un clic sur la carte ouvre le détail ; les boutons
// (favori, copier, menu) ont leur propre action et n'ouvrent pas la carte.
import { Pencil, Star, Trash2 } from "lucide-react";
import { formatDate } from "../utils/format";
import ActionMenu from "./ActionMenu";
import CodeBlock from "./CodeBlock";
import CopyButton from "./CopyButton";
import SnippetBadges from "./SnippetBadges";

export default function SnippetCard({ snippet, actions }) {
  return (
    <article
      className="card"
      tabIndex={0}
      onClick={() => actions.open(snippet.id)}
      onKeyDown={(e) => e.key === "Enter" && actions.open(snippet.id)}
    >
      <div className="card__top">
        <h3>{snippet.title}</h3>

        <button
          type="button"
          className={`icon-btn ${snippet.fav ? "is-fav" : ""}`}
          onClick={(e) => {
            e.stopPropagation(); // ne pas ouvrir la carte
            actions.toggleFav(snippet.id);
          }}
          aria-label={snippet.fav ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Star size={16} />
        </button>

        <CopyButton code={snippet.code} notify={actions.notify} />

        <ActionMenu
          items={[
            { label: "Modifier", icon: Pencil, onClick: () => actions.edit(snippet.id) },
            { label: "Supprimer", icon: Trash2, danger: true, onClick: () => actions.askDelete(snippet.id) },
          ]}
        />
      </div>

      <p className="card__desc">{snippet.desc}</p>

      {/* projectId peut être absent sur un ancien snippet : d'où le "?? null". */}
      <SnippetBadges snippet={snippet} projectName={actions.projectName(snippet.projectId ?? null)} />

      <CodeBlock code={snippet.code} preview />

      <span className="card__date">Ajouté le {formatDate(snippet.created)}</span>
    </article>
  );
}