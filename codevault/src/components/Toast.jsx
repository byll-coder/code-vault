// src/components/Toasts.jsx
// Affiche la pile de messages de succès / d'erreur (voir hooks/useToast.js).
import { AlertCircle, Check } from "lucide-react";

export default function Toasts({ toasts }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          {t.type === "error" ? <AlertCircle size={18} /> : <Check size={18} />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}