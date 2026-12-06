// src/components/SnippetBadges.jsx
// Les pastilles d'un snippet : langage, catégorie, projet et nom de fichier.
// Partagé par la carte et la fenêtre de détail.
import { FileCode, FolderOpen } from "lucide-react";
import { LANGUAGE_COLORS } from "../data/seed";

export default function SnippetBadges({ snippet, projectName }) {
  const dotColor = LANGUAGE_COLORS[snippet.lang] ?? LANGUAGE_COLORS.Autre;

  return (
    <div className="card__tags">
      <span className="badge" style={{ color: dotColor }}>
        <span className="badge__dot" />
        {snippet.lang}
      </span>
      <span className="badge badge--cat">{snippet.cat}</span>
      {/* projectName vaut null si le snippet n'appartient à aucun projet. */}
      {projectName && (
        <span className="badge badge--cat">
          <FolderOpen size={12} />
          {projectName}
        </span>
      )}
      {snippet.fileName && (
        <span className="badge badge--file">
          <FileCode size={12} />
          {snippet.fileName}
        </span>
      )}
    </div>
  );
}