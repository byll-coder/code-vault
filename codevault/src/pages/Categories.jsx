// src/pages/Categories.jsx
// Deux affichages dans la même page :
//  1. aucune catégorie choisie -> la grille de toutes les catégories ;
//  2. une catégorie choisie    -> ses snippets (avec un bouton retour).
import { CATEGORIES } from "../data/seed";
import PageHeader from "../components/PageHeader";
import Library from "../components/Library";
import CategoryIcon from "../components/CategoryIcons";

export default function Categories({ snippets, selectedCat, onSelectCat, onBack, actions }) {
  // Affichage 2 : le contenu d'une catégorie.
  if (selectedCat) {
    return (
      <>
        <PageHeader
          title={selectedCat}
          subtitle="Snippets rangés dans cette catégorie."
          onNew={actions.create}
          back={{ label: "Catégories", onClick: onBack }}
        />
        <Library
          snippets={snippets.filter((s) => s.cat === selectedCat)}
          actions={actions}
          hideCategory
        />
      </>
    );
  }

  // Affichage 1 : la grille des catégories.
  return (
    <>
      <PageHeader title="Catégories" subtitle="Parcours ta bibliothèque par thème." />
      <div className="cat-grid">
        {CATEGORIES.map((cat) => {
          const inCat = snippets.filter((s) => s.cat === cat.name);
          return (
            <button key={cat.name} type="button" className="cat-card" onClick={() => onSelectCat(cat.name)}>
              <div className="cat-card__row">
                <span className="cat-card__icon">
                  <CategoryIcon name={cat.icon} />
                </span>
                <div>
                  <b>{cat.name}</b>
                  <small>
                    {inCat.length} snippet{inCat.length > 1 ? "s" : ""}
                  </small>
                </div>
              </div>
              {/* Aperçu : les titres des 3 premiers snippets. */}
              <ul className="cat-card__list">
                {inCat.length > 0 ? (
                  inCat.slice(0, 3).map((s) => <li key={s.id}>{s.title}</li>)
                ) : (
                  <li>Aucun snippet pour le moment</li>
                )}
              </ul>
            </button>
          );
        })}
      </div>
    </>
  );
}