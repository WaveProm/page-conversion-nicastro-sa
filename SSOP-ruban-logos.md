# Preuve : ruban de logos

## Formes

| Donnée | Origine | Destination | Frontière | Forme | État illégal interdit |
| ------ | ------- | ----------- | --------- | ----- | --------------------- |
| largeur du cadre et d'une série de logos | la mise en page du navigateur | `MarqueeTrack` | la lecture de `clientWidth` et `scrollWidth` | un nombre pair de copies, deux au moins | une moitié de piste plus étroite que le cadre, qui laisserait un vide à la reprise |

## Contrôles

| Module | Changement qu'il confine | Ce qu'un appelant doit savoir |
| ------ | ------------------------ | ----------------------------- |
| `MarqueeTrack` | la boucle sans fin, le nombre de copies, l'écart et la vitesse | ses enfants forment une série, et son parent direct est le cadre qui la coupe |
| `LogoInfinitCarrousel` | les logos des clients, leur taille et les fondus aux extrémités | `className`, pour la marge |

## Propriété

| Fait | Propriétaire | Lecteurs | Écrivain |
| ---- | ------------ | -------- | -------- |
| nombre de copies de la série | `MarqueeTrack` | `MarqueeTrack` | `MarqueeTrack`, à chaque changement de largeur |

## Amendements
