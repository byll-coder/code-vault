// src/components/SearchBar.jsx
// Barre de recherche. Le raccourci clavier "/" place le curseur dedans.
import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      const tag = document.activeElement?.tagName;
      // On n'intercepte "/" que si l'utilisateur n'est pas déjà en train d'écrire.
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="search">
      <Search size={18} className="search__icon" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher un snippet, un langage ou un mot-clé..."
        aria-label="Rechercher"
      />
      <kbd className="search__kbd">/</kbd>
    </div>
  );
}