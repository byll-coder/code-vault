// src/components/ProjectCard.jsx
// Carte d'un projet (dossier spécial) : nom, description, punaise si
// "à ne pas oublier", aperçu des fichiers et menu Modifier / Supprimer.
import { FileCode, FolderOpen, Pencil, Pin, Trash2 } from "lucide-react";
import ActionMenu from "./ActionMenu";

export default function ProjectCard({ project, files, onOpen, actions }) {
  return (
    <article
      className="card"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      <div className="card__top">
        <span className="cat-card__icon">
          <FolderOpen size={20} />
        </span>
        <h3>{project.name}</h3>
        {project.pinned && <Pin size={16} className="pin" aria-label="À ne pas oublier" />}
        <ActionMenu
          items={[
            { label: "Modifier", icon: Pencil, onClick: () => actions.editProject(project.id) },
            { label: "Supprimer", icon: Trash2, danger: true, onClick: () => actions.askDeleteProject(project.id) },
          ]}
        />
      </div>

      {project.desc && <p className="card__desc">{project.desc}</p>}

      {/* Aperçu : le nom de fichier (ou le titre) des 3 premiers fichiers. */}
      <ul className="cat-card__list">
        {files.length > 0 ? (
          files.slice(0, 3).map((f) => (
            <li key={f.id}>
              <FileCode size={13} /> {f.fileName || f.title}
            </li>
          ))
        ) : (
          <li>Aucun fichier pour le moment</li>
        )}
      </ul>

      <span className="card__date">
        {files.length} fichier{files.length > 1 ? "s" : ""}
      </span>
    </article>
  );
}