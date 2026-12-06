// src/utils/format.js
// Petites fonctions de formatage de dates.

// "2026-10-02" -> "2 oct. 2026"
// On ajoute midi (T12:00:00) pour éviter qu'un décalage de fuseau horaire
// ne fasse afficher la veille.
export function formatDate(isoDate) {
  return new Date(isoDate + "T12:00:00").toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Date du jour au format "AAAA-MM-JJ" (utilisée pour created / modified).
export function today() {
  return new Date().toISOString().slice(0, 10);
}
