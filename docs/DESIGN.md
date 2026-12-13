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
| Immersif | Images pleine largeur, parallaxe légère, bandes colorées qui rythment la lecture |
| Interactif | Simulateur de crédit manipulable, onglets produits, révélations au scroll |
| Épuré | Deux accents, aucune ombre, aucun dégradé, un seul niveau de bordure |

## Typographie

| Usage | Police | Réglage |
|---|---|---|
| Titres h1, h2, chiffres clés | Instrument Serif | 400, interlignage 1.05 |
| Interface, corps, boutons | Inter | 400 / 600 / 700 |
| Libellés secondaires | Inter | 600, 13-14 px, casse normale |

Règle : **jamais de majuscules forcées avec interlettrage** sur du texte long.
Les libellés courts en capitales sont tolérés pour les en-têtes de colonnes.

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

Interdits : dégradés, halos flous, ombres portées, palettes multicolores.

## Formes

- Rayon : 4 à 8 px. Jamais au-delà.
- Bordure : 1 px, `--bordure`.
- Aucune ombre. La hiérarchie se fait par le fond, l'espace et la typographie.
- Images : angles légèrement arrondis (6 px), pas de cadre décoratif.

## Mouvement

| Effet | Durée | Courbe | Réduction |
|---|---|---|---|
| Révélation au scroll | 500 ms | `ease-out` | désactivé |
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

Une carte contient une idée. Pas de carte dans une carte.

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

