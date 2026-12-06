// src/pages/Dashboard.jsx
// Page d'accueil : message de bienvenue, recherche, statistiques,
// projets "à ne pas oublier", bibliothèque.
import PageHeader from "../components/PageHeader";
import StatsCards from "../components/StatsCard";
import PinnedProjects from "../components/PinnedProjects";
import Library from "../components/Library";

export default function Dashboard({ snippets, projects, actions }) {
  return (
    <>
      <PageHeader
        title="Bonjour, développeur"
        subtitle="Retrouvez et organisez tous vos morceaux de code au même endroit."
        onNew={actions.create}
      />
      <Library
        snippets={snippets}
        actions={actions}
        title="Ma bibliothèque"
        subtitle="Tous tes extraits de code enregistrés."
        intro={
          <>
            <StatsCards snippets={snippets} />
            <PinnedProjects projects={projects} snippets={snippets} actions={actions} />
          </>
        }
      />
    </>
  );
}