"use strict";
// ---- Configuration -------------------------------------------------------------------------------------------
const API = "https://mohamedsamake8322-sene-disease-api.hf.space";
const STREAMLIT = "https://sene-disease.streamlit.app";
const COMMUNITY_URL = `${STREAMLIT}/community_page`;
const ASSISTANT_URL = `${STREAMLIT}/assistant_page`;
const MAX_SIDE = 1600, JPEG_Q = 0.9, TIMEOUT_MS = 120000, HIST_MAX = 30, HIST_KEY = "sene_hist_v1", LANG_KEY = "sene_lang";

// ---- Textes --------------------------------------------------------------------------------------------------
const I18N = {
  fr: {
    tab_diag: "🌿 Diagnostic", tab_hist: "🖼️ Historique",
    tab_community: "🤝 Communauté", tab_assistant: "💬 Assistance",
    community_intro: "Échangez avec les producteurs et partagez vos questions agricoles.",
    community_title: "La communauté Sènè",
    community_text: "Retrouvez les discussions, posez une question et partagez votre expérience avec d'autres producteurs.",
    community_open: "Ouvrir la communauté",
    community_note: "La connexion et les publications s'ouvrent sur l'application sécurisée Sènè Disease.",
    assistant_intro: "Des informations agronomiques utiles, avec des limites clairement expliquées.",
    assistant_title: "Assistance agronomique",
    assistant_text: "L'assistant conversationnel est en préparation. La page explique ce qui est prévu et permet de rejoindre la communauté.",
    assistant_open: "Voir l'assistance",
    assistant_note: "Aucune recommandation de dosage n'est fournie sans source officielle vérifiée.",
    intro: "Prenez ou choisissez une photo pour obtenir une piste de diagnostic. Le résultat reste indicatif.",
    mode_label: "Que voulez-vous analyser ?", m_auto: "Auto", m_disease: "Maladie", m_insect: "Insecte", m_all: "Tout",
    culture_label: "Culture (recommandé)", culture_any: "— Je ne sais pas / autre —",
    take: "📷 Prendre une photo", pick: "🖼️ Galerie", analyze: "Analyser la photo",
    sending: "Analyse en cours… (le serveur peut mettre jusqu'à une minute à se réveiller)", prep: "Préparation de la photo…",
    err_net: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.", err_api: "Erreur du serveur : ",
    limits_t: "Limites de l'application",
    limits_p: "Elle connaît surtout des feuilles de cultures courantes et des ravageurs. Elle peut se tromper sur les fruits abîmés, les plantes entières vues de loin et les débuts de virose. Quand elle ne sait pas, elle le dit. Ne traitez jamais sur la seule base de ce résultat : faites confirmer par un technicien agricole.",
    hist_note: "Les résultats sont gardés sur cet appareil uniquement.", hist_clear: "Vider l'historique", hist_empty: "Aucune analyse pour le moment.",
    full: "Version complète (Streamlit)", offline: "Pas de connexion : l'analyse nécessite Internet.",
    lv_classe: "Diagnostic", lv_probable: "Probable", lv_hesitation: "À départager", lv_famille: "Cause probable", lv_groupe: "Cause probable", lv_aucun: "Je ne sais pas",
    sain: "Aucun symptôme reconnu", reliab: "Fiabilité", culture: "Culture", alts: "Autres possibilités", quality: "Qualité de la photo", newp: "Nouvelle photo",
    q_ok: "Photo de bonne qualité.", chosen: "Photo prête."
  },
  en: {
    tab_diag: "🌿 Diagnosis", tab_hist: "🖼️ History",
    tab_community: "🤝 Community", tab_assistant: "💬 Assistant",
    community_intro: "Connect with producers and share your agricultural questions.",
    community_title: "The Sènè community",
    community_text: "Browse discussions, ask a question, and share your experience with other producers.",
    community_open: "Open community",
    community_note: "Sign-in and posting open in the secure Sènè Disease app.",
    assistant_intro: "Useful agronomic information, with clear explanations of its limitations.",
    assistant_title: "Agronomic assistance",
    assistant_text: "The conversational assistant is in preparation. Its page explains what is planned and links to the community.",
    assistant_open: "View assistance",
    assistant_note: "No dosage recommendations are provided without verified official sources.",
    intro: "Take or choose a photo to get a diagnosis lead. The result is indicative only.",
    mode_label: "What do you want to analyze?", m_auto: "Auto", m_disease: "Disease", m_insect: "Insect", m_all: "All",
    culture_label: "Crop (recommended)", culture_any: "— I don't know / other —",
    take: "📷 Take a photo", pick: "🖼️ Gallery", analyze: "Analyze photo",
    sending: "Analyzing… (the server may take up to a minute to wake up)", prep: "Preparing the photo…",
    err_net: "Cannot reach the server. Check your connection and try again.", err_api: "Server error: ",
    limits_t: "App limits",
    limits_p: "It mostly knows leaves of common crops and pests. It can be wrong on damaged fruits, whole plants seen from afar and early virus symptoms. When it does not know, it says so. Never treat based only on this result: have it confirmed by an agricultural technician.",
    hist_note: "Results are kept on this device only.", hist_clear: "Clear history", hist_empty: "No analysis yet.",
    full: "Full version (Streamlit)", offline: "No connection: analysis needs Internet.",
    lv_classe: "Diagnosis", lv_probable: "Probable", lv_hesitation: "Undecided", lv_famille: "Probable cause", lv_groupe: "Probable cause", lv_aucun: "I don't know",
    sain: "No symptom recognized", reliab: "Reliability", culture: "Crop", alts: "Other possibilities", quality: "Photo quality", newp: "New photo",
    q_ok: "Good quality photo.", chosen: "Photo ready."
  }
};
let lang = (() => { try { return localStorage.getItem(LANG_KEY) || (navigator.language || "fr").slice(0, 2); } catch (e) { return "fr"; } })();
if (!I18N[lang]) lang = "fr";
const T = k => I18N[lang][k] || k;

