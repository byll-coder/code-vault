// src/utils/clipboard.js
// Copie un texte dans le presse-papiers. Renvoie true si ça a marché.

export async function copyText(text) {
  try {
    // Méthode moderne (nécessite https ou localhost).
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Méthode de secours pour les vieux navigateurs / contextes restreints.
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}
