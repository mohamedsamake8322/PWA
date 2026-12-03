# Sènè Disease — PWA

Cette application statique est publiée séparément sur GitHub Pages. Elle
contient les onglets Diagnostic, Historique, Communauté et Assistance.

- **Diagnostic** envoie la photo choisie à l'API du modèle.
- **Historique** reste stocké sur l'appareil.
- **Communauté** et **Assistance** ouvrent les pages correspondantes de
  l'application Streamlit.
- La capture demande la caméra arrière du navigateur (permission requise).
  Le bouton d'aide affiche les conseils photo ; la galerie permet aussi de
  sélectionner une image.
- Sur téléphone, la navigation se trouve en bas. La caméra s'ouvre en plein
  écran et masque temporairement les onglets.

## Sécurité

Ne placez aucune clé Supabase, clé `service_role`, ni autre secret dans
`app.js`, `index.html` ou le dépôt GitHub Pages. Les pages Communauté et
Assistance utilisent l'application Streamlit, où les paramètres Supabase
restent côté serveur dans les Secrets Streamlit.

## Publication et mise à jour

Publiez les changements sur la branche configurée dans **GitHub → Settings →
Pages**. Le service worker utilise un cache versionné (`sene-shell-v5`) et
supprime l'ancien cache à l'activation. Après publication, ouvrez le PWA en
étant connecté à Internet pour charger la nouvelle version. Si l'ancienne
version persiste, fermez puis rouvrez le PWA ou effacez les données du site.
