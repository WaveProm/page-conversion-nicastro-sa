# SSOP page catalogue de /construction-metallique

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal qu'elle interdit |
| ------ | ------- | ----------- | --------- | ----- | ----------------------------- |
| les douze services | le balisage de la page | `ServicesGrid` | aucune, des enfants passés en mémoire | un `Service` par service, avec son `icon` et son libellé | un service sans icône, puisque l'icône et le libellé arrivent par le même élément |
| les arguments et les gages d'autorité | le balisage de la page | `Arguments` et `Credentials` | aucune, des enfants passés en mémoire | un `Argument` avec son `title` et son texte, un `Credential` avec ou sans `icon` | un argument sans titre |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `Section` | les marges, l'échelle d'espacements et la hiérarchie du titre et du sous-titre de toutes les sections de la page | `title`, `subtitle` facultatif, et le contenu en enfants |
| `ServicesGrid` | le nombre de colonnes et la place de l'icône selon la largeur | des `Service` en enfants |
| `Arguments` | la mise en page des arguments | des `Argument` en enfants |
| `Credentials` | la mise en page des gages d'autorité | des `Credential` en enfants |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |

## Amendements
- `Figure` rend un gage qui est un chiffre, sans icône, dans la même grille que les `Credential`.
- `Hero` prend `heightClass` et `contentClass`, dont les valeurs par défaut gardent le héro de / et de /backup, et /construction-metallique y met un écran moins 1 px et un contenu placé sous les logos.
- `SplitSection` confine la mise en page gauche-droite, photo 4:5 au bord gauche et contenu à droite, et prend `title`, `subtitle`, `image`, `alt` et le contenu en enfants.
- `SectionHeading` confine la hiérarchie du titre et du sous-titre, partagée par `Section` et `SplitSection`.
- `Figure` est retiré, ses deux chiffres passant dans le sous-titre, et `Credentials` pose ses gages sur deux colonnes à toute largeur.
- `Arguments` est retiré avec les trois bénéfices, la section ne parlant plus que de l'entreprise ; un texte sur l'entreprise prendra leur place.
- `SectionHeading` donne 500 au titre et 400 au sous-titre, et `globals.css` donne 500 au titre de la fenêtre du formulaire sur les pages claires, son code restant tel quel.
- `SplitSection` montre sous 1024 px le titre, le sous-titre, le visuel, les éléments puis les CTA, et garde sa mise en page gauche-droite au-dessus.
- `ExpertiseActions` pose sur le bouton du formulaire l'icône `gear` de SF Symbols, tracé exact du système, dans une petite plaque au coin coupé à 8 px du bord, par-dessus la fenêtre dont le code reste tel quel.
- L'icône `gear` est posée directement sur la plaque noire, sans plaque derrière elle, à 8 px des bords.
- `ExpertiseActions.module.css` règle les symboles des CTA sur le corps du libellé, à l'échelle moyenne de SF Symbols, `graph.3d` pour l'expertise et `app.background.dotted` pour l'appel, et `gear` est retiré.
- `Section` et `SplitSection` font au moins un écran de haut et centrent leur contenu.
- Les boutons épousent leur contenu dès 768 px, et leur symbole et leur libellé sont centrés ensemble ; les symboles passent à la grande échelle de SF Symbols, environ 18 px de haut.
- `SplitSection` réserve 560 px au contenu dès 1280 px, la largeur des deux boutons sur une ligne, et la photo prend le reste ; sous cette largeur, sur ordinateur, la paire se limite à 378 px.
- Les CTA sont des rectangles au rayon de 2 px, et `chevron.up.right.dotted.2` suit le libellé des deux ; la plaque au coin coupé, `graph.3d` et `app.background.dotted` sont retirés.
- Les CTA font 56 px de haut avec 32 px de marge de chaque côté, `SplitSection` réserve 620 px au contenu dès 1280 px, et la paire s'empile dans une colonne plus étroite.
- Les CTA passent à 72 px de haut.
- La section bénéfices existe en deux versions le temps du choix : A dans `SplitSection`, B dans `FullBleedSection`, qui confine une photo bord à bord, son voile et ses textes clairs, et prend `title`, `image`, `alt` et le contenu en enfants.
- `Arguments` revient avec les trois bénéfices, et prend `className` pour ses colonnes.
- La version B est gardée, ses trois bénéfices empilés à toute largeur, et la version A est retirée avec sa photo ; `Arguments` perd `className`.
- `Watermarked` porte toutes les sections sous le héro, pose le logo par-dessus en `mix-blend-difference`, et réserve sa colonne à chaque section sauf à celles marquées `data-full-bleed`, dont seul le contenu l'évite.
- `Steps` confine la numérotation et la mise en page des étapes d'un projet, et prend des `Step` en enfants.
- `Step` prend `icon`, le pictogramme numéroté de la page actuelle, à la place du compteur.
- `ProjectsSection` confine la mise en page des réalisations, visuel à gauche et description à droite, dessous sur téléphone, et prend `title` et des `Project`, chacun avec `image`, `alt`, `title` et `place`.
- Les CTA passent en blanc sous un ancêtre `data-full-bleed`.
- `ProjectsSection` ne porte pas de CTA, et ses légendes sont en 14 px, sourdes.
- `Step` revient au compteur, précédé de « # », sans pictogramme.
- Les légendes de `ProjectsSection` passent de 14 à 18 px.
- `ExpertiseActions` pose les CTA en verre dépoli blanc sous un ancêtre `data-full-bleed`, et prend `backdrop`, la copie floutée de la photo de la section ; sans `backdrop`, sur une vidéo, le verre floute ce qui bouge derrière lui.
- `FullBleedSection` est le seul ancêtre positionné de ses CTA, pour que la copie floutée se cale sur sa photo sans script.
- `Project` prend `imageClassName`, qui ancre le recadrage 4:5 d'une photo à un autre format.
- `Project` prend `isLandscape` pour une photo en 3:2 paysage : elle garde son format, sa légende ne prend à droite que la largeur de son texte, et la photo prend le reste ; sous 1024 px, la légende passe dessous comme les autres.
- La légende d'un `Project` `isLandscape` prend une colonne fixe de 13rem au lieu de la largeur de son texte, pour que les photos en 3:2 aient toutes la même largeur.
- `Project` prend `secondPhoto`, `image` et `alt`, pour un chantier en deux photos 4:5 : elles se partagent côte à côte la largeur d'une photo en 3:2, avec la même colonne de légende, et s'empilent sous 1024 px ; `Photo`, interne au module, confine le cadre d'une photo.
