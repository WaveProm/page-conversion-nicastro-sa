# SSOP page /depannage

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal qu'elle interdit |
| ------ | ------- | ----------- | --------- | ----- | ----------------------------- |
| le copy de la page | l'artefact B, `/depannage` | le balisage de `src/app/depannage/page.js` | aucune, du texte écrit dans la page | les composants de /construction-metallique | une section au gabarit différent |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `EmergencyCard` | l'aspect du bouton d'urgence du héro | rien, le composant ne prend aucune prop |
| `FullBleedSection` | le fond bord à bord, son voile et ses textes clairs | `media` remplace `image` et `alt` quand le fond est une vidéo |
| `ExpertiseActions` | les CTA de la page | `hasCall` à `false` retire l'appel, quand une autre action le porte déjà |
| `ServicesGrid` | les colonnes d'une grille de services | `isWide` à `false` la limite à trois colonnes |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |

## Amendements
- `ouverture-cutout.svg` est le pictogramme `ouverture.svg` sans son aplat noir, illisible en noir sur le fond clair.
- `EmergencyButton` porte le CTA d'urgence au modèle des autres CTA, « Une urgence ? » et le numéro, le symbole `sos` devant et le chevron derrière, dans le rouge de l'ancienne page, et remplace `EmergencyCard`.
- `ExpertiseActions` prend `isEmergency`, qui met `EmergencyButton` en premier à la place de l'appel, et perd `hasCall` ; le rouge reste plein sur les fonds bord à bord.
- `ClientLogos` confine la mise en page d'une rangée de logos clients, et prend des `ClientLogo`, chacun avec `src`, `name` et sa hauteur.
- La section d'appel final est retirée.
- `Footer` se découvre au défilement sous les pages claires : `main`, marqué `peer`, passe par-dessus, et le pied de page reste collé au bas de l'écran ; sous 640 px de haut, où il ne tient pas en entier, et quand le clavier y entre, il reprend sa place normale. Les autres pages le gardent tel quel.
- `ClientLogos` est retiré avec les logos de la section des régies.
- `ConstructionTile` est la tuile vers /construction-metallique, la même sur / et dans la dernière section de cette page, dont la grille de services, la phrase et les CTA sont retirés.
- La prop `video` de `Hero` devient `media`, le mot de `FullBleedSection`, parce que le fond peut aussi être une photo ; le héro de cette page y met la vue éclatée d'un cylindre.
- Le contenu de `Hero` n'est plus positionné, pour que la copie floutée d'un CTA se cale sur la photo du héro, comme dans `FullBleedSection`.
