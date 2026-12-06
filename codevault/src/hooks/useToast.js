// src/hooks/useToast.js
// Gère les petits messages éphémères (succès / erreur) en bas de l'écran.

import { useCallback, useState } from "react";

export function useToast() {
  const [toasts, setToasts] = useState([]);

  // push("Message") ou push("Message", "error")
  const push = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, message, type }]);
    // Le message disparaît tout seul après 2,6 secondes.
    setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  return { toasts, push };
}
