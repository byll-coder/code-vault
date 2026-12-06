// src/hooks/useProjects.js
// Même principe que useSnippets, mais pour les projets (dossiers spéciaux) :
// état en mémoire + sauvegarde automatique dans le LocalStorage.

import { useCallback, useEffect, useState } from "react";
import { PROJECTS_KEY, SEED_PROJECTS, STORAGE_KEY } from "../data/seed";
import { hasStoredKey, loadFromStorage, saveToStorage } from "../utils/storage";
import { today } from "../utils/format";

export function useProjects() {
  const [projects, setProjects] = useState(() =>
    // Premier lancement : on montre le projet d'exemple.
    // Si l'utilisateur avait déjà des snippets (ancienne version), on part de zéro
    // pour ne pas lui afficher un projet qu'il n'a pas créé.
    loadFromStorage(
      PROJECTS_KEY,
      hasStoredKey(STORAGE_KEY) ? [] : SEED_PROJECTS,
    ),
  );

  useEffect(() => {
    saveToStorage(PROJECTS_KEY, projects);
  }, [projects]);

  const addProject = useCallback((data) => {
    const project = {
      id: "p" + Date.now(),
      pinned: false,
      created: today(),
      ...data, // name, desc, pinned
    };
    setProjects((list) => [project, ...list]);
  }, []);

  const updateProject = useCallback((id, data) => {
    setProjects((list) =>
      list.map((p) => (p.id === id ? { ...p, ...data } : p)),
    );
  }, []);

  const removeProject = useCallback((id) => {
    setProjects((list) => list.filter((p) => p.id !== id));
  }, []);

  const resetProjects = useCallback(() => setProjects(SEED_PROJECTS), []);

  return { projects, addProject, updateProject, removeProject, resetProjects };
}
