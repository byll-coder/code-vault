// src/components/CopyButton.jsx
// Bouton "copier le code" avec retour visuel : l'icône devient une coche
// verte pendant 1,6 seconde et un message de succès apparaît.
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "../utils/clipboard";

// label : texte optionnel à côté de l'icône (ex. "Copier le code")
export default function CopyButton({ code, notify, label, className = "icon-btn" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  // Nettoyage du minuteur si le composant disparaît avant la fin.
  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleClick(e) {
    e.stopPropagation(); // évite d'ouvrir la carte parente au clic
    const ok = await copyText(code);
    if (!ok) {
      notify("Copie impossible, sélectionne le code manuellement.", "error");
      return;
    }
    setCopied(true);
    notify("Code copié dans le presse-papiers");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      className={`${className} ${copied ? "is-done" : ""}`}
      onClick={handleClick}
      aria-label="Copier le code"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {label && <span>{copied ? "Copié" : label}</span>}
    </button>
  );
}