// src/components/Sidebar.jsx
// Barre latérale fixe. Sur mobile, elle devient un tiroir qui s'ouvre
// avec le bouton menu (isOpen) et se ferme au clic sur le fond sombre.
import { Code, Folder, FolderOpen, LayoutDashboard, Library, Settings, Star } from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "all", label: "Tous mes snippets", icon: Library },
  { id: "favorites", label: "Mes favoris", icon: Star },
  { id: "projects", label: "Projets", icon: FolderOpen },
  { id: "categories", label: "Catégories", icon: Folder },
];

export default function Sidebar({ view, counts, isOpen, onNavigate, onClose }) {
  return (
    <>
      <div className={`scrim ${isOpen ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? "is-open" : ""}`}>
        <div className="sidebar__logo">
          <span className="logo-mark">
            <Code size={18} />
          </span>
          CodeVault
        </div>

        <nav className="nav">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav__item ${view === id ? "is-active" : ""}`}
              onClick={() => onNavigate(id)}
            >
              <Icon size={18} />
              {label}
              {/* Les compteurs n'existent que pour "Tous" et "Favoris". */}
              {counts[id] !== undefined && <span className="nav__count">{counts[id]}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar__foot">
          <button
            type="button"
            className={`nav__item ${view === "settings" ? "is-active" : ""}`}
            onClick={() => onNavigate("settings")}
          >
            <Settings size={18} />
            Paramètres
          </button>
          <div className="user">
            <span className="avatar">D</span>
            <div>
              Développeur
              <small>Bibliothèque personnelle</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}