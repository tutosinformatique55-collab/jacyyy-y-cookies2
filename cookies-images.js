// ============================================
// Images des cookies intégrées (data URI)
// ============================================

function cookieImage(type) {
  const config = {
    classique:     { fond1: "#E3B778", fond2: "#C8924A", bord: "#A87432", pepites: "#6B3E1D", glacage: null },
    chocolat:      { fond1: "#B77A4B", fond2: "#8E5A32", bord: "#6B4220", pepites: "#3E2210", glacage: null },
    chocolatBlanc: { fond1: "#E3B778", fond2: "#C8924A", bord: "#A87432", pepites: "#5A3418", glacage: "#F3E2D2" },
    bissap:        { fond1: "#F2A7B5", fond2: "#D97C92", bord: "#B85C74", pepites: "#8B2942", glacage: "#F7C4CE" },
    caramel:       { fond1: "#E3A55E", fond2: "#C7843A", bord: "#A66B28", pepites: "#D98C2E", glacage: null },
    coco:          { fond1: "#EFD9A8", fond2: "#D6BC85", bord: "#B89F6A", pepites: "#FFFFFF", glacage: null },
    fruits:        { fond1: "#E8B96B", fond2: "#C8924A", bord: "#A87432", pepites: "#C0392B", glacage: null },
    trois:         { fond1: "#B77A4B", fond2: "#8E5A32", bord: "#6B4220", pepites: "#F3E2D2", glacage: null },
    tout:          { fond1: "#7A4A28", fond2: "#5A3418", bord: "#3E2210", pepites: "#2A1508", glacage: null }
  }[type] || { fond1: "#E3B778", fond2: "#C8924A", bord: "#A87432", pepites: "#6B3E1D" };

  const pos = [
    [32,30,5],[58,26,6],[68,46,5],[44,56,6],[26,52,5],
    [60,66,6],[46,40,4],[74,34,4],[36,70,5],[54,76,4]
  ];
  const pepites = pos.map(([x,y,r], i) => {
    const col = type === "trois"
      ? ["#2A1508","#F3E2D2","#5A3418"][i % 3]
      : config.pepites;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="0.95"/>`;
  }).join("");

  const glacage = config.glacage
    ? `<ellipse cx="50" cy="42" rx="32" ry="22" fill="${config.glacage}" opacity="0.9"/>`
    : "";

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <radialGradient id="g-${type}" cx="38%" cy="32%" r="75%">
        <stop offset="0%" stop-color="${config.fond1}"/>
        <stop offset="70%" stop-color="${config.fond2}"/>
        <stop offset="100%" stop-color="${config.bord}"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="54" rx="40" ry="38" fill="#8B5A2B" opacity="0.18"/>
    <path d="M50 8 C66 7, 80 14, 88 28 C93 40, 93 54, 88 66 C80 80, 66 91, 50 92 C34 91, 20 80, 12 66 C7 54, 7 40, 12 28 C20 14, 34 7, 50 8 Z"
          fill="url(#g-${type})" stroke="${config.bord}" stroke-width="1.5"/>
    ${glacage}
    ${pepites}
    <ellipse cx="34" cy="28" rx="16" ry="8" fill="#fff" opacity="0.28"/>
  </svg>`;
}

function cookieDataURI(type) {
  return "data:image/svg+xml;utf8," + encodeURIComponent(cookieImage(type).trim());
}
