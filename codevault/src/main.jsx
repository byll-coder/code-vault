// src/main.jsx
// Point d'entrée : on branche le composant <App /> sur la div #root
// et on charge les feuilles de style (l'ordre compte : variables d'abord).
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/components.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);