<div align="center">

# MCF-PME

**Site institutionnel de la Mutuelle de Crédit et de Financement des PME**

Accompagner les PME, c’est notre métier.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Decap CMS](https://img.shields.io/badge/CMS-Decap-FF0082)](https://decapcms.org)
[![Statut](https://img.shields.io/badge/statut-en_relecture-B45309)](#feuille-de-route)

[À propos](#à-propos) · [Démarrage](#démarrage) · [Contenus](#contenus-et-administration) · [Documentation](#documentation) · [Feuille de route](#feuille-de-route)

</div>

<img src="docs/captures/readme-hero-1440.jpg" alt="Page d’accueil du site MCF-PME" width="100%" />

> **État du dépôt** — La refonte éditoriale décrite dans ce README est en relecture
> dans la [PR #1](https://github.com/Akismo/mcfpme-site/pull/1). La branche `main`
> publie la documentation et les captures ; le code et les contenus seront mis en
> ligne après validation par la MCF-PME.

> **Note** — Les contenus institutionnels (gouvernance, chiffres, photographies,
> PDF modèles) attendent la validation de la MCF-PME. Aucun témoignage ni
> statistique non sourcée n’est publié ; les droits sur les photos d’événements et
> le logo FIPME restent à confirmer. Les points ouverts sont suivis dans
> [`docs/PLAN-SITE-REFRESH.md`](docs/PLAN-SITE-REFRESH.md).

## À propos

La **MCF-PME**, Mutuelle de Crédit et de Financement des PME, est une institution
financière ivoirienne basée à Abidjan. Elle propose des crédits de trésorerie et
de marchés, des formules d’épargne et des comptes mutualistes aux entreprises,
aux coopératives et aux travailleurs indépendants.

Ce dépôt contient le **site public** : présentation de l’institution, catalogue
des solutions, simulateur de mensualité, espace documentaire et actualités. Le
site est **statique** : aucune base de données, aucun serveur applicatif, aucun
formulaire, aucun cookie ni traceur. Les contenus éditoriaux sont des fichiers
JSON versionnés, modifiables depuis une interface d’administration.

| | |
|---|---|
| **Public** | PME, coopératives, associations, travailleurs indépendants |
| **Langue** | Français |
| **Adresse** | Cocody, derrière la polyclinique des II Plateaux, ENA, Abidjan |
| **Téléphone** | [+225 27 22 41 52 36](tel:+2252722415236) |
| **E-mail** | [contact@mcf-pme.ci](mailto:contact@mcf-pme.ci) |

## Aperçu

| Plan stratégique 2021–2025 | Nos activités en images |
|---|---|
| ![Section Plan stratégique](docs/captures/home-plan-1440.jpg) | ![Galerie des activités](docs/captures/home-galerie-1440.jpg) |

| Accueil — 1440 px | Accueil — 390 px |
|---|---|
| ![Accueil sur ordinateur](docs/captures/readme-hero-1440.jpg) | ![Accueil sur mobile](docs/captures/readme-hero-390.jpg) |

## Fonctionnalités

- **Accueil éditorial** — diaporama avec commande de pause, présentation de la
  mutuelle, profils accompagnés, catalogue, plan stratégique, galerie, vidéo de
  lancement, actualités, chiffres clés, simulateur et partenaires.
- **Notre institution** — mission, valeurs, mot de la présidence, équipe
  opérationnelle, gouvernance (quatre organes statutaires) et plan d’accès.
- **Nos solutions** — trois onglets accessibles : crédits, épargne et DAT,
  comptes mutualistes, avec leurs conditions et pièces à fournir.
- **Documents** — quatre PDF servis localement ; les modèles générés portent
  l’avertissement « validation MCF-PME requise ».
- **Simulateur de mensualité** — calcul local et immédiat, sans engagement et
  sans transmission de données.
- **Actualités** — vidéo et rencontres publiées par la MCF-PME, avec vignette
  locale : aucune requête vers YouTube avant le clic.
- **Administration** — Decap CMS sur `/admin/`, cinq collections, workflow
  éditorial (brouillon → relecture → prêt).
- **Accessibilité** — lien d’évitement, focus géré au changement de route,
  onglets ARIA, menu mobile avec piège de focus, respect de
  `prefers-reduced-motion`.

## Stack technique

| Brique | Version | Rôle |
|---|---|---|
| [React](https://react.dev) | 19.0.0 | Interface |
| [React Router](https://reactrouter.com) | 7.18 | Routage par hash |
| [TypeScript](https://www.typescriptlang.org) | 5.8 | Typage strict du code et des contenus |
| [Vite](https://vite.dev) | 6.4 | Serveur de développement et build |
| [Tailwind CSS](https://tailwindcss.com) | 3.4 | Styles utilitaires et tokens |
| [Decap CMS](https://decapcms.org) | 3 | Édition des contenus JSON (via `npx`) |
| [Instrument Serif + Inter](https://fonts.google.com) | — | Typographie (Google Fonts) |

Le routage utilise `HashRouter` : les adresses prennent la forme
`/#/presentation`, `/#/produits`. Un hébergement statique suffit, sans règle de
réécriture. La contrepartie — un référencement limité — est traitée par la
migration Astro prévue en phase 1.

## Démarrage

**Prérequis** : Node.js 20 ou plus récent (testé avec Node 26) et npm.

```bash
git clone https://github.com/Akismo/mcfpme-site.git
cd mcfpme-site
npm install
npm run dev
```

Le site s’ouvre sur <http://localhost:3000>. Si le port est occupé, Vite en
choisit un autre et l’affiche dans le terminal.

### Build de production

```bash
npm run build     # génère dist/
npm run preview   # prévisualise le build
```

Le dossier `dist/` se dépose tel quel sur un hébergement statique. Pour
l’administration en production, un proxy OAuth reste à raccorder : voir
[`docs/CMS.md`](docs/CMS.md).

## Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `npm run cms` | Proxy Decap local sur <http://localhost:8081> |

Il n’existe pas encore de linter ni de suite de tests automatisés : la
vérification repose sur `typecheck`, le build et les contrôles manuels décrits
plus bas.

## Structure du projet

```text
mcfpme-site/
├─ components/
│  ├─ layout/       en-tête, navigation, pied de page, conteneur
│  ├─ pages/        Accueil, Institution, Solutions, Documents, Contact, 404
│  ├─ sections/     sections par page (accueil, institution, actualités…)
│  └─ ui/           boutons, onglets, titres de section, actions flottantes
├─ constants/       configuration du site, navigation, chargement des contenus
├─ content/         contenus éditoriaux JSON (actualités, galerie, vidéos…)
├─ public/
│  ├─ admin/        interface et configuration Decap CMS
│  ├─ assets/       logo, photographies, galerie, vignettes vidéo
│  └─ documents/    PDF à télécharger
├─ routes/          table des routes React
├─ store/hooks/     titre de page, focus, remontée en haut
├─ styles/          Tailwind et styles globaux
├─ types/           types des contenus
└─ docs/            plan, direction artistique, ressources, CMS, captures
```

## Contenus et administration

Les textes éditoriaux vivent dans `content/` et sont lus au build par
`constants/content.ts` (`import.meta.glob`). L’interface d’administration est
servie sur **`/admin/`**.

| Collection | Fichiers | Section du site |
|---|---|---|
| Actualités | `content/actualites/*.json` | Récentes activités |
| Activités en images | `content/activites/*.json` | Nos activités en images |
| Vidéos | `content/videos/*.json` | Actualités et grandes dates |
| Partenaires | `content/partenaires/*.json` | Partenaires |
| Plan stratégique | `content/plan-strategique.json` | Plan stratégique 2021–2025 |

### En local

Deux terminaux :

```bash
npm run dev   # site
npm run cms   # proxy Decap
```

Puis ouvrir <http://localhost:3000/admin/>. Le proxy est déclaré par
`local_backend: true` dans `public/admin/config.yml`. Les modifications sont
écrites directement dans les fichiers JSON ; Vite recharge la page.

`npm run cms` appelle `npx --yes decap-server@3` : l’outil n’est pas une
dépendance du projet et `npm audit` reste à zéro vulnérabilité.

### En production

Le backend configuré est GitHub (`Akismo/mcfpme-site`, branche `main`). Decap
exige un **proxy OAuth** pour ouvrir une session depuis une page statique :
Netlify Identity + Git Gateway, ou un proxy dédié (`decap-proxy`,
`netlify-cms-oauth-provider`). Tant qu’il n’est pas en place, `/admin/` s’affiche
mais la connexion échoue. Procédure détaillée dans [`docs/CMS.md`](docs/CMS.md).

> Les textes juridiques, les chiffres institutionnels et les PDF restent hors
> CMS : ils doivent être validés par la MCF-PME avant publication.

## Direction artistique

Le site assume une direction **éditoriale, calme et papier** : fonds crème et
blanc alternés, cartes sobres, un seul niveau de bordure, aucune ombre, aucun
dégradé. Les titres sont composés en Instrument Serif, l’interface en Inter.

| Token | Valeur | Usage |
|---|---|---|
| `brand` | `#267C3C` | Marque, liens, aplats |
| `brand-dark` | `#1A5629` | Survol, pied de page |
| `accent` | `#B45309` | Action principale, chiffres |
| `ink` | `#14251A` | Texte fort |
| `surface` | `#ECE7DF` | Bandes crème |
| `line` | `#E5E1DA` | Bordures et séparateurs |
| `body` | `#4B5563` | Corps de texte |

Les motifs écartés (apparitions au scroll, surtitres, flèches décoratives,
halos, pastilles, sections numérotées, italique) sont listés dans
[`docs/DESIGN.md`](docs/DESIGN.md), qui fait référence pour toute évolution
visuelle.

## Accessibilité et qualité

- lien d’évitement vers le contenu principal ;
- titre de document et focus mis à jour à chaque changement de route ;
- onglets produits en ARIA, navigables au clavier ;
- menu mobile en dialogue avec piège de focus et fermeture par `Échap` ;
- contrastes texte vérifiés, animations désactivées avec
  `prefers-reduced-motion` ;
- aucun débordement horizontal mesuré à 1440, 390 et 320 px.

**Dernières vérifications (14 décembre 2026)**

```text
npm run typecheck    ✓  tsc --noEmit
npm run build        ✓  CSS 25,8 Ko · JS 299,3 Ko (gzip 5,6 / 91,5 Ko)
npm audit            ✓  0 vulnérabilité
6 routes             ✓  1440 / 390 / 320 px, 0 débordement
/admin/              ✓  collections et formulaire fonctionnels
```

Limites assumées : pas encore d’audit axe-core automatisé, pas de test avec un
lecteur d’écran ni sur appareil physique. Ces contrôles restent à planifier.

## Feuille de route

| Phase | Contenu | État |
|---|---|---|
| **0 — Assainir** | Build, contenu honnête, accessibilité, refonte éditoriale | **Fait** (ce dépôt) |
| **1 — Front Astro** | `mcf-platform`, SEO, redirections 301 | À démarrer |
| **2 — API Laravel** | Formulaires, OpenAPI, journal d’audit | À démarrer |
| **3 — Back-office Filament** | Dossiers, sociétaires, rôles, 2FA | À démarrer |
| **4 — Bascule** | Staging, sauvegardes, DNS, monitoring | À démarrer |

Le détail, les critères d’acceptation et les décisions ouvertes figurent dans
[`docs/PLAN.md`](docs/PLAN.md).

## Contribuer

1. Créer une branche depuis `main` : `feat/…`, `fix/…` ou `docs/…`.
2. Modifier le code ou les contenus, puis vérifier localement :
   ```bash
   npm run typecheck && npm run build
   ```
3. Ouvrir une pull request en décrivant le changement et les vérifications.

Aucun commit direct sur `main`. Les contenus non validés par la MCF-PME ne
doivent pas être publiés : un chiffre sans source, un témoignage sans autorisation
ou un logo sans accord n’est pas « provisoire », il est absent.

## Contributeurs

- **Ismael Togbe** ([@Akismo](https://github.com/Akismo)) — conception,
  développement et intégration.

Les contributions extérieures sont bienvenues par pull request.

## Le dépôt en un coup d’œil

| Rubrique | État |
|---|---|
| **Sorties** | Version `0.1.0` ; aucun tag ni release publié à ce jour. |
| **Paquets** | Application privée (`"private": true`) ; aucun paquet npm publié. |
| **Langues** | Interface et documentation en français ; pas d’internationalisation. |
| **Licence** | Aucune licence open source déclarée (voir ci-dessous). |

## Licence

Le nom, la marque, les textes, les photographies et les documents appartiennent
à la **MCF-PME**. Le code n’est pas publié sous licence open source : toute
réutilisation demande l’accord de la MCF-PME. Les droits sur les photographies
d’événements et le logo FIPME restent à confirmer.

## Documentation

| Document | Contenu |
|---|---|
| [`docs/PLAN.md`](docs/PLAN.md) | Plan par phases et critères d’acceptation |
| [`docs/PLAN-SITE-REFRESH.md`](docs/PLAN-SITE-REFRESH.md) | Refonte, périmètre, points à valider |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Direction artistique et motifs exclus |
| [`docs/RESSOURCES.md`](docs/RESSOURCES.md) | Inventaire des médias et de leur origine |
| [`docs/CMS.md`](docs/CMS.md) | Administration, édition locale et proxy OAuth |
| [`docs/captures/`](docs/captures/) | Captures de référence desktop et mobile |

---

<div align="center">

**MCF-PME** — Mutuelle de Crédit et de Financement des PME
Cocody, II Plateaux, Abidjan · [+225 27 22 41 52 36](tel:+2252722415236)

</div>
