// src/pages/AllSnippets.jsx
// Tous les snippets, avec recherche, filtres et tri.
import PageHeader from "../components/PageHeader";
import Library from "../components/Library";

export default function AllSnippets({ snippets, actions }) {
  return (
    <>
      <PageHeader
        title="Tous mes snippets"
        subtitle="Toute ta bibliothèque, du plus récent au plus ancien."
        onNew={actions.create}
      />
      <Library snippets={snippets} actions={actions} />
    </>
  );
}