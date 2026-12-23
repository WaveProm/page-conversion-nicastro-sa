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
