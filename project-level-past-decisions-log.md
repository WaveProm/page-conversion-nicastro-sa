# Décisions passées

Ajout seulement. Une ligne par décision. Une ligne n'est jamais modifiée ni supprimée, un revirement est une nouvelle ligne.

Une ligne existe quand un problème a été soulevé et qu'une décision l'a clos. Rien d'autre n'a de ligne.
Le problème et la décision tiennent chacun en une ligne. Un code d'erreur, un identifiant de trace ou un numéro de ticket va dans Réf, jamais l'erreur elle-même.

| Date | Problème | Décision | Réf |
| ---- | -------- | -------- | --- |
| 2026-12-22 | / doit garder la page actuelle jusqu'à la page d'aiguillage, que /backup sert aussi | la page passe dans `src/app/backup/page.js` et `src/app/page.js` la réexporte, si bien que remplacer / laisse /backup intact | |
| 2026-12-22 | /backup ne doit pas être indexée | /backup rejoint le matcher `X-Robots-Tag: noindex, nofollow` de `src/middleware.js`, comme /merci et /legal | |
| 2026-12-22 | la fenêtre du formulaire, gardée telle quelle, doit nommer « expertise offerte » sur les nouvelles pages et « devis offert » sur /backup | une prop `offer` part de `PopUpWrapper` vers le bouton et le titre de `Form`, « devis offert » par défaut | |
| 2026-12-22 | la vidéo du héro, 102 Mo en 4096x2160, doit peser peu sans perte visible | les secondes 0 à 8, sans piste son, en H.264 2048x1080 CRF 21, 9,9 Mo, notées 96,4 sur 100 par VMAF contre la source, au-dessus du seuil de 95 | |
| 2026-12-22 | Safari et iOS refusent une lecture automatique sans rien signaler | `keepPlaying` lit la promesse rejetée de `play()`, relance sur les événements du navigateur, et le premier geste du visiteur débloque la vidéo | |
| 2026-12-22 | le thème clair ne vaut que pour /construction-metallique, et `globals.css` sert aussi / et /backup | les couleurs `paper` et `ink` et la police `font-sans` sont des jetons Tailwind que seul le `main` de la page emploie, le `body` reste inchangé | |
| 2026-12-22 | un SVG passe-t-il par le composant `Image` de next/image | jamais, un SVG est un `<img>` qui prend son fichier dans `public/`, sur décision de Gray, qui prime sur /code-methodologie | |
| 2026-12-22 | le bouton « Je veux mon … », blanc, disparaît sur le fond clair, et le code de la fenêtre reste tel quel | `ExpertiseActions` le passe en noir par le `className` du conteneur de `PopUpWrapper` | |
| 2026-12-22 | le logo latéral recouvrait le visuel, Turbopack 15.5.9 vidant la règle d'une marge logique `margin-inline-end` qui contient une variable | `Watermarked` réserve la colonne du logo par `margin-right` | |
| 2026-12-22 | les graisses fines doivent disparaître de /construction-metallique, y compris dans la fenêtre du formulaire et le bouton flottant, communs à toutes les pages et gardés tels quels | `main` porte `data-theme="light"`, et `globals.css` y donne 400 aux graisses `light` et `extralight` | |
| 2026-12-22 | le bouton flottant « Des questions ? » dérange sur /construction-metallique, et / et /backup le gardent | `ContactOverlay` ne rend rien sur les adresses de `PATHS_WITHOUT_OVERLAY`, son code reste | |
| 2026-12-22 | la section de services garde sa première version ou prend la proposition cadrée inspirée de Stripe | la première version, la proposition ayant trop d'éléments inutiles | 63aa4a3 |
| 2026-12-22 | une photo remplacée sous le même nom reste servie dans son ancienne version par le cache | une nouvelle version d'un visuel prend un nouveau nom de fichier | |
| 2026-12-22 | les services étaient découpés en deux sections dont le visuel ne reflétait pas la liste | la page devient un catalogue, avec une seule grille « Nos services », puis l'autorité, puis les réalisations ; la section à photo reste dans l'historique et sa photo dans `public/visuals/` | 7508160 |
| 2026-12-22 | la grille des douze services doit rester courte sur téléphone | deux colonnes avec l'icône au-dessus du libellé, 606 px de haut à 375 px, aucun libellé ne dépassant deux lignes | |
| 2026-12-22 | le héro de /construction-metallique doit faire exactement un écran moins 1 px, et son contenu passait sous les logos ou hors de l'écran sur téléphone | hauteur `calc(100svh - 1px)`, contenu placé sous les logos et resserré sous 640 px de haut, avec un minimum de 552 px en portrait et de 582 px en paysage pour ne jamais couper le contenu | |
| 2026-12-22 | l'export Lightroom de la photo de Rahman porte les coordonnées GPS de la prise de vue, et `public/` est publié | la copie du dépôt perd ses champs GPS, ses pixels restent identiques | |
| 2026-12-22 | les CTA portaient les dégradés de waveprom.com, et Gray les veut en #000 | les deux CTA, formulaire et appel, ont un fond #000 uni et un texte blanc, leur forme de plaque gardée | 676069e |
| 2026-12-22 | l'icône des CTA, à 48 px, était énorme à côté du libellé | les Human Interface Guidelines fixent la proportion : même corps et même graisse que le texte, échelle moyenne, soit environ 15 px de haut pour un libellé de 16 px, et 12 px entre deux boutons | |
| 2026-12-22 | le tracé de `graph.3d` rempli d'un bloc perd ses quatre carreaux | le glyphe d'Apple est fait de couches, dont une qui efface, recomposées par un masque SVG dans leur ordre | |
| 2026-12-22 | les HIG donnent 12 px entre deux boutons, et Gray avait fixé 8 px | 8 px partout, la règle de Gray primant sur les HIG | |
| 2026-12-22 | les CTA, étirés à 323 px, laissaient un vide à droite de leur libellé | chaque bouton épouse son contenu à 16 px près dès 768 px, les deux gardant la même largeur | |
| 2026-12-22 | les CTA en plaque au coin coupé ne vont pas | rectangles au rayon et aux marges des boutons de spacex.com, 2 px, 18 et 16 px, avec le même symbole blanc après le libellé, à 44 px de haut, le minimum des HIG, au lieu des 42 de SpaceX | |
| 2026-12-22 | les CTA aux marges de SpaceX, 18 et 16 px pour 44 px de haut, ne respirent pas | 56 px de haut et 32 px de chaque côté, la mesure d'un grand bouton principal ; SpaceX ne donne que le rayon de 2 px | |
| 2026-12-22 | les CTA de 56 px de haut manquent encore de marge verticale | 72 px de haut, soit 27 px au-dessus et en dessous du libellé, les marges de 32 px sur les côtés gardées | |
| 2026-12-22 | Gray veut comparer deux mises en page de la section bénéfices | les deux sont servies l'une sous l'autre, A en gauche-droite et B en photo bord à bord, et celle qu'il écarte sera retirée avec sa photo | |
| 2026-12-22 | deux versions de la section bénéfices étaient à comparer | Gray garde la photo bord à bord, avec les éléments empilés | 16aa42b |
| 2026-12-22 | le logo latéral devait passer par-dessus les photos bord à bord en inversant sa couleur, comme chez Maison Matron | `mix-blend-difference` sur une copie du logo en #dbdbc0, dont la différence avec le fond #f0f0fa redonne exactement #15153a, et une crème sur les photos sombres | |
| 2026-12-22 | les CTA noirs ressortent peu sur les fonds sombres | blancs à texte noir sur chaque fond bord à bord, le héro compris, et noirs sur le fond clair | |
| 2026-12-22 | chaque section portait les deux CTA, réalisations comprises | les réalisations n'en portent pas, et leurs légendes passent à 14 px dans les gris-bleus de la page | |
| 2026-12-22 | les pictogrammes #1 à #5 de la page actuelle changeaient toutes les proportions des étapes | les numéros reprennent leur taille et leur graisse d'avant, avec un « # » devant | 86d4912 |
| 2026-12-22 | les légendes des réalisations, à 14 px, sont trop petites | 18 px, la taille du texte courant, teintes gardées | |
| 2026-12-22 | Gray veut le titre du héro en capitales, plus larges que les minuscules | capitales à 22 px sur téléphone, 40 px dès 768 et 44 px dès 1280, exception pour ce seul titre et non une règle | |
| 2026-12-22 | le bloc du héro, centré, couvrait le motif et manquait d'air | tout le bloc est en bas, à 64 px du bord et 96 px dès 1024 px, comme sur les sections bord à bord | |
| 2026-12-22 | /depannage était prévue sans formulaire, le téléphone comme seule action | chaque section porte les deux CTA, formulaire et appel, et le héro porte la carte d'urgence de la page actuelle avec le bouton du formulaire | |
| 2026-12-22 | la vidéo de Genève fait 28 s et 103 Mo en 4K | ses secondes 19,9 à 27,9, sans le son, en 2560 px de large et 3,3 Mo, le Mont-Blanc au centre | |
| 2026-12-22 | Gray veut les CTA des fonds bord à bord en verre dépoli à forte teinte blanche, au contraste préservé | un voile blanc de 82 à 68 % sur le fond flouté, qui garde le texte noir à plus de 9 pour 1 même sur du noir pur | |
| 2026-12-22 | la copie floutée doit se caler sur la photo alors que la hauteur de la section suit son contenu | la copie se place contre la section et chaque CTA la découpe par `clip-path`, qui ne la repositionne pas | |
| 2026-12-22 | la copie floutée d'une photo ne suit pas une vidéo | sur les vidéos du héro et des régies, le verre est un `backdrop-filter`, la règle de la bibliothèque pour un fond qui bouge | |
| 2026-12-23 | le bouton d'urgence de /depannage était copié de la page actuelle | un CTA au nouveau modèle, « Une urgence ? » et le numéro, symbole `sos` devant et chevron derrière, premier de chaque paire de la page devant l'expertise offerte | 003 |
| 2026-12-23 | le rouge de l'ancienne page est un rouge à 60 % posé sur du noir, qui vire au rose sur le fond clair | sa couleur vue, #8b0007, en aplat, sur le fond clair comme sur les photos | 003 |
| 2026-12-23 | la paire de /depannage, dont le CTA d'urgence est plus long, ne tient pas sur une ligne sous 747 px | côte à côte dès 1280 px, empilée en dessous et dans la demi-colonne de la section d'autorité | 003 |
| 2026-12-23 | la section d'appel final de /depannage ne sert à rien selon Gray | retirée | 003 |
| 2026-12-23 | le logo de Rosset, passé en blanc par un filtre, devient un carré plein | `rosset-white.svg`, dont les fenêtres sont évidées, pour la section des régies ; le carrousel garde son filtre | 003 |
| 2026-12-23 | Gray veut le pied de page découvert au défilement sur les deux pages, comme posé sous la page | le pied de page est collé au bas de l'écran, sous `main`, sans script ni animation à calculer ; / et /backup ne changent pas | |
| 2026-12-23 | un pied de page collé, plus haut que l'écran, ne montrerait jamais son haut, et un lien atteint au clavier resterait caché sous la page | sous 640 px de haut, ou quand le clavier y entre, il reprend sa place normale | |
| 2026-12-23 | le logo de Rosset s'affichait en carré blanc plein dans le carrousel | le carrousel prend `rosset-white.svg`, ce qui le corrige aussi sur / et /backup, qui le partagent | |
| 2026-12-23 | les logos des régies, posés dans leur section, sont de trop selon Gray | retirés avec leur composant, le carrousel du héro les garde | |
| 2026-12-23 | / servait la page actuelle en attendant la page d'aiguillage | / porte le héro de /construction-metallique et « Quel est votre besoin ? », deux tuiles vers /depannage et /construction-metallique ; la page actuelle ne vit plus que sur /backup | |
| 2026-12-23 | les visuels des deux tuiles de / ne sont pas encore choisis | deux blocs noirs au format carré, sur toutes les tailles, pour que les deux tuiles tiennent sous leur titre dans un écran d'ordinateur | |
| 2026-12-23 | le bouton flottant « Des questions ? » suivait / tant qu'elle était la page actuelle | / rejoint les pages sans bouton flottant, et le pied de page s'y découvre au défilement comme sur les deux autres | |
| 2026-12-23 | la page construction a deux photos de métal, et Gray veut sur la tuile « le visuel avec la texture métallique » | `steel-frame-corner-3x2.png`, l'acier meulé de « Vos bénéfices », l'autre montrant surtout de la rouille | |
| 2026-12-23 | le titre blanc des tuiles doit rester lisible sur les photos | un dégradé sombre sur la moitié basse, le haut de la photo restant intact | |
| 2026-12-23 | le titre de la tuile dépannage doit prendre le rouge du CTA d'urgence, illisible à 1,9 pour 1 sur le bas sombre de la photo | un voile clair monte du bas de cette seule tuile, et le rouge y tient à plus de 5 pour 1 ; la tuile construction garde son titre blanc et son voile sombre | |
| 2026-12-23 | Gray veut sur les tuiles le flou progressif du héro de Maison Matron | les huit couches de Maison Matron, reprises telles quelles, sur le tiers bas de la tuile, soit la même hauteur à l'écran que sur leur héro | |
| 2026-12-23 | le rouge d'urgence sert au CTA et à la tuile | un seul jeton, `--color-emergency` ; après une retouche de `globals.css`, le serveur local peut servir l'ancienne feuille jusqu'à la modification suivante du fichier | |
| 2026-12-23 | le voile clair de la tuile dépannage ne va pas, Gray voulant un masque noir comme sur Maison Matron | les deux tuiles portent le masque sombre à 50 % de leur héro, et le voile clair est retiré | |
| 2026-12-23 | sous un masque noir, le rouge foncé du CTA, #8b0007, est illisible en texte, 2 pour 1 | le titre de la tuile prend `red-500`, le rouge que l'ancienne page donnait aux mots « Une urgence ? » sur du noir, à 5 pour 1 ; `--color-emergency`, qui n'a plus qu'un lecteur, est retiré | |
| 2026-12-23 | le flou progressif repris de Maison Matron, 8 px au plus sur le tiers bas, ne se voit pas assez sur les tuiles | 32 px au plus sur les trois cinquièmes bas | |
| 2026-12-23 | le titre du héro de /depannage disait « à Genève » alors que le drapeau le dit déjà | « Serrurerie et dépannage d'urgence », toujours en capitales | |
| 2026-12-23 | la dernière section de /depannage, six services, une phrase et deux CTA, est mal conçue selon Gray | son titre reste, et la tuile « Construction métallique sur mesure » de / prend la place de tout le reste, au même format | |
| 2026-12-23 | la dernière section de /depannage doit annoncer les autres services plutôt que la seule construction | son titre devient « Nos autres services » | |
| 2026-12-23 | la photo de l'atelier tenait la place de l'image de la tuile dépannage | l'image générée validée par Gray, `lock-opening-close-up-3x2.png`, la remplace, et la photo quitte le dépôt | |
| 2026-12-23 | le héro de /depannage montrait la soudure, le sujet de la construction | la vue éclatée d'un cylindre, validée par Gray, prend le fond du héro sous le même voile, et la vidéo de soudure reste sur / et /construction-metallique | |
| 2026-12-23 | « Vos garanties » de /depannage montrait un cadre en acier | l'intervention sur la serrure, la même image que la tuile dépannage de /, en prend le fond | |
| 2026-12-23 | le CTA en verre dépoli du héro repose maintenant sur une photo et non sur une vidéo | il prend la copie floutée de la vue éclatée, comme dans les sections bord à bord, et `Hero` ne positionne plus son contenu pour la laisser se caler | |
| 2026-12-23 | Gray veut inverser les visuels du héro et de « Vos garanties » sur /depannage | l'intervention sur la serrure passe au héro et la vue éclatée du cylindre aux garanties, chacune avec sa copie floutée | |
| 2026-12-23 | la photo du garde-corps en laiton est plus étroite que le 4:5, et un recadrage centré couperait sa main courante | son recadrage est ancré en haut, seul le bas perd 7 % de la hauteur | |
| 2026-12-23 | la photo de la verrière Pradier est en 3:2 paysage, et Gray la veut en 3:2 avec de l'espace pour la légende à droite | elle garde son 3:2 sans recadrage, la légende ne prend à droite que la largeur de son texte et la photo prend le reste, à une hauteur proche des photos en 4:5 | |
| 2026-12-23 | deux photos en 3:2 se suivent, et une légende à la largeur de son texte leur donnerait deux largeurs différentes | la légende des photos en 3:2 prend une colonne fixe de 13rem, si bien que les photos et les légendes s'alignent entre elles | |
| 2026-12-23 | l'export de l'abri pour joueurs porte les coordonnées GPS de la prise de vue | la copie du dépôt perd ses champs GPS, ses pixels restent identiques | |
| 2026-12-23 | plusieurs exports de réalisations portent les coordonnées GPS de la prise de vue, dont un lieu que sa légende garde anonyme | chaque photo perd ses champs GPS dans sa copie du dépôt avant son commit, ses pixels restent identiques | |
| 2026-12-23 | le chantier de Saint-Jean a deux photos en 4:5 pour une seule réalisation et une seule légende | elles se partagent côte à côte la largeur d'une photo en 3:2, leur légende dans la même colonne que les leurs, et s'empilent sous 1024 px | |
