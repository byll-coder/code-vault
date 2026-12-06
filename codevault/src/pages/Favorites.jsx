// src/pages/Favorites.jsx
// Seuls les snippets marqués comme favoris sont passés à la bibliothèque.
import PageHeader from "../components/PageHeader";
import Library from "../components/Library";

export default function Favorites({ snippets, actions }) {
  const favorites = snippets.filter((s) => s.fav);

  return (
    <>
      <PageHeader
        title="Mes favoris"
        subtitle="Tes extraits les plus importants, toujours accessibles."
        onNew={actions.create}
      />
      <Library snippets={favorites} actions={actions} emptyVariant="favorites" />
    </>
  );
}