// src/components/ActionMenu.jsx
// Bouton "..." qui ouvre un petit menu d'actions (Modifier, Supprimer...).
// Réutilisé par les cartes de snippets et les cartes de projets.
// items : [{ label, icon, onClick, danger }]
import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";

export default function ActionMenu({ items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Quand le menu est ouvert, un clic ailleurs le ferme.
  useEffect(() => {
    if (!open) return;
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div className="card__menu" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        onClick={(e) => {
          e.stopPropagation(); // ne pas ouvrir la carte parente
          setOpen((o) => !o);
        }}
        aria-label="Plus d’actions"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="menu">
          {items.map(({ label, icon: Icon, onClick, danger }) => (
            <button
              key={label}
              type="button"
              className={`menu__item ${danger ? "menu__item--danger" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                onClick();
              }}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}