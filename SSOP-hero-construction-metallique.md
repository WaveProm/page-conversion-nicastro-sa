# SSOP héro de /construction-metallique

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal qu'elle interdit |
| ------ | ------- | ----------- | --------- | ----- | ----------------------------- |
| `offer`, l'offre que la page nomme | le balisage de la page qui rend `PopUpWrapper` | le libellé de `PopUpTrigger` et le titre de `Form` dans la fenêtre | aucune, une prop passée en mémoire | une chaîne, « devis offert » par défaut, « expertise offerte » sur /construction-metallique | un bouton qui nomme une offre et une fenêtre qui en nomme une autre, puisqu'une seule prop alimente les deux |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `PopUpWrapper` | comment un bouton ouvre le formulaire dans une fenêtre, et l'offre que ce bouton et cette fenêtre nomment | `offer`, « devis offert » par défaut, et `className` posé sur son conteneur |
| `Form` | les champs d'une demande, sa validation et son envoi vers /api/contact puis /merci | `offer`, « devis offert » par défaut, et `schema` |
| `CallButton` | le numéro appelé et l'allure du bouton d'appel secondaire des nouvelles pages | rien, il ne prend aucune prop |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |
| la fenêtre du formulaire est ouverte | `PopUpWrapper` | `PopUpForm` | `PopUpWrapper`, au clic de `PopUpTrigger` et à la fermeture de `PopUpForm` |

## Amendements
