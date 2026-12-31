import { onParfums } from "./firebase.js";

const PARFUMS_DEFAUT = [
  { id: 1, nom: "Classique", desc: "Vanille, pépites fondantes", prix: 1500, cat: "classique", type: "classique", img: "images/classique.png", dispo: true, nouveau: false },
  { id: 2, nom: "Chocolat au lait", desc: "Grosses pépites fondantes", prix: 1500, cat: "chocolat", type: "chocolat", img: "images/chocolat-lait.png", dispo: true, nouveau: false },
  { id: 3, nom: "Bissap", desc: "Hibiscus, note acidulée", prix: 2000, cat: "fruite", type: "bissap", img: "images/bissap.png", dispo: true, nouveau: true },
  { id: 4, nom: "Caramel beurre salé", desc: "Caramel fondant, fleur de sel", prix: 2000, cat: "gourmand", type: "caramel", img: "images/caramel.png", dispo: true, nouveau: false },
  { id: 5, nom: "Chocolat blanc", desc: "Chocolat blanc, framboises", prix: 2000, cat: "chocolat", type: "chocolatBlanc", img: "images/chocolat-blanc.png", dispo: true, nouveau: false },
  { id: 6, nom: "Noix de coco", desc: "Coco râpée, moelleux", prix: 1500, cat: "gourmand", type: "coco", img: "images/coco.png", dispo: true, nouveau: false },
  { id: 7, nom: "Fruits rouges", desc: "Framboise, fraise", prix: 2000, cat: "fruite", type: "fruits", img: "images/fruits-rouges.png", dispo: true, nouveau: false },
  { id: 8, nom: "Trois chocolats", desc: "Noir, lait, blanc", prix: 2000, cat: "chocolat", type: "trois", img: "images/trois-chocolats.png", dispo: true, nouveau: false },
  { id: 9, nom: "Tout chocolat", desc: "Cacao intense", prix: 1500, cat: "chocolat", type: "tout", img: "images/tout-chocolat.png", dispo: true, nouveau: false },
];

let PARFUMS = [...PARFUMS_DEFAUT];

let tailleBox = 6;
let box = [];
let filtreActif = "tous";

const boxSauvee = JSON.parse(localStorage.getItem("jacyyy_box") || "[]");
if (boxSauvee.length) {
  box = boxSauvee;
  localStorage.removeItem("jacyyy_box");
}

const grille = document.getElementById("grille");
const boxGrid = document.getElementById("boxGrid");
const compteur = document.getElementById("compteur");
const btnPanier = document.getElementById("btnPanier");
const taillesBtns = document.querySelectorAll(".taille-btn");
const filtresBtns = document.querySelectorAll(".filtres button");

function renderGrille() {
  if (!grille) return;
  grille.innerHTML = "";
  PARFUMS
    .filter(p => filtreActif === "tous" || p.cat === filtreActif)
    .forEach(p => {
      const nbDansBox = box.filter(id => id === p.id).length;
      const card = document.createElement("div");
      card.className = "cookie-card" + (p.dispo ? "" : " epuise");
      const imgSrc = cookieDataURI(p.type);
      card.innerHTML = `
        ${p.nouveau ? '<span class="tag-nouveau">Nouveau</span>' : ''}
        <img class="cookie-img" src="${imgSrc}" alt="${p.nom}" onerror="this.src='${cookieDataURI(p.type)}'">
        <span class="badge-ajout ${nbDansBox ? 'actif' : ''}">
          ${p.dispo ? (nbDansBox || '+') : '✕'}
        </span>
        <h4>${p.nom}</h4>
        <p class="desc">${p.desc}</p>
        <p class="prix">${p.prix.toLocaleString('fr-FR')} FCFA</p>
      `;
      card.querySelector(".cookie-img").addEventListener("click", (e) => {
        e.stopPropagation();
        window.location.href = `parfum.html?id=${p.id}`;
      });
      card.querySelector("h4").addEventListener("click", (e) => {
        e.stopPropagation();
        window.location.href = `parfum.html?id=${p.id}`;
      });
      card.querySelector(".badge-ajout").addEventListener("click", (e) => {
        e.stopPropagation();
        if (!p.dispo) return;
        if (box.length >= tailleBox) return;
        ajouterCookie(p.id, card);
      });
      grille.appendChild(card);
    });
}

