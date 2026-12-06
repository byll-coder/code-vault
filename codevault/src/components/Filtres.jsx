// src/components/Filters.jsx
// Barre d'outils de la bibliothèque : filtre langage, filtre catégorie,
// tri, compteur de résultats et bascule grille / liste.
// "filters" contient l'état, "onChange" reçoit les champs à modifier.
import { LayoutGrid, List } from "lucide-react";
import { CATEGORIES } from "../data/seed";

const SORTS = [
  ["new", "Plus récents"],
  ["old", "Plus anciens"],
  ["az", "A à Z"],
  ["za", "Z à A"],
];

export default function Filters({ filters, onChange, languages, hideCategory, count }) {
  return (
    <div className="toolbar">
      <select
        className="select"
        aria-label="Filtrer par langage"
        value={filters.lang}
        onChange={(e) => onChange({ lang: e.target.value })}
      >
        <option value="">Tous les langages</option>
        {languages.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      {/* Sur la page d'une catégorie, ce filtre n'a pas de sens : on le cache. */}
      {!hideCategory && (
        <select
          className="select"
          aria-label="Filtrer par catégorie"
          value={filters.cat}
          onChange={(e) => onChange({ cat: e.target.value })}
        >
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      )}

      <select
        className="select"
        aria-label="Trier"
        value={filters.sort}
        onChange={(e) => onChange({ sort: e.target.value })}
      >
        {SORTS.map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>

      <span className="muted">
        {count} résultat{count > 1 ? "s" : ""}
      </span>

      <div className="segmented">
        <button
          type="button"
          className={filters.layout === "grid" ? "is-active" : ""}
          onClick={() => onChange({ layout: "grid" })}
          aria-label="Affichage en grille"
        >
          <LayoutGrid size={16} />
        </button>
        <button
          type="button"
          className={filters.layout === "list" ? "is-active" : ""}
          onClick={() => onChange({ layout: "list" })}
          aria-label="Affichage en liste"
        >
          <List size={16} />
        </button>
      </div>
    </div>
  );
}