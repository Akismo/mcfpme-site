# Direction artistique — MCF-PME

Document de référence : toute évolution visuelle doit s'y conformer.

## Intention

**Éditorial, calme, papier.** Le site doit ressembler à une institution financière
établie, pas à une application de start-up. La crédibilité vient de la retenue :
peu de couleurs, peu d'effets, beaucoup d'espace.

Trois mots d'ordre : **lisible, sobre, tangible**.

## Ce que l'on cherche à produire

| Objectif | Traduction concrète |
|---|---|
| Immersif | Photos locales pleine largeur, diaporama, parallaxe légère, bandes colorées qui rythment la lecture |
| Interactif | Simulateur de crédit manipulable, onglets produits, diaporama avec une seule commande de pause. Aucun contenu masqué avant le scroll |
| Épuré | Deux accents, aucune ombre, aucun dégradé, un seul niveau de bordure |

## Motifs exclus (instructions du propriétaire)

Cette liste prime sur toute indication antérieure. Ne pas les réintroduire :

- animation d’apparition au scroll (aucun composant `Reveal`, aucun `opacity: 0` avant défilement) ;
- bordure colorée à gauche d’un bloc ou d’un sous-menu ;
- rangée de trois blocs symétriques pour présenter trois éléments (hors cartes produits/comptes, restaurées) ;
- flèches décoratives dans les liens et boutons ;
- petits points décoratifs, séparateurs en puces, pastilles et indicateurs de carrousel (une seule commande de pause) ;
- surtitres/overlines, italiques, étincelles, halos, flous ;
- sections numérotées ;
- les mots « simple » et « vrai » comme argument de marque ;
- slogans de un ou deux mots ;
- effet pixel, motif de grille ou de points en fond.

Restaurés explicitement : fonds crème, cartes, bouton flottant rond vert, Instrument Serif, chiffres vérifiables.

## Typographie

| Usage | Police | Réglage |
|---|---|---|
| Titres h1, h2, chiffres clés | Instrument Serif | 400, interlignage 1.05 |
| Interface, corps, boutons | Inter | 400 / 600 / 700 |
| Libellés secondaires | Inter | 600, 13-14 px, casse normale |

Règle : **jamais de majuscules forcées avec interlettrage**, ni de surtitre (overline) au-dessus d’un titre. Pas d’italique.

## Couleurs

| Token | Valeur | Usage |
|---|---|---|
| `--vert` | `#267C3C` | marque, liens, aplats de section |
| `--vert-fonce` | `#1A5629` | survol, pied de page |
| `--accent` | `#B45309` | action principale, chiffres |
| `--encre` | `#14251A` | texte fort, pied de page |
| `--creme` | `#ECE7DF` | bandes alternées, cartes secondaires |
| `--bordure` | `#E5E1DA` | séparateurs, contours de carte |
| `--texte` | `#4B5563` | corps de texte |

Interdits : dégradés, halos flous, étincelles, ombres portées, palettes multicolores.

### Contrastes mesurés (WCAG 2.2)

| Texte | Fond | Ratio | Règle |
|---|---|---|---|
| `#267C3C` | blanc | 5,21:1 | petit texte autorisé sur blanc |
| `#267C3C` | crème `#ECE7DF` | 4,23:1 | **grands textes seulement** ; sinon `#1A5629` |
| `#1A5629` | crème | 7,1:1 | titres et liens sur crème (`text-brand-dark`) |
| `#B45309` | blanc | 5,02:1 | fond de bouton avec texte blanc |
| `#B45309` | crème | 4,08:1 | **interdit en texte** ; utiliser `#92400E` (5,76:1, `text-accent-hover`) |
| `#4B5563` | crème | 5,96:1 | corps de texte (`text-body`) |
| blanc | `#267C3C` | 5,21:1 | barre de navigation, bandeaux verts |

Les liens et boutons internes sont des `<a>` (`ButtonLink`), jamais des `<button>` qui appellent `navigate()`.

## Formes

- Rayon : 4 à 8 px. Jamais au-delà.
- Bordure : 1 px, `--bordure`.
- Aucune ombre. La hiérarchie se fait par le fond, l'espace et la typographie.
- Images : angles légèrement arrondis (6 px), pas de cadre décoratif.

## Mouvement

| Effet | Durée | Courbe | Réduction |
|---|---|---|---|
| Parallaxe hero | continue | linéaire, max 40 px | désactivé |
| Survol de carte | 150 ms | `ease` | conservé (non animé) |
| Diaporama hero | 7 s, fondu 700 ms | — | arrêté |

Règle absolue : sous `prefers-reduced-motion: reduce`, aucune animation, aucune
parallaxe, aucun diaporama automatique. Le site reste entièrement utilisable.

## Cartes

Format retenu, appliqué à Trust, Produits et Comptes :

```
fond        blanc, ou crème pour une carte sur deux
bordure     1px #E5E1DA
rayon       6px
padding     28px
titre       serif 20-24px
corps       14-15px, #4B5563
survol      bordure verte, aucun déplacement, aucune ombre
```

Une carte contient une idée. Pas de carte dans une carte. Pas de rangée de trois cartes identiques pour des profils : `Trust` utilise une composition éditoriale (un profil principal, deux en liste).

## Chiffres

Seuls les chiffres **issus des données du site** sont affichés : nombre de
produits de crédit, formules d'épargne, types de comptes, montants du guide
(25 000 FCFA, 800 000 FCFA). Aucun nombre de membres, d'encours, d'agences ou
d'années n'est affiché tant qu'il n'est pas fourni et vérifiable.

## Simulateur

Hypothèse affichée : taux annuel de 12 %, constante nommée dans le composant.
Le résultat porte toujours la mention « estimation indicative, non contractuelle ».

## Accessibilité

- Contraste minimum 4,5:1 pour le texte courant.
- Cible tactile 44 px minimum.
- Focus visible sur tous les éléments interactifs.
- `aria-live` sur les résultats du simulateur.
- Aucune information portée par la seule couleur.

## Données chiffrées

- Tout montant affiché utilise `tabular-nums` (chiffres à largeur fixe) pour que
  les valeurs ne bougent pas quand elles changent.
- Les séparateurs de milliers viennent de `Intl.NumberFormat('fr-FR')` via
  `formatCFA` — jamais de mise en forme manuelle.
- Un chiffre affiché doit être calculable depuis `constants/products.ts` ou le
  guide de la page Documents. Sinon il n'est pas affiché.

## États d'interface

Le site est majoritairement statique : les états de chargement, vide et erreur
ne s'appliquent qu'au simulateur.

| État | Où | Traitement |
|---|---|---|
| Chargement | polices et images | `display=swap`, `width`/`height` explicites, première image en `fetchPriority="high"` |
| Vide | — | sans objet : aucune liste dynamique |
| Erreur | simulateur | montant et durée ont des bornes fixes ; aucun cas d'erreur atteignable |
| Partiel | — | sans objet |
| Succès | simulateur | le résultat est recalculé à chaque frappe, sans confirmation |
| Permission | — | sans objet : aucune donnée personnelle |

Toute évolution qui ajoute un formulaire ou une liste dynamique doit compléter ce
tableau avant d'être livrée.

