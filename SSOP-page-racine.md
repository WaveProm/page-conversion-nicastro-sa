# SSOP page /

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal qu'elle interdit |
| ------ | ------- | ----------- | --------- | ----- | ----------------------------- |
| les deux besoins | le balisage de la page | `Tiles` | aucune, des enfants passés en mémoire | une `Tile` par besoin, avec `href` et son titre en enfant | une tuile sans destination |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `CompanyHero` | le héro « Serrurerie & Construction Métallique », le même sur / et sur /construction-metallique | rien, le composant ne prend aucune prop |
| `Tiles` | la mise en page des tuiles, le format de leur visuel et la place de leur titre | des `Tile` en enfants |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |

## Amendements
- `Tile` prend `image`, sa photo recadrée au carré, sous un dégradé sombre qui part du bas pour garder le titre lisible.
- `ProgressiveBlur` confine le flou progressif de Maison Matron, huit couches masquées de plus en plus floues vers le bas, sur le tiers bas de son ancêtre positionné, et ne prend aucune prop.
- `Tile` prend `isEmergency`, qui met son titre et son chevron dans le rouge du CTA d'urgence, sur un voile clair à la place du voile sombre.
- Le rouge d'urgence est un jeton de `globals.css`, `--color-emergency`, lu par `Tile` et par `ExpertiseActions.module.css`.
- `Tile` porte le masque sombre uniforme du héro de Maison Matron sous `ProgressiveBlur`, le même sur les deux tuiles, et `isEmergency` ne change plus que la couleur du titre et du chevron, posés aux deux bouts de la tuile.
- `ProgressiveBlur` couvre les trois cinquièmes bas, jusqu'à 32 px de flou, et porte son propre dégradé noir.
- `--color-emergency` est retiré, le CTA d'urgence étant de nouveau seul à lire #8b0007.
- `EmergencyTile` confine la tuile « Serrurerie & dépannage d'urgence », sa cible et sa photo, pour / et la section « Nos autres services » de /construction-metallique, et ne prend aucune prop, comme `ConstructionTile`.
- `TapHint` confine le geste d'appui des tuiles, le symbole `hand.rays.fill` en deux fichiers de même viewBox, la main et ses rayons, son rythme et son onde, et ne prend aucune prop ; il se pose au-dessus de `ProgressiveBlur`, dont il ferait sinon recalculer le flou à chaque image, et reste immobile sous `prefers-reduced-motion`.
- `Tile` pose `TapHint` au centre de toutes les tuiles.
