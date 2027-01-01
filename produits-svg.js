function produitSVG(type) {
  if (type === "brownie") {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="88" rx="34" ry="6" fill="#000" opacity="0.12"/>
      <path d="M18 38 L82 38 L76 78 Q74 86 50 86 Q26 86 24 78 Z" fill="#4A2A18" stroke="#2E1A0E" stroke-width="1.5"/>
      <path d="M18 38 L82 38 L84 48 L16 48 Z" fill="#6B3E22"/>
      <circle cx="38" cy="60" r="4" fill="#2E1A0E"/>
      <circle cx="60" cy="66" r="4.5" fill="#2E1A0E"/>
      <circle cx="50" cy="74" r="3.5" fill="#2E1A0E"/>
      <ellipse cx="42" cy="45" rx="16" ry="5" fill="#fff" opacity="0.22"/>
    </svg>`;
  }
  if (type === "muffin") {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="88" rx="32" ry="6" fill="#000" opacity="0.12"/>
      <path d="M26 54 L74 54 L68 82 Q66 88 50 88 Q34 88 32 82 Z" fill="#C48B8B" stroke="#8B5A5A" stroke-width="1.5"/>
      <path d="M24 54 Q20 34 34 26 Q42 20 50 22 Q58 20 66 26 Q80 34 76 54 Z" fill="#E8B96B" stroke="#B88A4A" stroke-width="1.5"/>
      <circle cx="38" cy="40" r="4" fill="#5A3418"/>
      <circle cx="56" cy="34" r="4" fill="#5A3418"/>
      <circle cx="64" cy="46" r="4" fill="#5A3418"/>
      <circle cx="48" cy="48" r="3.5" fill="#5A3418"/>
      <ellipse cx="40" cy="30" rx="14" ry="6" fill="#fff" opacity="0.25"/>
    </svg>`;
  }
  if (type === "gobelet") {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="90" rx="28" ry="6" fill="#000" opacity="0.12"/>
      <path d="M30 24 L70 24 L64 82 Q63 88 50 88 Q37 88 36 82 Z" fill="#F4C7CE" stroke="#C48B8B" stroke-width="1.5"/>
      <rect x="28" y="18" width="44" height="8" rx="3" fill="#E8B4B8" stroke="#C48B8B" stroke-width="1.5"/>
      <path d="M45 12 Q50 4 55 12" fill="none" stroke="#C48B8B" stroke-width="2" stroke-linecap="round"/>
      <text x="50" y="58" text-anchor="middle" font-family="Pacifico, cursive" font-size="12" fill="#8B2942">Jacyyy.y</text>
      <ellipse cx="42" cy="34" rx="6" ry="10" fill="#fff" opacity="0.25"/>
    </svg>`;
  }
  return "";
}

function produitDataURI(type) {
  return "data:image/svg+xml;utf8," + encodeURIComponent(produitSVG(type).trim());
}

// Ajout Lait et Bissap
const _ancienProduitSVG = produitSVG;
produitSVG = function(type) {
  if (type === "lait") {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="90" rx="28" ry="6" fill="#000" opacity="0.12"/>
      <path d="M35 30 L65 30 L72 85 Q73 90 50 90 Q27 90 28 85 Z" fill="#F5F1E8" stroke="#C48B8B" stroke-width="1.5"/>
      <path d="M35 30 L65 30 L62 42 L38 42 Z" fill="#E8B4B8"/>
      <text x="50" y="65" text-anchor="middle" font-family="Pacifico, cursive" font-size="10" fill="#8B2942">Lait</text>
    </svg>`;
  }
  if (type === "bissap") {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <ellipse cx="50" cy="90" rx="28" ry="6" fill="#000" opacity="0.12"/>
      <path d="M35 30 L65 30 L72 85 Q73 90 50 90 Q27 90 28 85 Z" fill="#B82E4E" stroke="#8B2942" stroke-width="1.5"/>
      <path d="M35 30 L65 30 L62 42 L38 42 Z" fill="#E8B4B8"/>
      <circle cx="50" cy="58" r="12" fill="#F2A7B5" opacity="0.7"/>
      <text x="50" y="62" text-anchor="middle" font-family="Pacifico, cursive" font-size="9" fill="#8B2942">Bissap</text>
    </svg>`;
  }
  return _ancienProduitSVG(type);
};
