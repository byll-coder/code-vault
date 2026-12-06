// src/hooks/useSnippets.js
// Le "cerveau" des données : il garde la liste des snippets en mémoire (state),
// la synchronise avec le LocalStorage et expose les actions pour la modifier.
// Aucun composant n'accède directement au LocalStorage : tout passe ici.

import { useCallback, useEffect, useState } from "react";
import { SEED_SNIPPETS, STORAGE_KEY } from "../data/seed";
import { loadFromStorage, saveToStorage } from "../utils/storage";
import { today } from "../utils/format";

export function useSnippets() {
  // Au premier rendu, on lit le LocalStorage (ou on prend les snippets de départ).
  // Passer une fonction à useState => elle n'est exécutée qu'une seule fois.
  const [snippets, setSnippets] = useState(() =>
    loadFromStorage(STORAGE_KEY, SEED_SNIPPETS),
  );

  // À chaque changement de la liste, on la sauvegarde.
  useEffect(() => {
    saveToStorage(STORAGE_KEY, snippets);
  }, [snippets]);

  // Ajouter : le nouveau snippet est placé en tête de liste.
  const addSnippet = useCallback((data) => {
    const now = today();
    const snippet = {
      id: "s" + Date.now(),
      fav: false,
      created: now,
      modified: now,
      ...data, // title, desc, lang, cat, code
    };
    setSnippets((list) => [snippet, ...list]);
  }, []);

  // Modifier : on remplace les champs reçus et on met à jour la date de modification.
  const updateSnippet = useCallback((id, data) => {
    setSnippets((list) =>
      list.map((s) => (s.id === id ? { ...s, ...data, modified: today() } : s)),
    );
  }, []);

  // Supprimer : on garde tous les snippets sauf celui-là.
  const removeSnippet = useCallback((id) => {
    setSnippets((list) => list.filter((s) => s.id !== id));
  }, []);

  // Favori : on inverse la valeur (true <-> false).
  const toggleFav = useCallback((id) => {
    setSnippets((list) =>
      list.map((s) => (s.id === id ? { ...s, fav: !s.fav } : s)),
    );
  }, []);

  // Quand un projet est supprimé, ses fichiers ne sont PAS supprimés :
  // on les détache simplement du projet (ils restent dans la bibliothèque).
  const unlinkProject = useCallback((projectId) => {
    setSnippets((list) =>
      list.map((s) =>
        s.projectId === projectId ? { ...s, projectId: null } : s,
      ),
    );
  }, []);

  // Remet les exemples de départ (utilisé dans Paramètres).
  const resetSnippets = useCallback(() => setSnippets(SEED_SNIPPETS), []);

  return {
    snippets,
    addSnippet,
    updateSnippet,
    removeSnippet,
    toggleFav,
    unlinkProject,
    resetSnippets,
  };
}
