# SSOP thème clair, vidéo du héro, première section de services et logo latéral de /construction-metallique

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal qu'elle interdit |
| ------ | ------- | ----------- | --------- | ----- | ----------------------------- |
| le refus de lecture de la vidéo | le navigateur, par la promesse rejetée de `play()` | le bouton « Lire la vidéo » d'`AutoplayVideo` | `refuse` dans `keepPlaying`, qui lit le nom de l'erreur | un booléen, vrai sur `NotAllowedError`, faux sur l'événement `playing` | une vidéo figée que la page croit en lecture |
| le contenu d'une section de services | le balisage de la page | `ServicesSection` et `Service` | aucune, des props passées en mémoire | `title` et `subtitle` en chaînes, un `Service` par ligne de la liste avec son `icon` | une ligne de liste sans icône, puisque l'icône et le texte arrivent par le même élément |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `keepPlaying` | les règles de lecture automatique de WebKit : ce qui permet, ce qui refuse, ce qui relance | il rend `play`, `pause` et `release`, et `release` s'appelle au démontage |
| `playInView` | quand une vidéo joue : à l'écran, jamais hors de l'écran | il rend la fonction qui arrête tout |
| `AutoplayVideo` | l'allure d'une vidéo de fond et ce que voit le visiteur quand elle est refusée | `src` et `poster`, et un parent positionné qu'elle remplit |
| `Hero` | la mise en page du héro | `video`, qui remplace la vidéo par défaut, et les props déjà en place |
| `ServicesSection` | la mise en page de toutes les sections de services : contenu au-dessus, visuel 3:2 dessous | `title`, `subtitle`, et des `Service` en enfants |
| `Watermarked` | la place du logo typographique au bord droit et la marge que le contenu lui laisse | rien, il enveloppe ce qui défile à côté du logo |
| `globals.css` | les couleurs et la police des pages claires | `paper`, `ink` et `font-sans`, que seule une page claire emploie |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |
| la lecture de la vidéo est refusée | `AutoplayVideo` | son bouton « Lire la vidéo » | `keepPlaying`, par le rappel qu'il reçoit |
| les vidéos qui attendent un geste | `keepPlaying` | `keepPlaying` | `keepPlaying` |

## Amendements

- `ExpertiseActions` confine les deux CTA des nouvelles pages, leur ordre et leur allure, et prend `isOnPaper`, faux par défaut, vrai sur le fond clair.
- `ServicesSection` rend `ExpertiseActions` sous son contenu, sans prop, puisque chaque section de services porte ces deux CTA.
- Le visuel de `ServicesSection` est un placeholder noir 3:2 rendu par la section, sans prop, jusqu'au choix des visuels.
- Le logo latéral et les icônes sont des `<img>`, et `Service` prend dans `icon` le chemin du fichier dans `public/`.
- `ServicesSection` pose le visuel à gauche et le contenu à droite dès 1024 px, et confine la grille de la liste ; `Service` prend un texte que la page coupe elle-même en deux lignes.
- `globals.css` confine aussi les graisses des pages claires : `main` porte `data-theme="light"`, et les graisses fines y valent 400, la fenêtre du formulaire et le bouton flottant compris.
- `ServicesSection` reprend chaque mesure de `side_visual_section.tsx` de Maison Matron, et son placeholder noir est en 4:5, le ratio de la photo du modèle, au lieu de 3:2.
- `ExpertiseActions` tient les deux CTA sur une seule rangée, à 8 px l'un de l'autre à toute largeur : chaque bouton rétrécit depuis 323 px, et son libellé passe sur deux lignes quand la place manque.
- `ExpertiseActions` pose les deux CTA côte à côte dès 768 px et empilés en pleine largeur en dessous, à 8 px l'un de l'autre, au lieu d'une seule rangée à toute largeur.
- `ServicesSection` possède ses marges et ses espacements, au lieu de reprendre ceux du modèle : la colonne de texte s'étire sur la hauteur du visuel et partage l'espace libre entre ses trois blocs.
- Le visuel de `ServicesSection` touche le bord gauche de la page à toute largeur, et la marge gauche de 72 px ne reste qu'à la colonne de texte quand elle est au-dessus du visuel.
- `ServicesSection` pose ses espacements sur une échelle fixe de base 8 px, 8, 16, 32, 48, 64 et 96, et centre la colonne de texte face au visuel, au lieu d'étirer les écarts sur la hauteur libre.
- `ContactOverlay` confine aussi les pages où le bouton flottant ne s'affiche pas, lues dans l'adresse.
- `ServicesSection` prend `image` et `alt`, et pose la photo en 4:5 par le composant `Image`, en qualité 100, à la place du placeholder noir.
- `SectionHeading` confine la hiérarchie du titre et du sous-titre d'une section : même corps, aucun écart, et la teinte seule qui les distingue.
- `FramedServicesSection` est une proposition à comparer avec `ServicesSection`, aux mêmes props et au même contenu : conteneur à filets, panneau bleu nuit qui porte la photo, panneau clair qui porte la liste et les CTA.
- `globals.css` confine aussi les teintes gris-bleu des pages claires : `navy`, le bleu du logo, `subdued`, `copy`, `line` et `panel`.
- `FramedServicesSection` quitte la page et le dépôt, la version actuelle gardée ; la proposition reste dans l'historique au commit 63aa4a3.
- `ExpertiseActions` confine la forme et les couleurs des CTA dans son module CSS, une plaque au coin coupé, et ne prend plus aucune prop ; `CallButton` ne confine plus que le numéro.
- `SectionHeading` règle son corps sur la largeur de sa colonne, et rogne le haut du titre à la hauteur de ses capitales pour qu'il s'aligne sur le visuel.
