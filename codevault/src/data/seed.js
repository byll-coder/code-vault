// src/data/seed.js
// ------------------------------------------------------------
// Données de base de CodeVault : listes fixes + snippets de départ.
// Ce fichier ne contient aucune logique, uniquement des données.
// ------------------------------------------------------------

// Langages proposés dans le formulaire et dans les filtres.
export const LANGUAGES = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "PHP",
  "Dart",
  "MONGODB",
  "Autre",
];

// Catégories. "icon" est le NOM de l'icône Lucide à afficher :
// le composant qui affiche la catégorie fera la correspondance
// entre ce nom et le vrai composant d'icône (lucide-react).
export const CATEGORIES = [
  { name: "Frontend", icon: "Monitor" },
  { name: "Backend", icon: "Server" },
  { name: "Mobile", icon: "Smartphone" },
  { name: "Base de données", icon: "Database" },
  { name: "Utilitaires", icon: "Wrench" },
  { name: "Autre", icon: "Folder" },
];

// Clé utilisée pour sauvegarder la bibliothèque dans le LocalStorage.
export const STORAGE_KEY = "codevault:snippets";

// Modèle d'un snippet (tous les snippets ont exactement ces champs) :
// {
//   id:       string  -> identifiant unique
//   title:    string  -> nom du snippet
//   desc:     string  -> description courte
//   lang:     string  -> un élément de LANGUAGES
//   cat:      string  -> le "name" d'un élément de CATEGORIES
//   code:     string  -> le code, tel que collé par l'utilisateur
//   fav:      boolean -> true si le snippet est en favori
//   created:  string  -> date de création au format "AAAA-MM-JJ"
//   modified: string  -> date de dernière modification, même format
//   projectId: string | null -> (optionnel) id du projet qui contient ce fichier
//   fileName:  string        -> (optionnel) nom du fichier dans le projet,
//                               ex. "routes/products.js"
// projectId et fileName peuvent être absents (anciens snippets) : on les
// lit toujours avec "??" pour éviter les erreurs.
// }

// Snippets affichés au premier lancement (puis remplacés par ceux
// que l'utilisateur ajoute, car tout est ensuite lu depuis le LocalStorage).
export const SEED_SNIPPETS = [
  {
    id: "s1",
    title: "Récupérer des données avec Fetch API",
    desc: "Requête GET asynchrone avec gestion des erreurs HTTP.",
    lang: "JavaScript",
    cat: "Frontend",
    fav: true,
    created: "2026-10-02",
    modified: "2026-10-02",
    projectId: "p1",
    fileName: "services/api.js",
    code: `async function getUsers() {
  try {
    const res = await fetch("https://api.exemple.com/users");
    if (!res.ok) throw new Error("Erreur " + res.status);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err.message);
    return [];
  }
}`,
  },
  {
    id: "s2",
    title: "Hook useState de React",
    desc: "Compteur simple avec état local dans un composant fonctionnel.",
    lang: "React",
    cat: "Frontend",
    fav: true,
    created: "2026-10-05",
    modified: "2026-10-09",
    code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clics : {count}
    </button>
  );
}`,
  },
  {
    id: "s3",
    title: "Centrer un élément avec Flexbox",
    desc: "Centrage horizontal et vertical dans un conteneur plein écran.",
    lang: "CSS",
    cat: "Frontend",
    fav: false,
    created: "2026-10-07",
    modified: "2026-10-07",
    code: `.container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}`,
  },
  {
    id: "s4",
    title: "Route GET avec Express",
    desc: "Endpoint renvoyant la liste des produits au format JSON.",
    lang: "Node.js",
    cat: "Backend",
    fav: false,
    created: "2026-10-11",
    modified: "2026-10-11",
    projectId: "p1",
    fileName: "routes/products.js",
    code: `const express = require("express");
const router = express.Router();

router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});`,
  },
  {
    id: "s5",
    title: "Filtrer un tableau JavaScript",
    desc: "Garder uniquement les éléments qui respectent une condition.",
    lang: "JavaScript",
    cat: "Utilitaires",
    fav: false,
    created: "2026-10-14",
    modified: "2026-10-14",
    code: `const prices = [12, 45, 8, 120, 30];

const expensive = prices.filter((p) => p > 25);

console.log(expensive); // [45, 120, 30]`,
  },
  {
    id: "s6",
    title: "Fonction de validation de formulaire",
    desc: "Vérifie l'email et la longueur du mot de passe avant l'envoi.",
    lang: "JavaScript",
    cat: "Frontend",
    fav: true,
    created: "2026-10-20",
    modified: "2026-10-22",
    projectId: "p1",
    fileName: "utils/validate.js",
    code: `function validate({ email, password }) {
  const errors = {};
  const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

  if (!re.test(email)) errors.email = "Email invalide";
  if (password.length < 8) errors.password = "8 caractères minimum";

  return errors;
}`,
  },
  {
    id: "s7",
    title: "Navigation vers un nouvel écran",
    desc: "Pousser une nouvelle page sur la pile de navigation Flutter.",
    lang: "Dart",
    cat: "Mobile",
    fav: false,
    created: "2026-11-03",
    modified: "2026-11-03",
    code: `Navigator.push(
  context,
  MaterialPageRoute(
    builder: (context) => const DetailPage(),
  ),
);`,
  },
];

// Couleur du petit point affiché sur le badge de chaque langage.
export const LANGUAGE_COLORS = {
  HTML: "#f08a63",
  CSS: "#7fa8ff",
  JavaScript: "#e5c95c",
  TypeScript: "#6aa5e8",
  React: "#61dafb",
  "Node.js": "#8fd6a8",
  Python: "#7fb0d8",
  PHP: "#9a9ad6",
  Dart: "#5bc4d9",
  Autre: "#9699A9",
};

// Clé du LocalStorage pour les projets (dossiers spéciaux).
export const PROJECTS_KEY = "codevault:projects";

// Modèle d'un projet :
// {
//   id:      string  -> identifiant unique
//   name:    string  -> nom du projet
//   desc:    string  -> description (peut être vide)
//   pinned:  boolean -> true = "à ne pas oublier" (affiché sur le tableau de bord)
//   created: string  -> date de création "AAAA-MM-JJ"
// }
export const SEED_PROJECTS = [
  {
    id: "p1",
    name: "Boutique en ligne",
    desc: "API Express et interface React : les morceaux de code à ne pas oublier.",
    pinned: true,
    created: "2026-10-01",
  },
];
