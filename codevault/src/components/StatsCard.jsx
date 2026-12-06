// src/components/StatsCards.jsx
// Les 4 cartes de statistiques. Tout est calculé à partir de la liste
// des snippets, donc les chiffres sont toujours cohérents avec les données.
import { Code, Folder, Layers, Star } from "lucide-react";

export default function StatsCards({ snippets }) {
  const stats = [
    { icon: Code, value: snippets.length, label: "Snippets enregistrés" },
    // Un Set ne garde que les valeurs uniques : on compte les langages différents.
    { icon: Layers, value: new Set(snippets.map((s) => s.lang)).size, label: "Langages utilisés" },
    { icon: Star, value: snippets.filter((s) => s.fav).length, label: "Favoris" },
    { icon: Folder, value: new Set(snippets.map((s) => s.cat)).size, label: "Catégories actives" },
  ];

  return (
    <div className="stats">
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className="stat">
          <span className="stat__icon">
            <Icon size={20} />
          </span>
          <div>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}