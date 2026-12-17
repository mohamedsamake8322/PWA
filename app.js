"use strict";
// ---- Configuration -------------------------------------------------------------------------------------------
const API = "https://mohamedsamake8322-sene-disease-api.hf.space";
const STREAMLIT = "https://sene-disease.streamlit.app";
const COMMUNITY_URL = `${STREAMLIT}/community_page`;
const ASSISTANT_URL = `${STREAMLIT}/assistant_page`;
const MAX_SIDE = 1600, JPEG_Q = 0.9, TIMEOUT_MS = 120000, HIST_MAX = 60, HIST_KEY = "sene_hist_v1", LANG_KEY = "sene_lang", INSTALL_KEY = "sene_install_dismiss";
const APP_VERSION = "2.9.1";
// Seuils provisoires du contrôle de photo sur l'appareil (conseil seulement, jamais bloquant) : à calibrer sur de vraies photos de terrain.
const Q = { lapMin: 30, darkMax: 55, brightMin: 215, minSide: 600 };

// ---- Textes --------------------------------------------------------------------------------------------------
const I18N = {
  fr: {
    tab_diag: "Diagnostic", tab_hist: "Historique",
    tab_community: "Communauté", tab_assistant: "Assistance",
    tools_dashboard_title: "Outils",
    tools_tile_fertilizer: "Calculateur d’engrais",
    tools_tile_pesticide: "Calcul d’insecticide",
    tools_tile_farming: "Calculateur agricole",
    tools_library_heading: "Bibliothèque",
    tools_library_crops: "Cultures",
    tools_library_pests: "Ravageurs & maladies",
    tools_library_tips: "Conseils de culture",
    tools_library_alerts: "Alertes ravageurs & maladies",
    fiche_view: "Voir la fiche", fiche_hide: "Masquer la fiche", fiche_for: "Fiche : ", fiche_loading: "Chargement de la fiche…", fiche_error: "Impossible de charger la fiche pour le moment. Réessayez avec une connexion Internet.",
    fiche_back: "← Retour à la liste", fiche_search: "Chercher un ravageur ou une maladie", fiche_none_match: "Aucune fiche ne correspond.",
    fs_desc: "Présentation", fs_stages: "Stades et aspect", fs_obs: "Comment l’observer", fs_symp: "Symptômes", fs_cond: "Conditions favorables", fs_dmg: "Dégâts", fs_prev: "Prévention et lutte sans produit", fs_chem: "Traitements",
    fs_conf: "Confusions possibles", fs_src: "Sources", fs_valid: "Fiche relue par %p le %d", fs_cultures: "Cultures concernées", fs_todo: "À compléter / à vérifier",
    tools_back: "Retour",
    tools_farming_pending: "Le calculateur agricole sera conçu après définition des données et des méthodes à valider.",
    tools_pests_pending: "Les fiches sur les ravageurs et maladies seront ajoutées après validation de sources agricoles fiables.",
    tools_tips_pending: "Les conseils de culture seront ajoutés après validation pour chaque culture et région.",
    tools_alerts_pending: "Les alertes locales seront ajoutées lorsque des sources régionales fiables seront disponibles.",
    tools_intro: "Des outils agricoles sont en préparation. Les calculs seront activés après validation des données locales et des sources officielles.",
    tools_fertilizer_title: "🌱 Préparer un calcul d’engrais",
    tools_fertilizer_note: "Renseignez le contexte de la culture. Aucun dosage n’est calculé pour le moment.",
    tools_crop: "Culture",
    tools_area: "Surface concernée",
    tools_stage: "Stade de la culture",
    tools_fertilizer_product: "Engrais envisagé (facultatif)",
    tools_no_calculation: "🚧 Calcul indisponible : les besoins et doses par culture doivent être vérifiés avec des données agronomiques locales.",
    tools_input_title: "🧪 Préparer un calcul d’insecticide",
    tools_input_note: "Renseignez les informations de la culture, du ravageur et de l’étiquette. Aucun dosage n’est calculé tant que les références locales ne sont pas vérifiées.",
    tools_product_kind: "Type de produit",
    tools_target_pest: "Ravageur ciblé (si connu)",
    tools_country_region: "Pays ou région d’utilisation",
    tools_product_name: "Nom commercial exact du produit",
    tools_registration_number: "Numéro d’homologation (si indiqué)",
    tools_active_ingredient: "Matière active (si connue)",
    tools_formulation: "Formulation et concentration (selon l’étiquette)",
    tools_label_rate: "Dose inscrite sur l’étiquette (saisie de référence uniquement)",
    tools_label_rate_help: "Recopiez l’unité telle qu’elle apparaît sur l’étiquette. Cette application ne la valide pas et ne calcule pas de dose.",
    tools_water: "Volume d’eau à préparer",
    tools_sprayer: "Type de pulvérisateur",
    tools_tank: "Capacité de la cuve",
    tools_custom_tank: "Autre capacité",
    tools_no_recommendation: "⚠️ Aucun produit, dosage ou traitement n’est recommandé. Vérifiez l’homologation locale, l’étiquette et les consignes d’un technicien.",
    tools_library_title: "📚 Bibliothèque des cultures",
    tools_library_note: "La liste actuelle est un point de départ, pas un inventaire complet. Les fiches seront ajoutées après vérification de sources fiables pour chaque région.",
    tools_search_crop: "Rechercher une culture",
    tools_crop_pending: "Fiche en préparation",
    tools_library_empty: "Les cultures disponibles apparaîtront ici dès que la liste sera chargée.",
    confirm_photo: "Valider cette photo et lancer l’analyse",
    review_photo: "Vérifier la photo",
    analysis_step_1: "Préparation de la photo…",
    analysis_step_2: "Analyse des éléments visibles…",
    analysis_step_3: "Recherche des pistes de diagnostic…",
    analysis_step_4: "Préparation des résultats…",
    opt_crop_unknown: "Choisir une culture",
    opt_stage_unknown: "Choisir un stade",
    opt_stage_seedling: "Semis / jeune plant",
    opt_stage_growth: "Croissance végétative",
    opt_stage_flowering: "Floraison",
    opt_stage_fruiting: "Formation des fruits / récolte",
    opt_product_unknown: "Choisir un type",
    opt_product_fertilizer: "Engrais",
    opt_product_crop_protection: "Produit de protection des cultures",
    opt_product_adjuvant: "Adjuvant",
    opt_product_other: "Autre",
    opt_sprayer_unknown: "Choisir un pulvérisateur",
    opt_sprayer_knapsack: "À dos manuel",
    opt_sprayer_motorized: "À dos motorisé",
    opt_sprayer_boom: "Pulvérisateur à rampe",
    opt_sprayer_other: "Autre",
    opt_tank_unknown: "Choisir la capacité",
    opt_tank_15: "15 L",
    opt_tank_16: "16 L",
    opt_tank_20: "20 L",
    opt_tank_25: "25 L",
    opt_tank_custom: "Autre",
    install_title: "Installer Sènè Disease", install_btn: "Installer", install_later: "Plus tard",
    install_ios: "Sur iPhone : touchez Partager, puis « Sur l'écran d'accueil ».", install_sub: "Accès direct depuis l'écran d'accueil, en plein écran.",
    update_msg: "Nouvelle version installée.", update_btn: "Recharger",
    retake: "Reprendre la photo", guide_hint: "Cadrez la zone atteinte", torch_aria: "Lampe", zoom_aria: "Zoom",
    q_ok2: "✓ Photo prête.", q_blur: "La photo semble floue : stabilisez le téléphone et approchez-vous.", q_dark: "La photo est sombre : cherchez plus de lumière.",
    q_bright: "La photo est surexposée : évitez le soleil direct.", q_small: "La photo est petite : rapprochez-vous de la zone atteinte.",
    queued: "Pas de connexion : photo gardée. Elle sera analysée dès le retour d'Internet.", pending_t: "En attente d'analyse", pending_wait: "En attente de connexion",
    pending_now: "Analyser", pending_del: "Retirer", syncing: "Analyse des photos en attente…", synced: "{n} photo(s) analysée(s). Résultat dans l'Historique.",
    sync_err: "Échec : ", share: "Partager", shared_copied: "Résultat copié.", share_title: "Sènè Disease",
    share_foot: "Résultat indicatif, à confirmer par un technicien agricole.",
    fb_q: "Ce résultat était-il correct ?", fb_yes: "👍 Oui", fb_no: "👎 Non", fb_unsure: "❔ Je ne sais pas", fb_thanks: "Merci. Gardé sur cet appareil.",
    del: "Supprimer", close: "Fermer", hist_export: "Exporter (CSV)", hist_empty_t: "Aucune analyse",
    next_t: "Pour une meilleure réponse :", detail_alts: "Autres possibilités", date: "Date", mode_l: "Mode",
    step_photo: "Photo", step_diagnosis: "Piste de diagnostic", step_expert: "Avis d'un expert",
    camera_open: "📸 Prendre une photo", camera_title: "Caméra arrière",
    camera_loading: "Ouverture de la caméra arrière…",
    camera_preview_unavailable: "Aperçu caméra indisponible",
    camera_denied: "Accès caméra refusé. Autorisez-la dans les paramètres du navigateur, puis réessayez.",
    camera_unavailable: "Caméra arrière indisponible sur cet appareil.",
    camera_unsupported: "La caméra en direct n'est pas disponible ici. Essayez l'appareil photo de l'appareil.",
    camera_error: "Impossible d'ouvrir la caméra. Vérifiez l'autorisation, puis réessayez.",
    camera_fallback: "Utiliser l'appareil photo de l'appareil",
    camera_tips: "Conseils", camera_gallery: "Galerie",
    capture_aria: "Prendre la photo", close_aria: "Fermer la caméra",
    capture_error: "Impossible de capturer cette image. Repositionnez la caméra et réessayez.",
    tips_title: "Diagnose Tips — conseils photo",
    tips_light: "Choisissez une lumière naturelle et évitez les ombres fortes.",
    tips_focus: "Approchez-vous de la zone touchée et gardez-la nette.",
    tips_distance: "Tenez le téléphone stable et évitez le zoom numérique.",
    tips_context: "Si possible, ajoutez ensuite une vue d'ensemble de la plante.",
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
    model_outputs: "Sorties du modèle (classes et scores)", output_rank: "Rang", output_class: "Classe du modèle", output_name: "Nom affiché", output_score: "Score", output_guide: "Fiche publiée",
    output_yes: "Oui", output_no: "Non",
    draft_mode_title: "Aperçu de relecture (local, brouillons non validés)",
    draft_mode_help: "Choisissez les fichiers JSON de brouillons pour voir leurs descriptions avec les sorties du modèle. Ils sont lus uniquement dans ce navigateur et ne sont ni envoyés ni publiés.",
    draft_mode_files: "Fichiers à charger (par exemple fiches_redigees_v4.json et fiches_toutes.json)",
    draft_mode_empty: "Aucun brouillon chargé. Les fiches validées de l’API restent prioritaires.",
    draft_mode_loaded: "%n fiches brouillon chargées sur cet appareil.",
    draft_mode_no_fiches: "Aucune fiche brouillon reconnue. Choisissez un JSON contenant des fiches « brouillon_a_valider ».",
    draft_mode_error: "Impossible de charger les brouillons : %e",
    draft_mode_clear: "Effacer l’aperçu local",
    draft_label: "Aperçu brouillon : ",
    draft_warning: "Brouillon non validé — aperçu réservé à la relecture; ne pas utiliser comme conseil agronomique.",
    mode_label: "Que voulez-vous analyser ?", m_auto: "Auto", m_disease: "Maladie", m_insect: "Insecte", m_all: "Tout",
    culture_label: "Culture (recommandé)", culture_any: "— Je ne sais pas / autre —",
    analyze: "Analyser la photo",
    sending: "Analyse en cours… (le serveur peut mettre jusqu'à une minute à se réveiller)", prep: "Préparation de la photo…",
    err_net: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.", err_api: "Erreur du serveur : ",
    limits_t: "Limites de l'application",
    limits_p: "Elle connaît surtout des feuilles de cultures courantes et des ravageurs. Elle peut se tromper sur les fruits abîmés, les plantes entières vues de loin et les débuts de virose. Quand elle ne sait pas, elle le dit. Ne traitez jamais sur la seule base de ce résultat : faites confirmer par un technicien agricole.",
    hist_note: "Les résultats sont gardés sur cet appareil uniquement.", hist_clear: "Vider l'historique", hist_empty: "Aucune analyse pour le moment.",
    full: "Version complète (Streamlit)", offline: "Pas de connexion : l'analyse nécessite Internet.",
    lv_classe: "Diagnostic", lv_probable: "Probable", lv_hesitation: "À départager", lv_famille: "Cause probable", lv_groupe: "Cause probable", lv_aucun: "Je ne sais pas",
    sain: "Aucun symptôme reconnu", reliab: "Fiabilité", culture: "Culture", alts: "Autres possibilités", quality: "Qualité de la photo", newp: "Nouvelle photo",
    diagnosis_heading: "Diagnostic", reference_images: "Photos de comparaison", reference_images_pending: "Les photos de référence seront ajoutées ici dès qu’elles seront disponibles.", disease_sheet: "Fiche descriptive", disease_sheet_pending: "La fiche descriptive de cette maladie ou de ce ravageur est en préparation.",
    q_ok: "Photo de bonne qualité.", chosen: "Photo prête."
  },
  en: {
    tab_diag: "Diagnosis", tab_hist: "History",
    tab_community: "Community", tab_assistant: "Assistant",
    tools_dashboard_title: "Tools",
    tools_tile_fertilizer: "Fertilizer calculator",
    tools_tile_pesticide: "Insecticide calculation",
    tools_tile_farming: "Farming calculator",
    tools_library_heading: "Library",
    tools_library_crops: "Crops",
    tools_library_pests: "Pests & diseases",
    tools_library_tips: "Cultivation tips",
    tools_library_alerts: "Pests & disease alerts",
    fiche_view: "View the guide", fiche_hide: "Hide the guide", fiche_for: "Guide: ", fiche_loading: "Loading the guide…", fiche_error: "The guide cannot be loaded right now. Try again with an Internet connection.",
    fiche_back: "← Back to the list", fiche_search: "Search a pest or disease", fiche_none_match: "No guide matches.",
    fs_desc: "Overview", fs_stages: "Stages and appearance", fs_obs: "How to observe it", fs_symp: "Symptoms", fs_cond: "Favourable conditions", fs_dmg: "Damage", fs_prev: "Prevention and non-chemical control", fs_chem: "Treatments",
    fs_conf: "Possible confusions", fs_src: "Sources", fs_valid: "Reviewed by %p on %d", fs_cultures: "Crops concerned", fs_todo: "To complete / verify",
    tools_back: "Back",
    tools_farming_pending: "The farming calculator will be designed after its data and methods have been defined and validated.",
    tools_pests_pending: "Pest and disease guides will be added after reliable agricultural sources have been validated.",
    tools_tips_pending: "Cultivation tips will be added after validation for each crop and region.",
    tools_alerts_pending: "Local alerts will be added when reliable regional sources are available.",
    tools_intro: "Agricultural tools are in preparation. Calculations will be enabled after local data and official sources are validated.",
    tools_fertilizer_title: "🌱 Prepare a fertilizer calculation",
    tools_fertilizer_note: "Enter the crop context. No application rate is calculated yet.",
    tools_crop: "Crop",
    tools_area: "Area concerned",
    tools_stage: "Crop growth stage",
    tools_fertilizer_product: "Planned fertilizer (optional)",
    tools_no_calculation: "🚧 Calculation unavailable: crop requirements and rates must be verified with local agronomic data.",
    tools_input_title: "🧪 Prepare an insecticide calculation",
    tools_input_note: "Enter the crop, target pest, and product-label details. No dose is calculated until local references have been verified.",
    tools_product_kind: "Product type",
    tools_target_pest: "Target pest (if known)",
    tools_country_region: "Country or region of use",
    tools_product_name: "Exact product trade name",
    tools_registration_number: "Registration number (if shown)",
    tools_active_ingredient: "Active ingredient (if known)",
    tools_formulation: "Formulation and concentration (from the label)",
    tools_label_rate: "Rate printed on the label (reference only)",
    tools_label_rate_help: "Copy the units exactly as printed. This app does not validate the label or calculate a dose.",
    tools_water: "Water volume to prepare",
    tools_sprayer: "Sprayer type",
    tools_tank: "Tank capacity",
    tools_custom_tank: "Other capacity",
    tools_no_recommendation: "⚠️ No product, dose, or treatment is recommended. Check local registration, the label, and guidance from a qualified technician.",
    tools_library_title: "📚 Crop library",
    tools_library_note: "The current list is a starting point, not a complete inventory. Guides will be added after checking reliable sources for each region.",
    tools_search_crop: "Search crops",
    tools_crop_pending: "Guide in preparation",
    tools_library_empty: "Available crops will appear here when the list is loaded.",
    confirm_photo: "Confirm this photo and start analysis",
    review_photo: "Review photo",
    analysis_step_1: "Preparing the photo…",
    analysis_step_2: "Examining visible features…",
    analysis_step_3: "Looking for diagnostic possibilities…",
    analysis_step_4: "Preparing the results…",
    opt_crop_unknown: "Choose a crop",
    opt_stage_unknown: "Choose a growth stage",
    opt_stage_seedling: "Seedling",
    opt_stage_growth: "Vegetative growth",
    opt_stage_flowering: "Flowering",
    opt_stage_fruiting: "Fruit development / harvest",
    opt_product_unknown: "Choose a type",
    opt_product_fertilizer: "Fertilizer",
    opt_product_crop_protection: "Crop-protection product",
    opt_product_adjuvant: "Adjuvant",
    opt_product_other: "Other",
    opt_sprayer_unknown: "Choose a sprayer",
    opt_sprayer_knapsack: "Manual knapsack",
    opt_sprayer_motorized: "Motorized knapsack",
    opt_sprayer_boom: "Boom sprayer",
    opt_sprayer_other: "Other",
    opt_tank_unknown: "Choose a capacity",
    opt_tank_15: "15 L",
    opt_tank_16: "16 L",
    opt_tank_20: "20 L",
    opt_tank_25: "25 L",
    opt_tank_custom: "Other",
    install_title: "Install Sènè Disease", install_btn: "Install", install_later: "Later",
    install_ios: "On iPhone: tap Share, then “Add to Home Screen”.", install_sub: "One tap from your home screen, full screen.",
    update_msg: "New version installed.", update_btn: "Reload",
    retake: "Retake photo", guide_hint: "Frame the affected area", torch_aria: "Torch", zoom_aria: "Zoom",
    q_ok2: "✓ Photo ready.", q_blur: "The photo looks blurry: hold the phone steady and move closer.", q_dark: "The photo is dark: find more light.",
    q_bright: "The photo is overexposed: avoid direct sun.", q_small: "The photo is small: move closer to the affected area.",
    queued: "No connection: photo saved. It will be analyzed when Internet is back.", pending_t: "Waiting for analysis", pending_wait: "Waiting for connection",
    pending_now: "Analyze", pending_del: "Remove", syncing: "Analyzing queued photos…", synced: "{n} photo(s) analyzed. See the History tab.",
    sync_err: "Failed: ", share: "Share", shared_copied: "Result copied.", share_title: "Sènè Disease",
    share_foot: "Indicative result, to be confirmed by an agricultural technician.",
    fb_q: "Was this result correct?", fb_yes: "👍 Yes", fb_no: "👎 No", fb_unsure: "❔ Not sure", fb_thanks: "Thanks. Kept on this device.",
    del: "Delete", close: "Close", hist_export: "Export (CSV)", hist_empty_t: "No analysis",
    next_t: "For a better answer:", detail_alts: "Other possibilities", date: "Date", mode_l: "Mode",
    step_photo: "Photo", step_diagnosis: "Diagnosis lead", step_expert: "Expert review",
    camera_open: "📸 Take a picture", camera_title: "Rear camera",
    camera_loading: "Opening the rear camera…",
    camera_preview_unavailable: "Camera preview unavailable",
    camera_denied: "Camera access was denied. Allow camera access in your browser settings, then try again.",
    camera_unavailable: "The rear camera is unavailable on this device.",
    camera_unsupported: "Live camera access is unavailable here. Try the device camera option.",
    camera_error: "Could not open the camera. Check permission and try again.",
    camera_fallback: "Use the device camera",
    camera_tips: "Photo tips", camera_gallery: "Gallery",
    capture_aria: "Take photo", close_aria: "Close camera",
    capture_error: "Could not capture this image. Reposition the camera and try again.",
    tips_title: "Diagnose Tips",
    tips_light: "Use natural light and avoid strong shadows.",
    tips_focus: "Move close to the affected area and keep it in focus.",
    tips_distance: "Hold the phone steady and avoid digital zoom.",
    tips_context: "If possible, also take a wider photo of the whole plant.",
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
    model_outputs: "Model outputs (classes and scores)", output_rank: "Rank", output_class: "Model class", output_name: "Display name", output_score: "Score", output_guide: "Published guide",
    output_yes: "Yes", output_no: "No",
    draft_mode_title: "Review preview (local, unapproved drafts)",
    draft_mode_help: "Choose draft JSON files to see their descriptions alongside model outputs. They are read only in this browser; they are not uploaded or published.",
    draft_mode_files: "Files to load (for example fiches_redigees_v4.json and fiches_toutes.json)",
    draft_mode_empty: "No drafts loaded. Approved API guides remain the default.",
    draft_mode_loaded: "%n draft guide(s) loaded on this device.",
    draft_mode_no_fiches: "No draft guides found. Choose JSON containing « brouillon_a_valider » fiches.",
    draft_mode_error: "Could not load drafts: %e",
    draft_mode_clear: "Clear local preview",
    draft_label: "Draft preview: ",
    draft_warning: "Unapproved draft — review preview only; do not use as agronomic advice.",
    mode_label: "What do you want to analyze?", m_auto: "Auto", m_disease: "Disease", m_insect: "Insect", m_all: "All",
    culture_label: "Crop (recommended)", culture_any: "— I don't know / other —",
    analyze: "Analyze photo",
    sending: "Analyzing… (the server may take up to a minute to wake up)", prep: "Preparing the photo…",
    err_net: "Cannot reach the server. Check your connection and try again.", err_api: "Server error: ",
    limits_t: "App limits",
    limits_p: "It mostly knows leaves of common crops and pests. It can be wrong on damaged fruits, whole plants seen from afar and early virus symptoms. When it does not know, it says so. Never treat based only on this result: have it confirmed by an agricultural technician.",
    hist_note: "Results are kept on this device only.", hist_clear: "Clear history", hist_empty: "No analysis yet.",
    full: "Full version (Streamlit)", offline: "No connection: analysis needs Internet.",
    lv_classe: "Diagnosis", lv_probable: "Probable", lv_hesitation: "Undecided", lv_famille: "Probable cause", lv_groupe: "Probable cause", lv_aucun: "I don't know",
    sain: "No symptom recognized", reliab: "Reliability", culture: "Crop", alts: "Other possibilities", quality: "Photo quality", newp: "New photo",
    diagnosis_heading: "Diagnosis", reference_images: "Comparison photos", reference_images_pending: "Reference photos will appear here when they are available.", disease_sheet: "Descriptive guide", disease_sheet_pending: "The descriptive guide for this disease or pest is being prepared.",
    q_ok: "Good quality photo.", chosen: "Photo ready."
  }
};
let lang = (() => { try { return localStorage.getItem(LANG_KEY) || "fr"; } catch (e) { return "fr"; } })();
if (!I18N[lang]) lang = "fr";
const T = k => I18N[lang][k] || k;
let draftFiches = new Map(), draftFicheError = null;

