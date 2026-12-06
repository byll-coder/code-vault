// src/App.jsx
// Chef d'orchestre de l'application. Il garde :
//  - les données : snippets (useSnippets), projets (useProjects), toasts (useToast) ;
//  - l'état de l'interface : page active, catégorie / projet choisi,
//    modale ouverte, menu mobile ouvert.
// Il regroupe toutes les actions dans l'objet "actions" qui descend
// jusqu'aux cartes par les props.
import { useState } from "react";
import { Menu } from "lucide-react";
import { useSnippets } from "./hooks/useSnippets";
import { useProjects } from "./hooks/useProjects";
import { useToast } from "./hooks/useToast";
import Sidebar from "./components/Sidebar";
import Toasts from "./components/Toast";
import SnippetForm from "./components/SnippetForm";
import SnippetDetail from "./components/SnippetDetail";
import ProjectForm from "./components/ProjectForm";
import ConfirmDialog from "./components/ConfirmDialog";
import Dashboard from "./pages/Dashboard";
import AllSnippets from "./pages/AllSnippets";
import Favorites from "./pages/Favorites";
import Projects from "./pages/Project";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";

export default function App() {
  const {
    snippets, addSnippet, updateSnippet, removeSnippet, toggleFav, unlinkProject, resetSnippets,
  } = useSnippets();
  const { projects, addProject, updateProject, removeProject, resetProjects } = useProjects();
  const { toasts, push: notify } = useToast();

  // Page active : "dashboard" | "all" | "favorites" | "projects" | "categories" | "settings"
  const [view, setView] = useState("dashboard");
  const [selectedCat, setSelectedCat] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  // Modale ouverte : null ou { type, id?, projectId? } avec type =
  // "detail" | "form" | "delete" (snippets) ou "project-form" | "project-delete" (projets)
  const [modal, setModal] = useState(null);
  const [sideOpen, setSideOpen] = useState(false);

  // L'élément concerné par la modale (null pour un nouvel ajout).
  // On le relit dans la liste à chaque rendu : ainsi le détail reflète
  // tout de suite un changement de favori.
  const isSnippetModal = ["detail", "form", "delete"].includes(modal?.type);
  const current = isSnippetModal && modal.id ? snippets.find((s) => s.id === modal.id) : null;
  const currentProject = !isSnippetModal && modal?.id ? projects.find((p) => p.id === modal.id) : null;

  const closeModal = () => setModal(null);

  function navigate(next) {
    setView(next);
    setSelectedCat(null);
    setSelectedProject(null);
    setSideOpen(false);
  }

  // Toutes les actions disponibles pour les cartes, les pages et les modales.
  const actions = {
    // snippets
    open: (id) => setModal({ type: "detail", id }),
    create: () => setModal({ type: "form" }),
    edit: (id) => setModal({ type: "form", id }),
    askDelete: (id) => setModal({ type: "delete", id }),
    toggleFav: (id) => {
      const snippet = snippets.find((s) => s.id === id);
      toggleFav(id);
      notify(snippet.fav ? "Retiré des favoris" : "Ajouté aux favoris");
    },
    // projets
    projectName: (id) => projects.find((p) => p.id === id)?.name ?? null,
    createInProject: (projectId) => setModal({ type: "form", projectId }),
    newProject: () => setModal({ type: "project-form" }),
    editProject: (id) => setModal({ type: "project-form", id }),
    askDeleteProject: (id) => setModal({ type: "project-delete", id }),
    openProject: (id) => {
      setView("projects");
      setSelectedCat(null);
      setSelectedProject(id);
    },
    notify,
  };

  // Formulaire de snippet : ajout si pas d'id, modification sinon.
  function handleSave(data) {
    if (modal.id) {
      updateSnippet(modal.id, data);
      notify("Snippet mis à jour");
    } else {
      addSnippet(data);
      notify("Snippet enregistré");
    }
    closeModal();
  }

  function handleDelete() {
    removeSnippet(modal.id);
    notify("Snippet supprimé");
    closeModal();
  }

  // Formulaire de projet : création si pas d'id, modification sinon.
  function handleSaveProject(data) {
    if (modal.id) {
      updateProject(modal.id, data);
      notify("Projet mis à jour");
    } else {
      addProject(data);
      notify("Projet créé");
    }
    closeModal();
  }

  // Supprimer un projet : ses fichiers restent dans la bibliothèque.
  function handleDeleteProject() {
    unlinkProject(modal.id);
    removeProject(modal.id);
    if (selectedProject === modal.id) setSelectedProject(null);
    notify("Projet supprimé");
    closeModal();
  }

  // Choisit quelle page afficher.
  function renderPage() {
    switch (view) {
      case "all":
        return <AllSnippets snippets={snippets} actions={actions} />;
      case "favorites":
        return <Favorites snippets={snippets} actions={actions} />;
      case "projects":
        return (
          <Projects
            snippets={snippets}
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onBack={() => setSelectedProject(null)}
            actions={actions}
          />
        );
      case "categories":
        return (
          <Categories
            snippets={snippets}
            selectedCat={selectedCat}
            onSelectCat={setSelectedCat}
            onBack={() => setSelectedCat(null)}
            actions={actions}
          />
        );
      case "settings":
        return (
          <Settings
            onReset={() => {
              resetSnippets();
              resetProjects();
              setSelectedProject(null);
              notify("Bibliothèque réinitialisée");
            }}
          />
        );
      default:
        return <Dashboard snippets={snippets} projects={projects} actions={actions} />;
    }
  }

  return (
    <div className="app">
      <Sidebar
        view={view}
        counts={{
          all: snippets.length,
          favorites: snippets.filter((s) => s.fav).length,
          projects: projects.length,
        }}
        isOpen={sideOpen}
        onNavigate={navigate}
        onClose={() => setSideOpen(false)}
      />

      <div className="content-wrap">
        {/* Barre du haut : visible seulement sur mobile (voir CSS). */}
        <header className="topbar">
          <button type="button" className="icon-btn" onClick={() => setSideOpen(true)} aria-label="Ouvrir le menu">
            <Menu size={20} />
          </button>
          CodeVault
        </header>

        {/* key : quand la page, la catégorie ou le projet change, React recrée
            la page et ses filtres repartent de zéro. */}
        <main className="content" key={view + (selectedCat ?? "") + (selectedProject ?? "")}>
          {renderPage()}
        </main>
      </div>

      {modal?.type === "detail" && current && (
        <SnippetDetail snippet={current} actions={actions} onClose={closeModal} />
      )}
      {modal?.type === "form" && (!modal.id || current) && (
        <SnippetForm
          key={modal.id ?? "new"}
          snippet={current}
          projects={projects}
          defaultProjectId={modal.projectId}
          onSave={handleSave}
          onClose={closeModal}
          notify={notify}
        />
      )}
      {modal?.type === "delete" && current && (
        <ConfirmDialog
          title="Supprimer ce snippet ?"
          message={`« ${current.title} » sera définitivement supprimé de ta bibliothèque.`}
          onConfirm={handleDelete}
          onCancel={closeModal}
        />
      )}
      {modal?.type === "project-form" && (!modal.id || currentProject) && (
        <ProjectForm
          key={modal.id ?? "new-project"}
          project={currentProject}
          onSave={handleSaveProject}
          onClose={closeModal}
          notify={notify}
        />
      )}
      {modal?.type === "project-delete" && currentProject && (
        <ConfirmDialog
          title="Supprimer ce projet ?"
          message={`Le projet « ${currentProject.name} » sera supprimé. Ses fichiers restent dans ta bibliothèque.`}
          onConfirm={handleDeleteProject}
          onCancel={closeModal}
        />
      )}

      <Toasts toasts={toasts} />
    </div>
  );
}