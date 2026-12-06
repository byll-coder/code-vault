// src/utils/storage.js
// Lecture / écriture dans le LocalStorage, avec protection contre les erreurs
// (stockage plein, navigation privée, JSON corrompu...).

// Lit la valeur sauvegardée. Si rien n'existe ou si les données sont
// invalides, on renvoie "fallback" (ici : les snippets de départ).
export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    // On vérifie que c'est bien un tableau avant de lui faire confiance.
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// Sauvegarde la valeur sous forme de texte JSON.
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Si la sauvegarde échoue, l'app continue de fonctionner en mémoire.
  }
}

// Indique si une clé existe déjà dans le LocalStorage.
// Sert à savoir si l'utilisateur a déjà utilisé l'application.
export function hasStoredKey(key) {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}
