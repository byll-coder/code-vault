// src/utils/highlight.js
// Mini coloration syntaxique maison : on découpe le code en "tokens"
// (commentaire, texte, mot-clé, nombre, fonction) que <CodeBlock /> colorie.
// Ce n'est pas un vrai parseur : pour plus de précision, tu pourras le
// remplacer plus tard par une librairie (Prism, highlight.js, Shiki).

const KEYWORDS = [
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "import",
  "from",
  "export",
  "default",
  "await",
  "async",
  "new",
  "for",
  "of",
  "try",
  "catch",
  "throw",
  "class",
  "true",
  "false",
  "null",
  "require",
  "display",
  "align-items",
  "justify-content",
  "min-height",
  "context",
  "builder",
  "void",
  "final",
];

// Une seule expression régulière avec 5 groupes, testés dans cet ordre :
// 1 commentaire // ...   2 texte "..." '...' `...`   3 mot-clé
// 4 nombre               5 nom de fonction (mot suivi de "(")
const TOKEN_REGEX = new RegExp(
  `(\\/\\/.*)|("[^"\\n]*"|'[^'\\n]*'|\`[^\`]*\`)|(\\b(?:${KEYWORDS.join("|")})\\b)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*(?=\\())`,
  "g",
);

// Renvoie une liste : [{ type: "keyword", text: "const" }, { type: "plain", text: " x " }, ...]
export function tokenize(code) {
  const tokens = [];
  let last = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    // Le texte entre deux tokens reconnus reste "plain" (sans couleur).
    if (match.index > last) {
      tokens.push({ type: "plain", text: code.slice(last, match.index) });
    }
    const type = match[1]
      ? "comment"
      : match[2]
        ? "string"
        : match[3]
          ? "keyword"
          : match[4]
            ? "number"
            : "function";
    tokens.push({ type, text: match[0] });
    last = TOKEN_REGEX.lastIndex;
  }

  if (last < code.length) {
    tokens.push({ type: "plain", text: code.slice(last) });
  }
  return tokens;
}
