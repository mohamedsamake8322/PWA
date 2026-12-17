# Sènè Disease — PWA v2.9.1

Onglets en bas : Diagnostic, Historique, Communauté, Assistance.
Communauté et Assistance ouvrent l'application Streamlit (aucune clé Supabase dans ce dépôt).

## Fonctionnalités
- Caméra arrière plein écran, cadre guide, lampe et zoom (si le téléphone les propose), repli sur la galerie.
- Contrôle de la photo sur l'appareil (floue, sombre, surexposée, trop petite) : conseil seulement, jamais bloquant.
- Analyse hors ligne : sans réseau, la photo est gardée et analysée automatiquement au retour d'Internet (application ouverte).
- Historique sur l'appareil : photo en haute qualité, détail, partage, retour « résultat correct ? », export CSV.
- Sorties du modèle : top 3 des classes, noms, scores et disponibilité des fiches, dans le résultat et l'historique.
- Aperçu de relecture : dans Diagnostic, ouvrir « Aperçu de relecture » et sélectionner localement `fiches_redigees_v4.json` et/ou `fiches_toutes.json`. Les brouillons restent dans le navigateur, sont signalés comme non validés et ne sont jamais envoyés à l'API.
- Installation (bandeau + iPhone), raccourcis de l'icône (Nouvelle photo, Historique), notification de nouvelle version.

La bibliothèque publique et l'API continuent d'afficher uniquement les fiches validées. Sans fichiers de brouillon chargés, le comportement reste inchangé.

## Mise à jour du dépôt GitHub
Copier ces fichiers dans le dossier du dépôt (garder le dossier .git), puis `git add . && git commit -m "PWA v2.9.1" && git push`.
Après publication : fermer puis rouvrir l'application deux fois (la 2e ouverture charge la nouvelle version).

## Réglages
- `app.js` : `API`, `STREAMLIT`, seuils `Q` du contrôle de photo (provisoires, à calibrer sur des photos de terrain).
- Les retours « correct / incorrect » restent sur l'appareil ; leur envoi pour l'entraînement exigera un consentement explicite.
