// src/components/Library.jsx
// Le bloc "bibliothèque" réutilisé par toutes les pages :
// recherche + (contenu optionnel "intro") + titre + filtres + liste de cartes.
// Il garde en mémoire les filtres choisis (recherche, langage, catégorie, tri,
// affichage). Comme la page est recréée à chaque changement de page,
// les filtres repartent de zéro quand on navigue : c'est voulu.
import { useMemo, useState } from "react";
import { FileCode, Search, Star } from "lucide-react";
import { filterAndSort } from "../utils/filter";
import SearchBar from "./SearchBar";
import Filters from "./Filtres";
import SnippetList from "./SnippetList";
import EmptyState from "./EmptyState";

export default function Library({
  snippets, // liste déjà préparée par la page (tous, favoris, une catégorie...)
  actions,
  title,
  subtitle,
  intro, // contenu affiché entre la recherche et le titre (ex. les statistiques)
  hideCategory = false,
  emptyVariant = "default", // "favorites" ou "project" -> message spécial si la liste est vide
}) {
  const [filters, setFilters] = useState({
    query: "",
    lang: "",
    cat: "",
    sort: "new",
    layout: "grid",
  });

  // onChange({ lang: "CSS" }) ne modifie que le champ "lang".
  const patch = (changes) => setFilters((f) => ({ ...f, ...changes }));

  // useMemo : on ne recalcule la liste que si les snippets ou les filtres changent.
  const visible = useMemo(() => filterAndSort(snippets, filters), [snippets, filters]);
  const languages = useMemo(() => [...new Set(snippets.map((s) => s.lang))].sort(), [snippets]);

  // Trois états vides possibles : aucun favori, projet vide, ou aucun résultat.
  const empty =
    emptyVariant === "favorites" && snippets.length === 0 ? (
      <EmptyState
        icon={Star}
        title="Aucun favori pour l’instant"
        text="Clique sur l’étoile d’un snippet pour le retrouver ici."
      />
    ) : emptyVariant === "project" && snippets.length === 0 ? (
      <EmptyState
        icon={FileCode}
        title="Ce projet est vide"
        text="Ajoute le premier fichier à ne pas oublier."
        action={{ label: "Ajouter un fichier", onClick: actions.create, primary: true }}
      />
    ) : (
      <EmptyState
        icon={Search}
        title="Aucun snippet trouvé"
        text="Modifie ta recherche ou tes filtres, ou ajoute un nouveau snippet."
        action={{ label: "Nouveau snippet", onClick: actions.create, primary: true }}
      />
    );

  return (
    <section>
      <SearchBar value={filters.query} onChange={(query) => patch({ query })} />
      {intro}
      {title && <h2>{title}</h2>}
      {subtitle && <p className="muted">{subtitle}</p>}
      <Filters
        filters={filters}
        onChange={patch}
        languages={languages}
        hideCategory={hideCategory}
        count={visible.length}
      />
      <SnippetList snippets={visible} layout={filters.layout} actions={actions} empty={empty} />
    </section>
  );
}