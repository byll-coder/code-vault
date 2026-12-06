// src/components/SnippetList.jsx
// Affiche les cartes en grille ou en liste. S'il n'y a aucun snippet,
// il affiche à la place l'état vide fourni par le parent.
import SnippetCard from "./SnippetCard";

export default function SnippetList({ snippets, layout, actions, empty }) {
  return (
    <div className={`snippet-grid ${layout === "list" ? "is-list" : ""}`}>
      {snippets.length === 0
        ? empty
        : snippets.map((s) => <SnippetCard key={s.id} snippet={s} actions={actions} />)}
    </div>
  );
}