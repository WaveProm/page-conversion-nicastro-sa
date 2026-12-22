# Décisions passées

Ajout seulement. Une ligne par décision. Une ligne n'est jamais modifiée ni supprimée, un revirement est une nouvelle ligne.

Une ligne existe quand un problème a été soulevé et qu'une décision l'a clos. Rien d'autre n'a de ligne.
Le problème et la décision tiennent chacun en une ligne. Un code d'erreur, un identifiant de trace ou un numéro de ticket va dans Réf, jamais l'erreur elle-même.

| Date | Problème | Décision | Réf |
| ---- | -------- | -------- | --- |
| 2026-12-22 | / doit garder la page actuelle jusqu'à la page d'aiguillage, que /backup sert aussi | la page passe dans `src/app/backup/page.js` et `src/app/page.js` la réexporte, si bien que remplacer / laisse /backup intact | |
| 2026-12-22 | /backup ne doit pas être indexée | /backup rejoint le matcher `X-Robots-Tag: noindex, nofollow` de `src/middleware.js`, comme /merci et /legal | |
| 2026-12-22 | la fenêtre du formulaire, gardée telle quelle, doit nommer « expertise offerte » sur les nouvelles pages et « devis offert » sur /backup | une prop `offer` part de `PopUpWrapper` vers le bouton et le titre de `Form`, « devis offert » par défaut | |
