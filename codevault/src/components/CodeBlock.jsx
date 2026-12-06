// src/components/CodeBlock.jsx
// Affiche du code avec coloration syntaxique.
// preview = true -> version courte pour les cartes (quelques lignes + fondu).
import { useMemo } from "react";
import { tokenize } from "../utils/highlight.";

export default function CodeBlock({ code, preview = false }) {
  // On ne redécoupe le code que s'il change.
  const tokens = useMemo(() => tokenize(code), [code]);

  return (
    <pre className={`code ${preview ? "code--preview" : ""}`}>
      <code>
        {tokens.map((t, i) => (
          <span key={i} className={`tok-${t.type}`}>
            {t.text}
          </span>
        ))}
      </code>
    </pre>
  );
}