// ---- Aides ---------------------------------------------------------------------------------------------------
const $ = id => document.getElementById(id);
function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) { if (k === "class") n.className = v; else if (v !== null && v !== undefined) n.setAttribute(k, v); }
  for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c)));
  return n;
}
function store(key, val) { try { if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null"); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }

let mode = "auto", blob = null, thumb = null, cultures = {};

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(n => { n.textContent = T(n.dataset.i); });
  $("lang").textContent = lang === "fr" ? "EN" : "FR";
  $("community-link").href = COMMUNITY_URL;
  $("assistant-link").href = ASSISTANT_URL;
  renderHistory();
  fillCultures();
}

// ---- Cultures ------------------------------------------------------------------------------------------------
function fillCultures() {
  const sel = $("culture"), cur = sel.value;
  sel.replaceChildren(el("option", { value: "" }, T("culture_any")));
  Object.entries(cultures).sort((a, b) => a[1].localeCompare(b[1], lang)).forEach(([k, v]) => sel.append(el("option", { value: k }, v)));
  sel.value = cur;
}
async function loadCultures() {
  try {
    const r = await fetch(API + "/cultures"); if (!r.ok) throw 0;
    cultures = await r.json(); fillCultures();
  } catch (e) { /* le serveur se réveille : on réessaiera à l'analyse */ }
}

// ---- Photo : réduction avant envoi ---------------------------------------------------------------------------
async function prepare(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const sc = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const make = async (s, q) => {
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(res, "image/jpeg", q));
  };
  const out = await make(sc, JPEG_Q);
  const th = await make(Math.min(1, 160 / Math.max(bmp.width, bmp.height)), 0.7);
  const dataUrl = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(th); });
  bmp.close && bmp.close();
  return { out, dataUrl };
}
async function onFile(ev) {
  const f = ev.target.files[0]; ev.target.value = ""; if (!f) return;
  setStatus(T("prep"));
  try {
    const p = await prepare(f); blob = p.out; thumb = p.dataUrl;
    $("pimg").src = URL.createObjectURL(blob); $("preview").hidden = false; $("pq").textContent = T("chosen");
    $("go").disabled = false; $("result").hidden = true; setStatus("");
  } catch (e) { setStatus(T("err_api") + e, true); }
}
function setStatus(msg, err) { const s = $("status"); s.hidden = !msg; s.textContent = msg || ""; s.className = "status" + (err ? " err" : ""); }

// ---- Analyse -------------------------------------------------------------------------------------------------
async function analyze() {
  if (!blob) return;
  $("go").disabled = true; setStatus(T("sending")); $("result").hidden = true;
  const fd = new FormData();
  fd.append("file", blob, "photo.jpg"); fd.append("mode", mode); fd.append("culture", $("culture").value);
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(API + "/predict", { method: "POST", body: fd, signal: ctl.signal });
    if (!r.ok) { let d = ""; try { d = (await r.json()).detail; } catch (e) {} throw new Error(T("err_api") + (d || r.status)); }
    const data = await r.json(); setStatus(""); showResult(data); saveHistory(data);
    if (!Object.keys(cultures).length) loadCultures();
  } catch (e) {
    setStatus(e.name === "TypeError" || e.name === "AbortError" ? T("err_net") : e.message, true);
  } finally { clearTimeout(timer); $("go").disabled = false; }
}