// ---- Aides ---------------------------------------------------------------------------------------------------
const $ = id => document.getElementById(id);
function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "class") n.className = v;
    else if (typeof v === "function" && k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== null && v !== undefined) n.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c)));
  return n;
}
function store(key, val) { try { if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null"); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
function idb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error("IndexedDB indisponible"));
    const r = indexedDB.open("sene_db", 1);
    r.onupgradeneeded = () => { const d = r.result; for (const n of ["queue", "photos"]) if (!d.objectStoreNames.contains(n)) d.createObjectStore(n, { keyPath: "id" }); };
    r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
  });
}
async function dbDo(storeName, mode, fn) {
  const d = await idb();
  return new Promise((resolve, reject) => {
    const tx = d.transaction(storeName, mode); const req = fn(tx.objectStore(storeName));
    tx.oncomplete = () => { d.close(); resolve(req ? req.result : undefined); }; tx.onerror = tx.onabort = () => { d.close(); reject(tx.error); };
  });
}
const dbPut = (st, v) => dbDo(st, "readwrite", o => o.put(v));
const dbGet = (st, id) => dbDo(st, "readonly", o => o.get(id));
const dbDel = (st, id) => dbDo(st, "readwrite", o => o.delete(id));
const dbAll = st => dbDo(st, "readonly", o => o.getAll());
let toastTimer = null;
function toast(msg, action) {
  const t = $("toast"); t.replaceChildren(el("span", {}, msg));
  if (action) t.append(el("button", { type: "button", onclick: () => { t.hidden = true; action.fn(); } }, action.label));
  t.hidden = false; clearTimeout(toastTimer); if (!action) toastTimer = setTimeout(() => { t.hidden = true; }, 4500);
}

