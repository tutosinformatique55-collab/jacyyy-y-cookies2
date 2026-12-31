// ============================================
// Jacyyy.y Cookies - Configuration Firebase
// ============================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, doc, getDocs, getDoc,
  addDoc, setDoc, updateDoc, deleteDoc,
  onSnapshot, query, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCY2kwvXgwKCvJo-yXx6VVnuoowMrsf4bU",
  authDomain: "jacyyy-y-cookies.firebaseapp.com",
  projectId: "jacyyy-y-cookies",
  storageBucket: "jacyyy-y-cookies.firebasestorage.app",
  messagingSenderId: "760577237440",
  appId: "1:760577237440:web:edcf773e42743a5feda825"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ---------- PARFUMS ----------
export async function getParfums() {
  const snap = await getDocs(collection(db, "parfums"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export function onParfums(callback) {
  return onSnapshot(collection(db, "parfums"), snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export async function ajouterParfum(parfum) {
  return await addDoc(collection(db, "parfums"), parfum);
}

export async function majParfum(id, data) {
  return await updateDoc(doc(db, "parfums", id), data);
}

export async function supprimerParfum(id) {
  return await deleteDoc(doc(db, "parfums", id));
}

// ---------- DATES BLOQUÉES ----------
export function onDatesBloquees(callback) {
  return onSnapshot(collection(db, "dates_bloquees"), snap => {
    callback(snap.docs.map(d => d.id)); // ex: ["2026-12-25", ...]
  });
}

export async function bloquerDate(dateStr) {
  return await setDoc(doc(db, "dates_bloquees", dateStr), { bloquee: true });
}

export async function debloquerDate(dateStr) {
  return await deleteDoc(doc(db, "dates_bloquees", dateStr));
}

// ---------- COMMANDES ----------
export async function enregistrerCommande(num, data) {
  return await setDoc(doc(db, "commandes", num), data);
}

export function onCommandes(callback) {
  return onSnapshot(collection(db, "commandes"), snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export async function majStatutCommande(num, statut) {
  return await updateDoc(doc(db, "commandes", num), { statut });
}

export async function getCommande(num) {
  const d = await getDoc(doc(db, "commandes", num));
  return d.exists() ? { id: d.id, ...d.data() } : null;
}