// ---- Affichage du résultat -----------------------------------------------------------------------------------
function titreResultat(d) {
  const n = d.niveau;
  if (n === "classe") return d.categorie === "Aucun symptôme reconnu" ? T("sain") : (d.display_name || T("lv_classe"));
  if (n === "probable" || n === "hesitation") return (d.top3 || []).slice(0, n === "probable" ? 1 : 2).map(x => x.display_name || x.disease).join(" / ") || T("lv_" + n);
  if (n === "groupe") return (d.groupe && d.groupe.nom) || T("lv_groupe");
  if (n === "famille") return (d.famille && d.famille.nom) || T("lv_famille");
  return T("lv_aucun");
}
function styleNiveau(d) {
  if (d.niveau === "classe") return d.categorie === "Aucun symptôme reconnu" ? "sain" : "";
  return { probable: "probable", hesitation: "probable", famille: "cause", groupe: "cause", aucun: "aucun" }[d.niveau] || "aucun";
}
function showResult(d) {
  const box = $("result"); box.hidden = false;
  const pct = Math.max(0, Math.min(100, Math.round((d.confidence || 0) * 100)));
  const card = el("div", { class: "res " + styleNiveau(d) },
    el("span", { class: "tag" }, T("lv_" + d.niveau)),
    d.categorie && d.categorie !== "—" ? el("span", { class: "tag" }, d.categorie) : null,
    d.fiabilite ? el("span", { class: "tag" }, T("reliab") + " : " + d.fiabilite) : null,
    el("h2", {}, titreResultat(d)),
    d.niveau !== "aucun" ? el("div", { class: "bar" }, el("i", { style: "width:" + pct + "%" })) : null,
    el("p", {}, (d.message || "").split("\n⚠")[0]),
    ...(d.avertissements || []).map(w => el("p", { class: "warn" }, "⚠ " + w))
  );
  if ((d.top3 || []).length > 1 && ["probable", "hesitation", "classe"].includes(d.niveau)) {
    card.append(el("b", {}, T("alts")), ...d.top3.slice(1, 3).map(x => el("div", { class: "alt" }, el("span", {}, x.display_name || x.disease), el("span", {}, x.confidence_pct))));
  }
  const q = d.qualite || {};
  if (q.niveau && q.niveau !== "bonne" && ((q.problemes || []).length || (q.conseils || []).length)) {
    card.append(el("p", { class: "warn" }, "📷 " + T("quality") + " : " + [...(q.problemes || []), ...(q.conseils || [])].join(" ")));
  }
  card.append(el("button", { class: "btn small", onclick: () => { $("preview").hidden = true; blob = null; $("go").disabled = true; box.hidden = true; window.scrollTo(0, 0); } }, T("newp")));
  box.replaceChildren(card);
  card.scrollIntoView({ behavior: "smooth", block: "start" });
  if (d.api_version) $("ver").textContent = "API " + d.api_version;
}

// ---- Historique (sur l'appareil) -----------------------------------------------------------------------------
function saveHistory(d) {
  const h = store(HIST_KEY) || [];
  h.unshift({ t: Date.now(), titre: titreResultat(d), niveau: d.niveau, culture: cultures[$("culture").value] || $("culture").value || "", msg: (d.message || "").split("\n⚠")[0], thumb });
  store(HIST_KEY, h.slice(0, HIST_MAX));
  renderHistory();
}
function renderHistory() {
  const h = store(HIST_KEY) || [], box = $("hlist");
  if (!h.length) { box.replaceChildren(el("p", { class: "hint" }, T("hist_empty"))); return; }
  box.replaceChildren(...h.map(x => el("div", { class: "h-item" },
    x.thumb ? el("img", { src: x.thumb, alt: "" }) : null,
    el("div", {}, el("b", {}, x.titre), el("small", {}, [T("lv_" + x.niveau), x.culture, new Date(x.t).toLocaleString(lang)].filter(Boolean).join(" · ")))
  )));
}

// ---- Branchements ---------------------------------------------------------------------------------------------
$("cam").addEventListener("change", onFile); $("gal").addEventListener("change", onFile); $("go").addEventListener("click", analyze);
$("modes").addEventListener("click", e => { const b = e.target.closest("button[data-m]"); if (!b) return; mode = b.dataset.m; document.querySelectorAll("#modes button").forEach(x => x.classList.toggle("on", x === b)); });
$("lang").addEventListener("click", () => { lang = lang === "fr" ? "en" : "fr"; try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} applyLang(); });
const navTabs = [...document.querySelectorAll('nav [role="tab"]')];
const views = {
  diag: $("v-diag"),
  hist: $("v-hist"),
  community: $("v-community"),
  assistant: $("v-assistant")
};
function tab(view) {
  for (const button of navTabs) {
    const active = button.dataset.view === view;
    button.classList.toggle("on", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  for (const [name, panel] of Object.entries(views)) panel.hidden = name !== view;
  window.scrollTo(0, 0);
}
navTabs.forEach((button, index) => {
  button.addEventListener("click", () => tab(button.dataset.view));
  button.addEventListener("keydown", event => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % navTabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + navTabs.length) % navTabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = navTabs.length - 1;
    else return;
    event.preventDefault();
    navTabs[next].focus();
    tab(navTabs[next].dataset.view);
  });
});
$("hclear").addEventListener("click", () => { store(HIST_KEY, []); renderHistory(); });
function net() { $("off").hidden = navigator.onLine; } addEventListener("online", net); addEventListener("offline", net); net();
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
applyLang(); loadCultures();