let apiVersion = "", lastQuality = null, mode = "auto", blob = null, thumb = null, cultures = {}, cameraStream = null, previewUrl = null, cameraRequestId = 0, cameraMetadataHandler = null;

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(n => { n.textContent = T(n.dataset.i); });
  document.querySelectorAll("[data-i-aria]").forEach(n => n.setAttribute("aria-label", T(n.dataset.iAria)));
  if (draftFiches.size) setDraftStatus("draft_mode_loaded", draftFiches.size);
  else if (draftFicheError) setDraftStatus("draft_mode_error", draftFicheError);
  $("draft-clear").hidden = !draftFiches.size;
  $("lang").textContent = lang === "fr" ? "EN" : "FR";
  $("install-sub").textContent = isIos() ? T("install_ios") : T("install_sub");
  $("ver").textContent = "v" + APP_VERSION + (apiVersion ? " · API " + apiVersion : "");
  $("community-link").href = COMMUNITY_URL;
  $("assistant-link").href = ASSISTANT_URL;
  renderHistory(); renderPending();
  fillCultures();
  fillToolOptions();
  renderCropLibrary();
  if (ficheList) renderPestLibrary();
}

// ---- Cultures ------------------------------------------------------------------------------------------------
function fillCultures() {
  const sel = $("culture"), cur = sel.value;
  sel.replaceChildren(el("option", { value: "" }, T("culture_any")));
  Object.entries(cultures).sort((a, b) => cultureName(a[0], a[1]).localeCompare(cultureName(b[0], b[1]), lang)).forEach(([k, v]) => sel.append(el("option", { value: k }, cultureName(k, v))));
  sel.value = cur;
  fillToolOptions();
  renderCropLibrary();
}
function cultureName(code, label) {
  if (lang === "fr") return label || code.replace(/_/g, " ");
  const known = { batol_gourd: "Bottle gourd", blackgram: "Black gram" };
  if (Object.prototype.hasOwnProperty.call(known, code)) return known[code];
  return code.replace(/_/g, " ").replace(/\b[a-z]/g, letter => letter.toUpperCase());
}
function setOptions(select, options, selected) {
  select.replaceChildren(...options.map(([value, label]) => el("option", { value }, label)));
  if (options.some(([value]) => value === selected)) select.value = selected;
}
function fillToolOptions() {
  const cropOptions = [["", T("opt_crop_unknown")], ...Object.entries(cultures)
    .map(([code, label]) => [code, cultureName(code, label)])
    .sort((a, b) => a[1].localeCompare(b[1], lang))];
  for (const id of ["fert-crop", "input-crop"]) {
    const select = $(id);
    if (!select) continue;
    setOptions(select, cropOptions, select.value);
  }
  const optionsByType = {
    stage: [["", "opt_stage_unknown"], ["seedling", "opt_stage_seedling"], ["growth", "opt_stage_growth"], ["flowering", "opt_stage_flowering"], ["fruiting", "opt_stage_fruiting"]],
    product: [["", "opt_product_unknown"], ["fertilizer", "opt_product_fertilizer"], ["crop_protection", "opt_product_crop_protection"], ["adjuvant", "opt_product_adjuvant"], ["other", "opt_product_other"]],
    sprayer: [["", "opt_sprayer_unknown"], ["manual_knapsack", "opt_sprayer_knapsack"], ["motorized_knapsack", "opt_sprayer_motorized"], ["boom", "opt_sprayer_boom"], ["other", "opt_sprayer_other"]],
    tank: [["", "opt_tank_unknown"], ["15", "opt_tank_15"], ["16", "opt_tank_16"], ["20", "opt_tank_20"], ["25", "opt_tank_25"], ["custom", "opt_tank_custom"]]
  };
  document.querySelectorAll("select[data-options]").forEach(select => {
    const choices = optionsByType[select.dataset.options] || [];
    setOptions(select, choices.map(([value, key]) => [value, T(key)]), select.value);
  });
  const customTank = $("custom-tank-wrap");
  if (customTank) customTank.hidden = $("tank-volume").value !== "custom";
}
function renderCropLibrary() {
  const box = $("crop-library");
  if (!box) return;
  const query = ($("library-search").value || "").trim().toLocaleLowerCase(lang);
  const entries = Object.entries(cultures)
    .filter(([code, label]) => `${code} ${cultureName(code, label)}`.toLocaleLowerCase(lang).includes(query))
    .sort((a, b) => cultureName(a[0], a[1]).localeCompare(cultureName(b[0], b[1]), lang));
  if (!entries.length) {
    box.replaceChildren(el("p", { class: "hint" }, T("tools_library_empty")));
    return;
  }
  box.replaceChildren(...entries.map(([code, label]) => el("article", { class: "crop-guide" },
    el("span", { class: "crop-guide-icon", "aria-hidden": "true" }, "🌿"),
    el("div", {}, el("h3", {}, cultureName(code, label)), el("p", {}, T("tools_crop_pending"))))));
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
  try {
    const sc = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const make = async (s, q) => {
      const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      const context = c.getContext("2d");
      if (!context) throw new Error("Image canvas is unavailable.");
      context.drawImage(bmp, 0, 0, c.width, c.height);
      return new Promise((resolve, reject) => c.toBlob(out => out ? resolve(out) : reject(new Error("Could not encode the image.")), "image/jpeg", q));
    };
    const out = await make(sc, JPEG_Q);
    const th = await make(Math.min(1, 160 / Math.max(bmp.width, bmp.height)), 0.7);
    const dataUrl = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(new Error("Could not prepare the image preview."));
      r.readAsDataURL(th);
    });
    return { out, dataUrl };
  } finally {
    if (bmp.close) bmp.close();
  }
}

