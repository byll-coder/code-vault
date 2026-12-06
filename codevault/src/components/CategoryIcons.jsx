// src/components/CategoryIcon.jsx
// Transforme le NOM d'icône stocké dans data/seed.js (ex. "Monitor")
// en vrai composant d'icône Lucide.
import { Database, Folder, Monitor, Server, Smartphone, Wrench } from "lucide-react";

const ICONS = { Monitor, Server, Smartphone, Database, Wrench, Folder };

export default function CategoryIcon({ name, size = 20 }) {
  const Icon = ICONS[name] ?? Folder; // Folder si le nom est inconnu
  return <Icon size={size} />;
}