function ajouterCookie(id, cardEl) {
  box.push(id);
  renderGrille();
  renderBox();
  const img = cardEl.querySelector(".cookie-img");
  const start = img.getBoundingClientRect();
  const slot = boxGrid.querySelectorAll(".box-slot")[box.length - 1];
  if (!slot) return;
  const end = slot.getBoundingClientRect();

  const fly = document.createElement("img");
  fly.src = img.src;
  fly.className = "cookie-fly";
  fly.style.left = start.left + "px";
  fly.style.top = start.top + "px";
  document.body.appendChild(fly);

  requestAnimationFrame(() => {
    const dx = end.left - start.left + (end.width - start.width) / 2;
    const dy = end.top - start.top + (end.height - start.height) / 2;
    fly.style.transform = `translate(${dx}px, ${dy}px) scale(.6) rotate(360deg)`;
    fly.style.opacity = "0.9";
  });
  setTimeout(() => fly.remove(), 650);
}

function renderBox() {
  if (!boxGrid) return;
  boxGrid.innerHTML = "";
  boxGrid.style.gridTemplateColumns = tailleBox === 12 ? "repeat(4, 1fr)" : "repeat(3, 1fr)";
  for (let i = 0; i < tailleBox; i++) {
    const slot = document.createElement("div");
    slot.className = "box-slot" + (box[i] ? " rempli" : "");
    if (box[i]) {
      const p = PARFUMS.find(x => x.id === box[i]);
      if (p) {
        const imgSrc = cookieDataURI(p.type);
        slot.innerHTML = `<img src="${cookieDataURI(p.type)}" alt="">`;
        slot.addEventListener("click", () => retirerCookie(i));
      }
    } else {
      slot.innerHTML = `<span class="coeur">♡</span>`;
    }
    boxGrid.appendChild(slot);
  }
  const restant = tailleBox - box.length;
  compteur.textContent = `${box.length} sur ${tailleBox} cookies`;
  if (restant > 0) {
    btnPanier.disabled = true;
    btnPanier.textContent = `Encore ${restant} à choisir`;
  } else {
    btnPanier.disabled = false;
    const total = box.reduce((s, id) => s + (PARFUMS.find(p => p.id === id)?.prix || 0), 0);
    btnPanier.textContent = `Ajouter au panier, ${total.toLocaleString('fr-FR')} FCFA`;
  }
}

function retirerCookie(index) {
  box.splice(index, 1);
  renderGrille();
  renderBox();
}

taillesBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    taillesBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    tailleBox = parseInt(btn.dataset.taille);
    if (box.length > tailleBox) box = box.slice(0, tailleBox);
    renderGrille();
    renderBox();
  });
});

filtresBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filtresBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtreActif = btn.dataset.filtre;
    renderGrille();
  });
});

document.getElementById("btnCompleter")?.addEventListener("click", () => {
  const dispos = PARFUMS.filter(p => p.dispo);
  let guard = 0;
  while (box.length < tailleBox && guard < 200) {
    guard++;
    const counts = dispos.map(p => ({ p, n: box.filter(id => id === p.id).length }));
    counts.sort((a, b) => a.n - b.n);
    const choix = counts[0].p;
    box.push(choix.id);
  }
  renderGrille();
  renderBox();
});

document.getElementById("btnVider")?.addEventListener("click", () => {
  box = [];
  renderGrille();
  renderBox();
});

document.getElementById("btnPanier")?.addEventListener("click", () => {
  if (btnPanier.disabled) return;
  const total = box.reduce((s, id) => s + (PARFUMS.find(p => p.id === id)?.prix || 0), 0);
  localStorage.setItem("jacyyy_box_final", JSON.stringify(box));
  localStorage.setItem("jacyyy_total", total);
  window.location.href = "box-finale.html";
});

if (grille) {
  renderGrille();
  renderBox();
}

onParfums(list => {
  if (list && list.length > 0) {
    PARFUMS = list
      .sort((a, b) => (a.ordre || 99) - (b.ordre || 99))
      .map((p, i) => ({
        id: p.ordre || (i + 1),
        nom: p.nom,
        desc: p.desc || "",
        prix: p.prix,
        cat: p.cat || "classique",
        type: p.type || "classique",
        img: p.img || `images/${p.type || "classique"}.png`,
        dispo: p.dispo !== false,
        nouveau: !!p.nouveau
      }));
    renderGrille();
    renderBox();
  }
});

// ==== Bouton panier robuste ====
document.addEventListener("DOMContentLoaded", () => {
  const b = document.getElementById("btnPanier");
  if (b) {
    b.addEventListener("click", () => {
      if (b.disabled) return;
      const total = box.reduce((s, id) => s + (PARFUMS.find(p => p.id === id)?.prix || 0), 0);
      localStorage.setItem("jacyyy_box_final", JSON.stringify(box));
      localStorage.setItem("jacyyy_total", total);
      window.location.href = "box-finale.html";
    });
  }
});