async function usePhoto(file, fromCamera) {
  if (fromCamera) setCameraStatus(T("prep"));
  else setStatus(T("prep"));
  try {
    const p = await prepare(file);
    blob = p.out; thumb = p.dataUrl;
    document.body.classList.add("photo-selected");
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(blob);
    $("pimg").src = previewUrl; $("preview").hidden = false; showQuality(blob);
    $("go").disabled = false; $("result").hidden = true; setStatus("");
    closeCamera();
    openPhotoReview();
  } catch (e) {
    if (fromCamera) setCameraStatus(T("capture_error"), true);
    else setStatus(T("err_api") + e.message, true);
  }
}
async function onFile(ev) {
  const file = ev.target.files[0];
  ev.target.value = "";
  if (!file) return;
  closeCamera();
  await usePhoto(file, false);
}
async function measureQuality(b) {
  const bmp = await createImageBitmap(b);
  try {
    const sc = Math.min(1, 256 / Math.max(bmp.width, bmp.height)), w = Math.max(8, Math.round(bmp.width * sc)), h = Math.max(8, Math.round(bmp.height * sc));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true }); ctx.drawImage(bmp, 0, 0, w, h);
    const px = ctx.getImageData(0, 0, w, h).data, g = new Float32Array(w * h); let sum = 0;
    for (let i = 0; i < w * h; i++) { g[i] = 0.299 * px[4 * i] + 0.587 * px[4 * i + 1] + 0.114 * px[4 * i + 2]; sum += g[i]; }
    let ls = 0, l2 = 0, n = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x, l = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - w] - g[i + w]; ls += l; l2 += l * l; n++;
    }
    return { lap: l2 / n - (ls / n) ** 2, mean: sum / (w * h), w: bmp.width, h: bmp.height };
  } finally { if (bmp.close) bmp.close(); }
}
function qualityIssues(q) {
  const m = [];
  if (Math.max(q.w, q.h) < Q.minSide) m.push("q_small");
  if (q.mean < Q.darkMax) m.push("q_dark");                    // une photo sombre a toujours peu de contraste : on ne dit pas « floue » en plus
  else { if (q.lap < Q.lapMin) m.push("q_blur"); if (q.mean > Q.brightMin) m.push("q_bright"); }
  return m;
}
async function showQuality(b) {
  const box = $("pq"); box.className = "hint"; box.replaceChildren(T("chosen")); lastQuality = null;
  $("review-quality").textContent = T("chosen");
  try {
    const q = await measureQuality(b); lastQuality = q; const issues = qualityIssues(q);
    if (b !== blob) return;
    box.replaceChildren(...(issues.length ? issues.map(k => el("div", { class: "q-warn" }, "⚠ " + T(k))) : [el("span", { class: "q-ok" }, T("q_ok2"))]));
    $("review-quality").textContent = issues.length ? issues.map(key => T(key)).join(" · ") : T("q_ok2");
  } catch (e) { /* contrôle facultatif */ }
}
function openPhotoReview() {
  if (!previewUrl) return;
  $("review-image").src = previewUrl;
  $("analysis-image").src = previewUrl;
  $("review-quality").textContent = $("pq").textContent || T("chosen");
  $("photo-review").hidden = false;
  document.body.classList.add("photo-review-open");
  $("review-confirm").focus();
}
function closePhotoReview() {
  $("photo-review").hidden = true;
  document.body.classList.remove("photo-review-open");
}
function showAnalysisOverlay(on) {
  const overlay = $("analysis-overlay");
  overlay.hidden = !on;
  document.body.classList.toggle("analysis-open", on);
}
function resetCapture() {
  blob = null; thumb = null; lastQuality = null;
  document.body.classList.remove("photo-selected");
  if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null; }
  closePhotoReview();
  $("preview").hidden = true; $("go").disabled = true; $("result").hidden = true;
}
function setStatus(msg, err) { const s = $("status"); s.hidden = !msg; s.textContent = msg || ""; s.className = "status" + (err ? " err" : ""); }
function setCameraStatus(msg, err) {
  const status = $("camera-status");
  status.hidden = !msg;
  status.textContent = msg || "";
  status.className = "status" + (err ? " err" : "");
}

function closeCamera() {
  cameraRequestId += 1;
  if (cameraMetadataHandler) {
    $("camera-video").removeEventListener("loadedmetadata", cameraMetadataHandler);
    cameraMetadataHandler = null;
  }
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
  $("camera-tools").hidden = true; $("torch").hidden = true; $("zoom").hidden = true; $("torch").setAttribute("aria-pressed", "false");
  const video = $("camera-video");
  video.pause();
  video.srcObject = null;
  video.hidden = true;
  $("camera-placeholder").hidden = false;
  $("camera-placeholder").textContent = T("camera_loading");
  $("capture-photo").disabled = true;
  $("camera-fallback").hidden = true;
  $("tips-panel").hidden = true;
  $("tips-open").setAttribute("aria-expanded", "false");
  $("camera-panel").hidden = true;
  $("open-camera").hidden = false;
  $("go").hidden = false;
  $("preview").hidden = !blob;
  document.body.classList.remove("camera-open");
}

function cameraErrorMessage(error) {
  if (error && (error.name === "NotAllowedError" || error.name === "SecurityError")) return T("camera_denied");
  if (error && (error.name === "NotFoundError" || error.name === "OverconstrainedError")) return T("camera_unavailable");
  if (error && error.name === "NotSupportedError") return T("camera_unsupported");
  return T("camera_error");
}

async function openCamera() {
  const requestId = ++cameraRequestId;
  document.body.classList.add("camera-open");
  $("camera-panel").hidden = false;
  $("open-camera").hidden = true;
  $("go").hidden = true;
  $("preview").hidden = true;
  $("result").hidden = true;
  $("camera-video").hidden = true;
  $("camera-placeholder").hidden = false;
  $("camera-placeholder").textContent = T("camera_loading");
  $("camera-fallback").hidden = true;
  $("tips-panel").hidden = true;
  $("tips-open").setAttribute("aria-expanded", "false");
  setCameraStatus("");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.isSecureContext) {
    $("camera-placeholder").hidden = false;
    $("camera-placeholder").textContent = T("camera_preview_unavailable");
    $("camera-fallback").hidden = false;
    setCameraStatus(T("camera_unsupported"), true);
    return;
  }

  try {
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { exact: "environment" } }, audio: false }); }
    catch (err) {      // pas de caméra « arrière » déclarée (ordinateur, certains téléphones) : on prend la meilleure caméra disponible
      if (err && (err.name === "OverconstrainedError" || err.name === "NotFoundError")) stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      else throw err;
    }
    if (requestId !== cameraRequestId) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    cameraStream = stream; setupCameraTools();
    const video = $("camera-video");
    const showPreview = () => {
      cameraMetadataHandler = null;
      if (requestId !== cameraRequestId || !cameraStream) return;
      $("camera-placeholder").hidden = true;
      $("capture-photo").disabled = false;
    };
    cameraMetadataHandler = showPreview;
    video.addEventListener("loadedmetadata", cameraMetadataHandler, { once: true });
    video.srcObject = cameraStream;
    video.hidden = false;
    await video.play();
    if (video.readyState >= 2 && video.videoWidth) showPreview();
  } catch (error) {
    if (requestId !== cameraRequestId) return;
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }
    $("camera-video").srcObject = null;
    $("camera-video").hidden = true;
    $("camera-placeholder").hidden = false;
    $("camera-placeholder").textContent = T("camera_preview_unavailable");
    $("camera-fallback").hidden = false;
    setCameraStatus(cameraErrorMessage(error), true);
  }
}

