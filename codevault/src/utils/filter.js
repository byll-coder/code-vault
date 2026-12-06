// src/utils/filter.js
// Applique la recherche, les filtres et le tri à une liste de snippets.
// C'est une fonction "pure" : mêmes entrées -> même résultat, rien n'est modifié.

const SORTERS = {
  new: (a, b) => b.created.localeCompare(a.created), // plus récents d'abord
  old: (a, b) => a.created.localeCompare(b.created), // plus anciens d'abord
  az: (a, b) => a.title.localeCompare(b.title, "fr"), // A à Z
  za: (a, b) => b.title.localeCompare(a.title, "fr"), // Z à A
};

export function filterAndSort(snippets, { query, lang, cat, sort }) {
  const q = query.trim().toLowerCase();

  const result = snippets.filter((s) => {
    if (lang && s.lang !== lang) return false;
    if (cat && s.cat !== cat) return false;
    if (!q) return true;
    // La recherche porte sur le titre, la description, le langage,
    // la catégorie, le nom de fichier et le code lui-même.
    return [s.title, s.desc, s.lang, s.cat, s.fileName ?? "", s.code]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  return result.sort(SORTERS[sort] || SORTERS.new);
}
