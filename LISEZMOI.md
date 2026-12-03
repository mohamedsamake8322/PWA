# PWA Sènè Disease (iframe)

1. Dans `index.html`, remplacer `https://VOTRE-APP.streamlit.app/?embed=true` par l'adresse de votre app (garder `?embed=true`).
2. Créer un dépôt GitHub (ex. `sene-pwa`), y déposer ces fichiers à la racine (index.html, manifest.json, sw.js, dossier icons).
3. Settings → Pages → Branch `main`, dossier `/ (root)` → Save. L'adresse sera `https://VOTRE-NOM.github.io/sene-pwa/`.
4. Sur le téléphone (Chrome Android) : ouvrir l'adresse → menu ⋮ → « Installer l'application » / « Ajouter à l'écran d'accueil ».

Tests à faire : caméra arrière dans l'iframe, historique, rechargement, comportement hors connexion (message « Pas de connexion »).
Les changements poussés sur GitHub pour Streamlit apparaissent automatiquement ; ce dossier ne change que si vous modifiez l'icône, le nom ou l'adresse.
Limite : l'app Streamlit gratuite s'endort après inactivité (premier chargement lent).
