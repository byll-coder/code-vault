// src/pages/Settings.jsx
// Paramètres : pour la V1, seulement la réinitialisation de la bibliothèque.
import PageHeader from "../components/PageHeader";

export default function Settings({ onReset }) {
  return (
    <>
      <PageHeader
        title="Paramètres"
        subtitle="Tes données sont stockées dans ce navigateur (LocalStorage)."
      />
      <div className="panel">
        <div>
          <b>Réinitialiser la bibliothèque</b>
          <p className="muted">Remplace tes snippets par les exemples de départ.</p>
        </div>
        <button type="button" className="btn" onClick={onReset}>
          Réinitialiser
        </button>
      </div>
    </>
  );
}