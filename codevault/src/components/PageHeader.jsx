// src/components/PageHeader.jsx
// En-tête commun à toutes les pages : titre, sous-titre, bouton d'action
// (par défaut "Nouveau snippet") et (optionnel) un bouton retour.
import { ArrowLeft, Plus } from "lucide-react";

export default function PageHeader({ title, subtitle, onNew, newLabel = "Nouveau snippet", back }) {
  return (
    <div className="page-head">
      <div>
        {back && (
          <button type="button" className="btn page-head__back" onClick={back.onClick}>
            <ArrowLeft size={16} />
            {back.label}
          </button>
        )}
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </div>
      {onNew && (
        <button type="button" className="btn btn--primary" onClick={onNew}>
          <Plus size={16} />
          {newLabel}
        </button>
      )}
    </div>
  );
}