function setupCameraTools() {
  const track = cameraStream && cameraStream.getVideoTracks()[0];
  let caps = {}; try { caps = (track && track.getCapabilities && track.getCapabilities()) || {}; } catch (e) {}
  const torch = !!caps.torch, zoom = !!(caps.zoom && caps.zoom.max > caps.zoom.min);
  $("torch").hidden = !torch; $("zoom").hidden = !zoom; $("camera-tools").hidden = !(torch || zoom);
  if (zoom) { const z = $("zoom"); z.min = caps.zoom.min; z.max = caps.zoom.max; z.step = caps.zoom.step || 0.1; z.value = (track.getSettings && track.getSettings().zoom) || caps.zoom.min; }
}
async function applyTrack(c) {
  const track = cameraStream && cameraStream.getVideoTracks()[0]; if (!track) return false;
  try { await track.applyConstraints({ advanced: [c] }); return true; } catch (e) { return false; }
}
async function capturePhoto() {
  buzz(15);
  const video = $("camera-video");
  if (!cameraStream || !video.videoWidth || !video.videoHeight) return;
  const scale = Math.min(1, MAX_SIDE / Math.max(video.videoWidth, video.videoHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  const context = canvas.getContext("2d");
  if (!context) {
    setCameraStatus(T("capture_error"), true);
    return;
  }
  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  try {
    const frame = await new Promise((resolve, reject) => {
      canvas.toBlob(image => image ? resolve(image) : reject(new Error("Could not encode the camera frame.")), "image/jpeg", JPEG_Q);
    });
    await usePhoto(frame, true);
  } catch (error) {
    setCameraStatus(T("capture_error"), true);
  }
}

// ---- Analyse -------------------------------------------------------------------------------------------------
async function callApi(b, m, c) {
  const fd = new FormData();
  fd.append("file", b, "photo.jpg"); fd.append("mode", m); fd.append("culture", c || ""); fd.append("lang", lang);   // l'API (>= 4.4) répond dans la langue de l'interface
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(API + "/predict", { method: "POST", body: fd, signal: ctl.signal });
    if (!r.ok) { let d = ""; try { d = (await r.json()).detail; } catch (e) {} const err = new Error(T("err_api") + (d || r.status)); err.http = true; throw err; }
    return await r.json();
  } finally { clearTimeout(timer); }
}
const cultureLabel = code => cultureName(code, cultures[code]) || code || "";
function showProgress(on) { $("progress").hidden = !on; }
async function analyze() {
  if (!blob) return;
  const ctx = { blob, thumb, mode, culture: $("culture").value }; ctx.cultureLabel = cultureLabel(ctx.culture);
  let analysisSucceeded = false;
  closePhotoReview();
  $("analysis-image").src = previewUrl || "";
  const steps = ["analysis_step_1", "analysis_step_2", "analysis_step_3", "analysis_step_4"];
  let stepIndex = 0;
  $("analysis-step").textContent = T(steps[stepIndex]);
  const stepTimer = setInterval(() => {
    stepIndex = (stepIndex + 1) % steps.length;
    $("analysis-step").textContent = T(steps[stepIndex]);
  }, 1800);
  showAnalysisOverlay(true);
  $("go").disabled = true; setStatus(T("sending")); showProgress(true); $("result").hidden = true;
  try {
    const data = await callApi(ctx.blob, ctx.mode, ctx.culture);
    setStatus(""); const entry = await saveHistory(data, ctx); showResult(data, ctx, entry); buzz([20, 40, 20]);
    analysisSucceeded = true;
    if (!Object.keys(cultures).length) loadCultures();
  } catch (e) {
    if (e.name === "TypeError" || !navigator.onLine) {                 // pas de réseau : on garde la photo
      try { await enqueue(ctx); setStatus(T("queued")); resetCapture(); } catch (e2) { setStatus(T("err_net"), true); }
    } else setStatus(e.name === "AbortError" ? T("err_net") : e.message, true);
  } finally {
    clearInterval(stepTimer);
    showAnalysisOverlay(false);
    showProgress(false);
    $("go").disabled = !blob;
    if (analysisSucceeded) {
      requestAnimationFrame(() => $("result").scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      }));
    }
  }
}
async function enqueue(ctx) {
  await dbPut("queue", { id: uid(), t: Date.now(), blob: ctx.blob, mode: ctx.mode, culture: ctx.culture, cultureLabel: ctx.cultureLabel, thumb: ctx.thumb });
  await renderPending();
}
let syncing = false;
async function syncQueue() {
  if (syncing || !navigator.onLine) return;
  syncing = true;                                                  // verrou posé tout de suite (évite un double envoi si « online » se déclenche deux fois)
  let items = []; try { items = await dbAll("queue"); } catch (e) { syncing = false; return; }
  if (!items.length) { syncing = false; return; }
  await renderPending(true); let ok = 0;
  for (const it of items.sort((a, b) => a.t - b.t)) {
    if (it.err) continue;
    try { const d = await callApi(it.blob, it.mode, it.culture); await saveHistory(d, it); await dbDel("queue", it.id); ok++; }
    catch (e) { if (e.http) { it.err = e.message; await dbPut("queue", it); } else break; }
  }
  syncing = false; await renderPending(); if (ok) { toast(T("synced").replace("{n}", ok)); buzz(20); }
}
async function renderPending(busy) {
  const box = $("pending"); let items = []; try { items = await dbAll("queue"); } catch (e) {}
  const badge = $("hist-badge"); badge.hidden = !items.length; badge.textContent = items.length;
  box.hidden = !items.length; if (!items.length) return;
  box.replaceChildren(el("h3", {}, "⏳ " + T("pending_t") + " (" + items.length + ")"), ...(busy ? [el("p", { class: "hint" }, T("syncing"))] : []),
    ...items.sort((a, b) => a.t - b.t).map(it => el("div", { class: "p-item" },
      it.thumb ? el("img", { src: it.thumb, alt: "" }) : null,
      el("div", { class: "grow" }, [it.cultureLabel, new Date(it.t).toLocaleString(lang)].filter(Boolean).join(" · "), el("br"), it.err ? T("sync_err") + it.err : T("pending_wait")),
      el("button", { class: "btn small", type: "button", onclick: async () => { delete it.err; await dbPut("queue", it); syncQueue(); } }, T("pending_now")),
      el("button", { class: "btn small danger", type: "button", onclick: async () => { await dbDel("queue", it.id); renderPending(); } }, T("pending_del")))));
}

