// src/pages/Projects.jsx
// Les projets (dossiers spéciaux). Deux affichages dans la même page :
//  1. aucun projet choisi -> la grille des projets (épinglés en premier) ;
//  2. un projet choisi    -> ses fichiers (snippets) avec un bouton retour.
import { FolderOpen, Pencil, Trash2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Library from "../components/Library";
import ProjectCard from "../components/ProjectCard";
import EmptyState from "../components/EmptyState";

export default function Projects({ snippets, projects, selectedProject, onSelectProject, onBack, actions }) {
  const project = projects.find((p) => p.id === selectedProject);

  // Affichage 2 : le contenu d'un projet.
  if (project) {
    const files = snippets.filter((s) => s.projectId === project.id);
    // Dans un projet, "ajouter" crée directement un fichier de CE projet.
    const projectActions = { ...actions, create: () => actions.createInProject(project.id) };

    return (
      <>
        <PageHeader
          title={project.name}
          subtitle={project.desc || "Les fichiers de ce projet."}
          newLabel="Ajouter un fichier"
          onNew={() => actions.createInProject(project.id)}
          back={{ label: "Projets", onClick: onBack }}
        />
        <div className="project-tools">
          <button type="button" className="btn" onClick={() => actions.editProject(project.id)}>
            <Pencil size={15} /> Modifier le projet
          </button>
          <button type="button" className="btn" onClick={() => actions.askDeleteProject(project.id)}>
            <Trash2 size={15} /> Supprimer le projet
          </button>
        </div>
        <Library snippets={files} actions={projectActions} emptyVariant="project" />
      </>
    );
  }

  // Affichage 1 : la grille. Les projets "à ne pas oublier" passent devant,
  // puis les plus récents.
  const sorted = [...projects].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || b.created.localeCompare(a.created)
  );

  return (
    <>
      <PageHeader
        title="Projets"
        subtitle="Un dossier par projet important, avec les morceaux de code à ne pas oublier."
        newLabel="Nouveau projet"
        onNew={actions.newProject}
      />
      <div className="snippet-grid">
        {sorted.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="Aucun projet pour l’instant"
            text="Crée un dossier pour regrouper les morceaux de code d’un projet important."
            action={{ label: "Nouveau projet", onClick: actions.newProject, primary: true }}
          />
        ) : (
          sorted.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              files={snippets.filter((s) => s.projectId === p.id)}
              onOpen={() => onSelectProject(p.id)}
              actions={actions}
            />
          ))
        )}
      </div>
    </>
  );
}