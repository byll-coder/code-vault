// src/components/PinnedProjects.jsx
// Bloc du tableau de bord : les projets marqués "à ne pas oublier".
// Il ne s'affiche pas du tout s'il n'y en a aucun.
import ProjectCard from "./ProjectCard";

export default function PinnedProjects({ projects, snippets, actions }) {
  const pinned = projects.filter((p) => p.pinned);
  if (pinned.length === 0) return null;

  return (
    <div className="pinned-block">
      <h2>À ne pas oublier</h2>
      <p className="muted">Tes projets importants, toujours sous la main.</p>
      <div className="snippet-grid">
        {pinned.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            files={snippets.filter((s) => s.projectId === p.id)}
            onOpen={() => actions.openProject(p.id)}
            actions={actions}
          />
        ))}
      </div>
    </div>
  );
}