// ---- Affichage du résultat -----------------------------------------------------------------------------------
// Noms scientifiques : l'API (>= 4.3.0) fournit scientific_name / taxon_rank / scientific_italic. Sans eux (ancienne API
// ou historique ancien), on retombe sur le nom courant. Italique uniquement pour genre/espèce (le CSS gère .plain).
const nomDe = x => {
  if (!x) return null;
  const common = x.display_name || x.disease || "";
  const sci = x.scientific_name || "";
  return { sci, it: x.scientific_italic !== false, rank: x.taxon_rank || "", common: common && common.toLowerCase() !== sci.toLowerCase() ? common : "" };
};
function nomsResultat(d) {
  const n = d.niveau;
  if (n === "classe") return d.categorie === "Aucun symptôme reconnu" ? [] : [nomDe(d)].filter(Boolean);
  if (n === "probable" || n === "hesitation") return (d.top3 || []).slice(0, n === "probable" ? 1 : 2).map(nomDe);
  return [];
}
const nomTexte = o => o.sci ? o.sci + (o.common ? " (" + o.common + ")" : "") : o.common;
function nomNode(o) {
  if (!o.sci) return el("span", { class: "common-only" }, o.common);
  return el("span", { class: "nm" },
    el("span", { class: "sci" + (o.it ? "" : " plain") }, o.sci),
    o.rank && o.rank !== "espèce" ? el("span", { class: "rank" }, o.rank) : null,
    o.common ? el("small", { class: "common" }, o.common) : null);
}
function titreResultat(d) {
  const n = d.niveau;
  if (n === "classe") return d.categorie === "Aucun symptôme reconnu" ? T("sain") : (nomsResultat(d).map(nomTexte).join(" / ") || T("lv_classe"));
  if (n === "probable" || n === "hesitation") return nomsResultat(d).map(nomTexte).filter(Boolean).join(" / ") || T("lv_" + n);
  if (n === "groupe") return (d.groupe && (d.groupe.nom_label || d.groupe.nom)) || T("lv_groupe");
  if (n === "famille") return (d.famille && (d.famille.nom_label || d.famille.nom)) || T("lv_famille");
  return T("lv_aucun");
}
// Titre affiché (éléments) : nom scientifique en titre, nom courant dessous ; texte simple si aucun nom scientifique.
function titreNode(d, names) {
  const ns = (names || nomsResultat(d)).filter(o => o && (o.sci || o.common));
  if (!ns.length || (d.niveau === "classe" && d.categorie === "Aucun symptôme reconnu")) return titreResultat(d);
  return el("span", { class: "names" }, ...ns.map(o => el("span", { class: "name-item" }, nomNode(o))));
}
function styleNiveau(d) {
  if (d.niveau === "classe") return d.categorie === "Aucun symptôme reconnu" ? "sain" : "";
  return { probable: "probable", hesitation: "probable", famille: "cause", groupe: "cause", aucun: "aucun" }[d.niveau] || "aucun";
}
function bareMsg(d) { return (d.message || "").split("\n⚠")[0]; }
function shareText(titre, culture, msg) { return ["🌿 " + T("share_title") + " — " + titre + (culture ? " (" + culture + ")" : ""), msg, T("share_foot")].filter(Boolean).join("\n"); }
async function shareResult(titre, culture, msg, photo) {
  const text = shareText(titre, culture, msg);
  try {
    const data = { title: T("share_title"), text };
    if (photo && navigator.canShare && navigator.canShare({ files: [new File([photo], "sene.jpg", { type: "image/jpeg" })] })) data.files = [new File([photo], "sene.jpg", { type: "image/jpeg" })];
    if (navigator.share) { await navigator.share(data); return; }
  } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(T("shared_copied")); } catch (e) { toast(text); }
}
function modelOutputsTable(d) {
  const rows = (d.top3 || []).slice(0, 3);
  if (!rows.length) return null;
  const header = el("thead", {}, el("tr", {},
    el("th", {}, T("output_rank")), el("th", {}, T("output_class")),
    el("th", {}, T("output_name")), el("th", {}, T("output_score")),
    el("th", {}, T("output_guide"))));
  const body = el("tbody", {}, ...rows.map((x, i) => el("tr", {},
    el("td", {}, String(i + 1)),
    el("td", { class: "output-class" }, x.disease || "—"),
    el("td", {}, nomNode(nomDe(x))),
    el("td", {}, x.confidence_pct || (typeof x.confidence === "number" ? Math.round(x.confidence * 100) + "%" : "—")),
    el("td", {}, x.fiche_disponible ? T("output_yes") : T("output_no")))));
  return el("section", { class: "model-output result-section" },
    el("h3", {}, T("model_outputs")),
    el("div", { class: "output-table-wrap" }, el("table", {}, header, body)));
}
function showResult(d, ctx, entry) {
  const box = $("result"); box.hidden = false;
  const p = d.niveau === "groupe" ? (d.groupe || {}).proba : d.niveau === "famille" ? (d.famille || {}).proba : d.confidence;
  const pct = Math.max(0, Math.min(100, Math.round((p || 0) * 100)));
  const titre = titreResultat(d);
  const card = el("div", { class: "res " + styleNiveau(d) },
    el("h2", { class: "result-page-title" }, T("diagnosis_heading")),
    el("span", { class: "tag" }, T("lv_" + d.niveau)),
    d.categorie && d.categorie !== "—" ? el("span", { class: "tag" }, d.categorie_label || d.categorie) : null,
    d.fiabilite ? el("span", { class: "tag" }, T("reliab") + " : " + (d.fiabilite_label || d.fiabilite)) : null,
    el("h2", { class: "res-title" }, titreNode(d)),
    d.niveau !== "aucun" ? el("div", { class: "bar" }, el("i", { style: "width:" + pct + "%" })) : null,
    el("p", {}, (d.message || "").split("\n⚠")[0]),
    ...(d.avertissements || []).map(w => el("p", { class: "warn" }, "⚠ " + w))
  );
  const outputs = modelOutputsTable(d);
  if (outputs) card.append(outputs);
  const q = d.qualite || {};
  if (q.niveau && q.niveau !== "bonne" && ((q.problemes || []).length || (q.conseils || []).length)) {
    card.append(el("p", { class: "warn" }, "📷 " + T("quality") + " : " + [...(q.problemes || []), ...(q.conseils || [])].join(" ")));
  }
  if (["aucun", "groupe", "famille", "hesitation"].includes(d.niveau)) {
    card.append(el("b", {}, T("next_t")), el("ul", { class: "next" }, ...["tips_focus", "tips_light", "tips_context"].map(k => el("li", {}, T(k)))));
  }
  const referenceImages = Array.isArray(d.reference_images)
    ? d.reference_images.slice(0, 4).filter(image => image && typeof image.url === "string" && /^https?:\/\//i.test(image.url))
    : [];
  card.append(el("section", { class: "result-section" },
    el("h3", {}, T("reference_images")),
    referenceImages.length
      ? el("div", { class: "reference-grid" }, ...referenceImages.map(image =>
          el("figure", {}, el("img", { src: image.url, alt: image.label || titre }), image.label ? el("figcaption", {}, image.label) : null)))
      : el("p", { class: "hint" }, T("reference_images_pending"))));
  card.append(ficheSection(d));
  card.append(el("div", { class: "actions" },
    el("button", { class: "btn small", type: "button", onclick: () => shareResult(titre, ctx.cultureLabel, bareMsg(d), ctx.blob) }, "↗ " + T("share")),
    el("button", { class: "btn small", type: "button", onclick: () => { resetCapture(); window.scrollTo(0, 0); openCamera(); } }, "📸 " + T("newp"))));
  if (entry) card.append(feedbackBlock(entry));
  box.replaceChildren(card);
  card.scrollIntoView({ behavior: "smooth", block: "start" });
  if (d.api_version) { apiVersion = d.api_version; $("ver").textContent = "v" + APP_VERSION + " · API " + apiVersion; }
}

// ---- Fiches descriptives (API >= 4.6) ------------------------------------------------------------------------
// L'API ne sert que les fiches VALIDÉES par un agronome. Sans fiche, l'application garde le message « en préparation ».
const ficheCache = new Map();
async function fetchFiche(classe) {
  const key = classe + "|" + lang;
  if (ficheCache.has(key)) return ficheCache.get(key);
  const r = await fetch(API + "/fiche/" + encodeURIComponent(classe) + "?lang=" + lang);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const f = await r.json();
  ficheCache.set(key, f);
  return f;
}
const safeUrl = u => (typeof u === "string" && /^https?:\/\//i.test(u)) ? u : null;
function ficheSec(title, ...content) { return el("section", { class: "fiche-sec" }, el("h4", {}, title), ...content); }
function ficheBloc(bloc) {
  if (typeof bloc === "string") return bloc ? { texte: bloc, sources: [] } : null;
  return bloc && typeof bloc === "object" && bloc.texte ? { texte: bloc.texte, sources: bloc.sources || [] } : null;
}
function ficheListe(blocs) { return Array.isArray(blocs) ? blocs.map(ficheBloc).filter(Boolean) : []; }
function ficheBrouillonVue(classe, fiche) {
  if (!fiche || fiche.statut_fiche !== "brouillon_a_valider") throw new Error("Fiche non brouillon");
  const agent = fiche.agent || {}, noms = fiche.nom_affiche || {}, cites = new Set();
  const noter = bloc => { if (bloc && Array.isArray(bloc.sources)) bloc.sources.forEach(id => cites.add(id)); return bloc; };
  const noterListe = liste => liste.map(noter);
  const nom = value => (value && typeof value === "object" ? value.texte : value) || null;
  const symptomes = Array.isArray(fiche.symptomes) ? fiche.symptomes.filter(x => x && x.texte).map(x => ({ organe: x.organe, texte: x.texte, sources: x.sources || [] })) : [];
  const stades = Array.isArray(fiche.stades) ? fiche.stades.filter(x => x && x.texte).map(x => ({ stade: x.stade, texte: x.texte, sources: x.sources || [] })) : [];
  noterListe(symptomes); noterListe(stades);
  const description = noter(ficheBloc(fiche.description));
  const observation = noter(ficheBloc(fiche.observation));
  const conditions = noter(ficheBloc(fiche.conditions_favorables));
  const degats = noter(ficheBloc(fiche.degats));
  const lutte = noter(ficheBloc(fiche.lutte_chimique_note));
  const prevention = noterListe(ficheListe(fiche.prevention));
  const confusions = noterListe(ficheListe(fiche.confusions));
  const agentNote = ficheBloc(agent.note);
  noter(agentNote);
  const guideSources = (Array.isArray(fiche.sources) ? fiche.sources : []).filter(s => s && cites.has(s.id)).map(s => ({
    id: s.id, titre: s.titre, url: s.url || null, licence: s.licence, consulte: s.consulte
  }));
  return {
    disponible: true, classe, type: fiche.type,
    nom: nom(noms[lang]) || nom(noms.fr) || classe,
    nom_scientifique: agent.nom_scientifique, agent_groupe: agent.groupe,
    agent_note: agentNote && agentNote.texte,
    description, stades, observation, symptomes, conditions_favorables: conditions,
    degats, prevention, lutte, confusions, sources: guideSources,
    a_completer: Array.isArray(fiche.a_completer) ? fiche.a_completer.filter(x => typeof x === "string") : [], validation: fiche.validation || {},
    note_langue: lang === "en" ? "The draft content is currently available in French only." : null,
    avertissement: T("draft_warning")
  };
}
function renderFiche(f, brouillon = false) {
  if (!f || !f.disponible) return el("p", { class: "hint" }, (f && f.message) || T("disease_sheet_pending"));
  const k = [];
  if (brouillon) k.push(el("p", { class: "warn draft-warning" }, T("draft_warning")));
  k.push(el("h3", { class: "fiche-title" }, f.nom));
  if (f.nom_scientifique) k.push(el("p", { class: "fiche-sci" }, el("i", {}, f.nom_scientifique), f.agent_groupe ? " · " + f.agent_groupe : ""));
  if (f.agent_note) k.push(el("p", { class: "hint" }, f.agent_note));
  if (f.description) k.push(ficheSec(T("fs_desc"), el("p", {}, f.description.texte)));
  if ((f.stades || []).length) k.push(ficheSec(T("fs_stages"), el("ul", {}, ...f.stades.map(s => el("li", {}, el("b", {}, s.stade ? s.stade + " : " : ""), s.texte)))));
  if (f.observation) k.push(ficheSec(T("fs_obs"), el("p", {}, f.observation.texte)));
  if ((f.symptomes || []).length) k.push(ficheSec(T("fs_symp"), el("ul", {}, ...f.symptomes.map(s => el("li", {}, el("b", {}, s.organe ? s.organe + " : " : ""), s.texte)))));
  if (f.conditions_favorables) k.push(ficheSec(T("fs_cond"), el("p", {}, f.conditions_favorables.texte)));
  if (f.degats) k.push(ficheSec(T("fs_dmg"), el("p", {}, f.degats.texte)));
  if ((f.prevention || []).length) k.push(ficheSec(T("fs_prev"), el("ul", {}, ...f.prevention.map(s => el("li", {}, s.texte)))));
  if (f.lutte) k.push(ficheSec(T("fs_chem"), el("p", {}, f.lutte.texte)));
  if ((f.confusions || []).length) k.push(ficheSec(T("fs_conf"), el("ul", {}, ...f.confusions.map(s => el("li", {}, s.texte)))));
  if ((f.sources || []).length) k.push(ficheSec(T("fs_src"), el("ul", { class: "fiche-src" }, ...f.sources.map(s => el("li", {},
    safeUrl(s.url) ? el("a", { href: safeUrl(s.url), target: "_blank", rel: "noopener noreferrer" }, s.titre || s.url) : (s.titre || ""), s.licence ? el("small", {}, " — " + s.licence) : null)))));
  if (brouillon && (f.a_completer || []).length) k.push(ficheSec(T("fs_todo"), el("ul", {}, ...f.a_completer.map(item => el("li", {}, item)))));
  if (f.validation && f.validation.par) k.push(el("p", { class: "hint" }, T("fs_valid").replace("%p", f.validation.par).replace("%d", f.validation.date || "")));
  if (f.note_langue) k.push(el("p", { class: "hint" }, f.note_langue));
  if (f.avertissement && !brouillon) k.push(el("p", { class: "warn" }, f.avertissement));
  return el("article", { class: "fiche" + (brouillon ? " draft-fiche" : "") }, ...k);
}
// Charge et affiche une fiche dans `zone` ; renvoie quand c'est fait.
async function montrerFiche(zone, classe, brouillon = false) {
  if (brouillon) {
    try { zone.replaceChildren(renderFiche(ficheBrouillonVue(classe, draftFiches.get(classe)), true)); }
    catch (e) { zone.replaceChildren(el("p", { class: "warn" }, T("fiche_error"))); }
    return;
  }
  zone.replaceChildren(el("p", { class: "hint" }, T("fiche_loading")));
  try { zone.replaceChildren(renderFiche(await fetchFiche(classe))); }
  catch (e) { zone.replaceChildren(el("p", { class: "warn" }, T("fiche_error"))); }
}
function setDraftStatus(key, value) {
  const status = $("draft-status");
  if (!status) return;
  status.textContent = T(key).replace(key === "draft_mode_loaded" ? "%n" : "%e", String(value == null ? "" : value));
  status.classList.toggle("err", key === "draft_mode_error");
}
async function chargerFichesBrouillon(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  draftFiches = new Map();
  draftFicheError = null;
  $("draft-clear").hidden = true;
  setDraftStatus("draft_mode_empty");
  try {
    const fiches = new Map();
    for (const file of files) {
      const data = JSON.parse(await file.text());
      if (!data || Array.isArray(data) || typeof data !== "object") throw new Error(file.name + " : JSON invalide");
      const priorite = /fiches_redigees_v4\.json$/i.test(file.name) ? 2 : 1;
      for (const [id, fiche] of Object.entries(data)) {
        if (!fiche || fiche.statut_fiche !== "brouillon_a_valider") continue;
        const classe = typeof fiche.classe === "string" ? fiche.classe : id;
        if (!/^[a-z0-9][a-z0-9_]*$/i.test(classe)) continue;
        const precedente = fiches.get(classe);
        if (!precedente || priorite >= precedente.priorite) fiches.set(classe, { fiche, priorite });
      }
    }
    if (!fiches.size) throw new Error(T("draft_mode_no_fiches"));
    draftFiches = new Map(Array.from(fiches, ([classe, item]) => [classe, item.fiche]));
    $("draft-clear").hidden = false;
    setDraftStatus("draft_mode_loaded", draftFiches.size);
  } catch (e) {
    draftFicheError = e && e.message ? e.message : String(e);
    setDraftStatus("draft_mode_error", draftFicheError);
  } finally {
    event.target.value = "";
  }
}
function effacerFichesBrouillon() {
  draftFiches.clear();
  draftFicheError = null;
  $("draft-files").value = "";
  $("draft-clear").hidden = true;
  setDraftStatus("draft_mode_empty");
}
function nomFicheBrouillon(classe) {
  const noms = (draftFiches.get(classe) || {}).nom_affiche || {};
  const valeur = noms[lang] || noms.fr;
  return (valeur && typeof valeur === "object" ? valeur.texte : valeur) || classe;
}
function ficheCandidates(d) {
  const cands = [];
  if (d.fiche_disponible && d.diagnostic) cands.push({ classe: d.diagnostic, nom: null, brouillon: false });
  else if (["probable", "hesitation"].includes(d.niveau)) {
    (d.top3 || []).slice(0, 3).forEach(x => { if (x.fiche_disponible && x.disease) cands.push({ classe: x.disease, nom: x.display_name, brouillon: false }); });
  }
  if (!cands.length && draftFiches.size) {
    let classes = [];
    if (d.niveau === "classe" && d.categorie !== "Aucun symptôme reconnu" && d.diagnostic) classes = [d.diagnostic];
    else if (["probable", "hesitation"].includes(d.niveau)) {
      classes = (d.top3 || []).slice(0, d.niveau === "probable" ? 1 : 2).map(x => x.disease).filter(Boolean);
    }
    classes.forEach(classe => {
      if (draftFiches.has(classe) && !cands.some(c => c.classe === classe)) cands.push({ classe, nom: nomFicheBrouillon(classe), brouillon: true });
    });
  }
  return cands;
}
function ficheSection(d) {
  const sec = el("section", { class: "result-section" }, el("h3", {}, T("disease_sheet")));
  const cands = ficheCandidates(d);
  if (!cands.length) { sec.append(el("p", { class: "hint" }, T("disease_sheet_pending"))); return sec; }
  const zone = el("div", { class: "fiche-zone" });
  let ouverte = null;
  const boutons = cands.map(c => {
    const label = c.brouillon ? T("draft_label") + (c.nom || c.classe) : c.nom && cands.length > 1 ? T("fiche_for") + c.nom : T("fiche_view");
    const b = el("button", { class: "btn small", type: "button" }, label);
    b.addEventListener("click", async () => {
      if (ouverte === c.classe) { ouverte = null; zone.replaceChildren(); boutons.forEach((x, i) => { const item = cands[i]; x.textContent = item.brouillon ? T("draft_label") + (item.nom || item.classe) : item.nom && cands.length > 1 ? T("fiche_for") + item.nom : T("fiche_view"); }); return; }
      ouverte = c.classe; boutons.forEach(x => { x.textContent = x === b ? T("fiche_hide") : x.textContent; });
      await montrerFiche(zone, c.classe, c.brouillon);
    });
    return b;
  });
  sec.append(el("div", { class: "actions" }, ...boutons), zone);
  return sec;
}
// Bibliothèque « Ravageurs & maladies » : uniquement les fiches validées
let ficheList = null;
async function loadFicheList() {
  try { const r = await fetch(API + "/fiches"); if (!r.ok) throw 0; ficheList = await r.json(); }
  catch (e) { ficheList = { fiches: [], erreur: true }; }
  renderPestLibrary();
}
function renderPestLibrary() {
  const box = $("pest-library"), detail = $("pest-detail"); if (!box) return;
  detail.hidden = true; detail.replaceChildren(); box.hidden = false; $("pest-search").hidden = false;
  const q = ($("pest-search").value || "").trim().toLocaleLowerCase(lang);
  const items = ((ficheList && ficheList.fiches) || []).filter(f => `${f.nom.fr} ${f.nom.en} ${f.nom_scientifique || ""} ${(f.cultures_hotes || []).map(c => cultureName(c, cultures[c])).join(" ")}`.toLocaleLowerCase(lang).includes(q))
    .sort((a, b) => (a.nom[lang] || a.nom.fr).localeCompare(b.nom[lang] || b.nom.fr, lang));
  if (!ficheList) { box.replaceChildren(el("p", { class: "hint" }, T("fiche_loading"))); return; }
  if (!((ficheList.fiches || []).length)) { box.replaceChildren(el("p", { class: "hint" }, ficheList.erreur ? T("fiche_error") : T("tools_pests_pending"))); $("pest-search").hidden = true; return; }
  if (!items.length) { box.replaceChildren(el("p", { class: "hint" }, T("fiche_none_match"))); return; }
  box.replaceChildren(...items.map(f => el("button", { class: "crop-guide fiche-item", type: "button", onclick: async () => {
    box.hidden = true; $("pest-search").hidden = true; detail.hidden = false;
    const zone = el("div", {});
    detail.replaceChildren(el("button", { class: "btn small", type: "button", onclick: renderPestLibrary }, T("fiche_back")), zone);
    await montrerFiche(zone, f.classe); window.scrollTo(0, 0);
  } }, el("span", { class: "crop-guide-icon", "aria-hidden": "true" }, f.type === "ravageur" ? "🐛" : "🍂"),
    el("div", {}, el("h3", {}, f.nom[lang] || f.nom.fr), f.nom_scientifique ? el("p", {}, el("i", {}, f.nom_scientifique)) : null))));
}

// ---- Historique (sur l'appareil) -----------------------------------------------------------------------------
const slim = d => ({ niveau: d.niveau, message: bareMsg(d), categorie: d.categorie, fiabilite: d.fiabilite, categorie_label: d.categorie_label, fiabilite_label: d.fiabilite_label, confidence: d.confidence, diagnostic: d.diagnostic, fiche_disponible: d.fiche_disponible, top3: (d.top3 || []).slice(0, 3).map(x => ({ fiche_disponible: x.fiche_disponible, disease: x.disease, display_name: x.display_name, confidence_pct: x.confidence_pct, scientific_name: x.scientific_name, taxon_rank: x.taxon_rank, scientific_italic: x.scientific_italic, rank: x.rank })),
  scientific_name: d.scientific_name, taxon_rank: d.taxon_rank, scientific_italic: d.scientific_italic, display_name: d.display_name,
  avertissements: d.avertissements || [], groupe: d.groupe, famille: d.famille, api_version: d.api_version });
const readHist = () => (store(HIST_KEY) || []).map(x => { x.id = x.id || String(x.t); return x; });
async function saveHistory(d, ctx) {
  const id = uid(), h = readHist();
  const e = { id, t: ctx.t || Date.now(), titre: titreResultat(d), noms: nomsResultat(d), niveau: d.niveau, culture: ctx.cultureLabel || "", cultureCode: ctx.culture || "", mode: ctx.mode,
    msg: bareMsg(d), thumb: ctx.thumb, res: slim(d) };
  try { if (ctx.blob) await dbPut("photos", { id, blob: ctx.blob }); } catch (err) {}
  h.unshift(e);
  for (const x of h.splice(HIST_MAX)) { try { await dbDel("photos", x.id); } catch (err) {} }
  store(HIST_KEY, h); renderHistory(); return e;
}
function renderHistory() {
  const h = readHist(), box = $("hlist");
  if (!h.length) { box.replaceChildren(el("div", { class: "empty" }, el("b", {}, "🗂️"), T("hist_empty"))); return; }
  box.replaceChildren(...h.map(x => el("button", { class: "h-item n-" + x.niveau, type: "button", onclick: () => openDetail(x.id) },
    x.thumb ? el("img", { src: x.thumb, alt: "" }) : null,
    el("div", { class: "grow" }, el("b", {}, (x.noms && x.noms.some(o => o.sci)) ? titreNode({ niveau: x.niveau }, x.noms) : x.titre, x.fb ? el("span", { class: "fb-tag" }, { ok: "👍", ko: "👎", "?": "❔" }[x.fb]) : null),
      el("small", {}, [T("lv_" + x.niveau), x.culture, new Date(x.t).toLocaleString(lang)].filter(Boolean).join(" · "))),
    el("span", { class: "chev", "aria-hidden": "true" }, "›"))));
}
function setFeedback(id, v) { const h = readHist(), e = h.find(x => x.id === id); if (!e) return; e.fb = v; store(HIST_KEY, h); renderHistory(); }
function feedbackBlock(entry) {
  const wrap = el("div", {}, el("b", {}, T("fb_q"))), row = el("div", { class: "fb" }), thanks = el("p", { class: "hint" }, "");
  const cur = (readHist().find(x => x.id === entry.id) || {}).fb;
  for (const [v, k] of [["ok", "fb_yes"], ["ko", "fb_no"], ["?", "fb_unsure"]]) {
    const b = el("button", { type: "button", class: cur === v ? "on" : "" }, T(k));
    b.addEventListener("click", () => { setFeedback(entry.id, v); row.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); thanks.textContent = T("fb_thanks"); buzz(10); });
    row.append(b);
  }
  wrap.append(row, thanks); return wrap;
}
let sheetUrl = null;
function closeSheet() { $("sheet").hidden = true; document.body.classList.remove("sheet-open"); if (sheetUrl) { URL.revokeObjectURL(sheetUrl); sheetUrl = null; } }
async function openDetail(id) {
  const e = readHist().find(x => x.id === id); if (!e) return;
  let photo = null; try { const r = await dbGet("photos", id); photo = r && r.blob; } catch (err) {}
  if (sheetUrl) URL.revokeObjectURL(sheetUrl);
  sheetUrl = photo ? URL.createObjectURL(photo) : null;
  const r = e.res || {};
  const body = el("div", {},
    (sheetUrl || e.thumb) ? el("img", { class: "big", src: sheetUrl || e.thumb, alt: "" }) : null,
    el("h2", { id: "sheet-title", class: "res-title" }, (e.noms && e.noms.some(o => o.sci)) ? titreNode({ niveau: e.niveau }, e.noms) : e.titre),
    el("div", {}, el("span", { class: "tag" }, T("lv_" + e.niveau)), r.categorie && r.categorie !== "—" ? el("span", { class: "tag" }, r.categorie_label || r.categorie) : null,
      r.fiabilite ? el("span", { class: "tag" }, T("reliab") + " : " + (r.fiabilite_label || r.fiabilite)) : null, e.culture ? el("span", { class: "tag" }, e.culture) : null,
      el("span", { class: "tag" }, new Date(e.t).toLocaleString(lang))),
    el("p", {}, r.message || e.msg || ""),
    ...(r.avertissements || []).map(w => el("p", { class: "warn" }, "⚠ " + w)),
    modelOutputsTable(r),
    ficheCandidates(r).length ? ficheSection(r) : null,
    el("div", { style: "margin-top:12px" }, feedbackBlock(e)),
    el("div", { class: "row2" },
      el("button", { class: "btn small", type: "button", onclick: () => shareResult(e.titre, e.culture, r.message || e.msg, photo) }, "↗ " + T("share")),
      el("button", { class: "btn small danger", type: "button", onclick: async () => {
        const h = readHist().filter(x => x.id !== id); store(HIST_KEY, h); try { await dbDel("photos", id); } catch (err) {} closeSheet(); renderHistory(); } }, "🗑 " + T("del"))),
    el("button", { class: "btn small", type: "button", style: "width:100%", onclick: closeSheet }, T("close")));
  $("sheet-body").replaceChildren(body); $("sheet").hidden = false; document.body.classList.add("sheet-open");
}
function exportCsv() {
  const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const rows = [["date", "culture", "mode", "niveau", "resultat", "nom_scientifique", "rang", "categorie", "fiabilite", "confiance", "retour"]].concat(readHist().map(x => [
    new Date(x.t).toISOString(), x.culture, x.mode, x.niveau, x.titre, ((x.noms || [])[0] || {}).sci || "", ((x.noms || [])[0] || {}).rank || "", (x.res || {}).categorie, (x.res || {}).fiabilite, (x.res || {}).confidence, x.fb || ""]));
  const url = URL.createObjectURL(new Blob(["\ufeff" + rows.map(r => r.map(q).join(",")).join("\n")], { type: "text/csv;charset=utf-8" }));
  const a = el("a", { href: url, download: "sene_historique.csv" }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// ---- Installation ----------------------------------------------------------------------------------------------
let installEvt = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
function installDismissed() { const t = Number(store(INSTALL_KEY) || 0); return Date.now() - t < 7 * 864e5; }
function maybeShowInstall() { if (isStandalone() || installDismissed() || !(installEvt || isIos())) return; $("install-yes").hidden = !installEvt; $("install").hidden = false; }
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; maybeShowInstall(); });
addEventListener("appinstalled", () => { $("install").hidden = true; installEvt = null; });

// ---- Branchements ---------------------------------------------------------------------------------------------
$("cam").addEventListener("change", onFile); $("gal").addEventListener("change", onFile); $("go").addEventListener("click", analyze);
$("draft-files").addEventListener("change", chargerFichesBrouillon);
$("draft-clear").addEventListener("click", effacerFichesBrouillon);
$("retake").addEventListener("click", () => { resetCapture(); openCamera(); });
$("torch").addEventListener("click", async () => { const on = $("torch").getAttribute("aria-pressed") !== "true"; if (await applyTrack({ torch: on })) $("torch").setAttribute("aria-pressed", String(on)); });
$("zoom").addEventListener("input", () => applyTrack({ zoom: Number($("zoom").value) }));
$("hexport").addEventListener("click", exportCsv);
$("sheet").addEventListener("click", e => { if (e.target === $("sheet")) closeSheet(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheet").hidden) closeSheet(); });
$("install-yes").addEventListener("click", async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; $("install").hidden = true; });
$("install-no").addEventListener("click", () => { store(INSTALL_KEY, Date.now()); $("install").hidden = true; });
$("open-camera").addEventListener("click", openCamera);
$("close-camera").addEventListener("click", () => { closeCamera(); $("open-camera").focus(); });
$("camera-fallback").addEventListener("click", () => $("cam").click());
$("gallery-open").addEventListener("click", () => { closeCamera(); $("gal").click(); });
$("capture-photo").addEventListener("click", capturePhoto);
$("review-close").addEventListener("click", () => { closePhotoReview(); $("go").focus(); });
$("review-confirm").addEventListener("click", analyze);
$("tank-volume").addEventListener("change", fillToolOptions);
$("library-search").addEventListener("input", renderCropLibrary);
$("tips-open").addEventListener("click", () => {
  const isOpen = $("tips-panel").hidden;
  $("tips-panel").hidden = !isOpen;
  $("tips-open").setAttribute("aria-expanded", String(isOpen));
});
$("modes").addEventListener("click", e => { const b = e.target.closest("button[data-m]"); if (!b) return; mode = b.dataset.m; document.querySelectorAll("#modes button").forEach(x => x.classList.toggle("on", x === b)); });
$("lang").addEventListener("click", () => { lang = lang === "fr" ? "en" : "fr"; try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} applyLang(); });
const navTabs = [...document.querySelectorAll('nav [role="tab"]')];
const views = {
  diag: $("v-diag"),
  hist: $("v-hist"),
  community: $("v-community"),
  assistant: $("v-assistant"),
  tools: $("v-tools")
};
const toolViews = {
  fertilizer: { title: "tools_tile_fertilizer", panel: "fertilizer" },
  pesticide: { title: "tools_tile_pesticide", panel: "inputs" },
  farming: { title: "tools_tile_farming", note: "tools_farming_pending" },
  crops: { title: "tools_library_crops", panel: "library" },
  pests: { title: "tools_library_pests", panel: "pests" },
  tips: { title: "tools_library_tips", note: "tools_tips_pending" },
  alerts: { title: "tools_library_alerts", note: "tools_alerts_pending" }
};
function openToolsPanel(tool) {
  const selected = toolViews[tool];
  if (!selected) return;
  $("tools-detail-title").textContent = T(selected.title);
  $("tool-placeholder-message").textContent = selected.note ? T(selected.note) : "";
  const panel = selected.panel || "placeholder";
  document.querySelectorAll("[data-tool-panel]").forEach(section => {
    section.hidden = section.dataset.toolPanel !== panel;
  });
  if (tool === "pesticide") $("input-kind").value = "crop_protection";
  if (tool === "pests") { if (ficheList) renderPestLibrary(); else loadFicheList(); }
  tab("tools");
}
function tab(view) {
  if (!$("camera-panel").hidden) closeCamera();
  const selectedView = view === "tools" ? "diag" : view;
  for (const button of navTabs) {
    const active = button.dataset.view === selectedView;
    button.classList.toggle("on", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  for (const [name, panel] of Object.entries(views)) panel.hidden = name !== view;
  window.scrollTo(0, 0); closeSheet(); buzz(8);
  if (view === "hist") renderPending();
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
document.querySelectorAll("[data-tool-open]").forEach(button => {
  button.addEventListener("click", () => openToolsPanel(button.dataset.toolOpen));
});
$("tools-back").addEventListener("click", () => tab("diag"));
$("pest-search").addEventListener("input", () => { if (ficheList) renderPestLibrary(); });
$("camera-panel").addEventListener("click", event => {
    if (event.target === $("camera-panel")) closeCamera();
});
document.addEventListener("visibilitychange", () => {
    if (document.hidden) closeCamera();
});
window.addEventListener("pagehide", closeCamera);
$("hclear").addEventListener("click", () => { store(HIST_KEY, []); renderHistory(); });
function net() { $("off").hidden = navigator.onLine; } addEventListener("online", () => { net(); loadCultures(); syncQueue(); }); addEventListener("offline", net); net();
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncQueue(); });
if ("serviceWorker" in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) toast(T("update_msg"), { label: T("update_btn"), fn: () => location.reload() }); });
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
applyLang(); loadCultures(); renderPending(); setTimeout(syncQueue, 1500);
{ // raccourcis de l'icône : ?action=camera et #hist
  const p = new URLSearchParams(location.search);
  if (location.hash === "#hist") tab("hist");
  else if (p.get("action") === "camera") setTimeout(openCamera, 300);
}
