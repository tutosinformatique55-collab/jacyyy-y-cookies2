// Génère un cookie SVG stylé selon le parfum
function cookieSVG(type) {
  const base = {
    classique: { fond: "#E3B778", pepites: "#7B4B2A", glacage: null, eclats: [] },
    chocolat:  { fond: "#B77A4B", pepites: "#3E2414", glacage: null, eclats: [] },
    chocolatBlanc: { fond: "#E3B778", pepites: "#5A3418", glacage: "#F6E9DA", eclats: [] },
    bissap:    { fond: "#E8B4B8", pepites: "#8B2942", glacage: "#E8B4B8", eclats: ["#8B2942"] },
    caramel:   { fond: "#D9A066", pepites: "#C77A2E", glacage: null, eclats: [] },
    coco:      { fond: "#EAD3A8", pepites: "#FFFFFF", glacage: null, eclats: [] },
    fruits:    { fond: "#E3B778", pepites: "#C0392B", glacage: null, eclats: [] },
    trois:     { fond: "#B77A4B", pepites: "#F6E9DA", glacage: null, eclats: [] },
    tout:      { fond: "#6B3E26", pepites: "#3E2414", glacage: null, eclats: [] }
  }[type] || { fond: "#E3B778", pepites: "#7B4B2A" };

  const pepites = [];
  // Pépites fixes (positions en %)
  const pos = [[30,35],[55,28],[70,52],[42,62],[25,58],[60,72],[48,45],[75,35],[35,78]];
  pos.forEach(([x,y],i) => {
    if (i < (base.eclats.length ? 7 : 8)) {
      pepites.push(`<circle cx="${x}" cy="${y}" r="${4 + (i%3)}" fill="${base.pepites}" opacity="0.85"/>`);
    }
  });

  // Éclats spéciaux (bissap, fruits)
  const eclats = base.eclats.map(c => 
    `<circle cx="${30 + Math.random()*40}" cy="${30 + Math.random()*40}" r="2" fill="${c}"/>`
  ).join("");

  // Glaçage (chocolat blanc, bissap)
  const glacage = base.glacage
    ? `<ellipse cx="50" cy="42" rx="32" ry="22" fill="${base.glacage}" opacity="0.85"/>`
    : "";

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <radialGradient id="g-${type}" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="${base.fond}" stop-opacity="1"/>
        <stop offset="85%" stop-color="${base.fond}" stop-opacity="1"/>
        <stop offset="100%" stop-color="#8B5A2B" stop-opacity="0.85"/>
      </radialGradient>
    </defs>
    <!-- Cookie principal avec bord irrégulier -->
    <path d="M50 8
             C68 8, 82 14, 89 28
             C94 40, 94 54, 88 66
             C80 80, 66 90, 50 92
             C34 90, 20 80, 12 66
             C6 54, 6 40, 11 28
             C18 14, 32 8, 50 8 Z"
          fill="url(#g-${type})" stroke="#9B6B3A" stroke-width="1.5"/>
    ${glacage}
    ${pepites.join("")}
    ${eclats}
    <!-- Reflet -->
    <ellipse cx="35" cy="30" rx="18" ry="10" fill="#fff" opacity="0.18"/>
  </svg>`;
}

function cookieDataURI(type) {
  return "data:image/svg+xml;utf8," + encodeURIComponent(cookieSVG(type).trim());
}
