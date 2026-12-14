# Revue et refonte intégrale des pages MCF-PME

## Contrat de conception

- **Produit :** site public d'une institution de microfinance ivoirienne.
- **Visiteurs :** entrepreneurs, PME, coopératives et personnes physiques; souvent sur mobile.
- **Tâche principale :** comprendre si l'offre correspond à son besoin, consulter des conditions/documents et prendre contact.
- **Direction :** éditoriale, immersive et calme; Instrument Serif + Inter; vert institutionnel, accent brun-orange, papier crème/blanc. Voir `docs/DESIGN.md`.
- **Viewports à valider :** 390×844 et 1440×900. Largeur 320 px en contrôle de débordement.
- **Règles de vérité :** aucun chiffre institutionnel, témoignage, agrément, partenaire ou document n'est présenté comme vérifié sans source. Le simulateur reste indicatif. Signaler les contenus légaux et les PDF générés à valider.
- **Règles visuelles du propriétaire :** conserver les fonds crème alternés, les cartes, le bouton flottant circulaire vert, Instrument Serif et chiffres uniquement vérifiables. Retirer les décorations précédemment ciblées (flèches décoratives, pastilles, surtitres, italique, effets étincelants/halos, numérotation de sections, slogans creux, toute animation d’apparition au scroll, bordures gauches, rangées de trois blocs symétriques, petits points, mots « simple »/« vrai » en copy de marque, slogans de 1-2 mots, effet pixel). Liste détaillée dans `docs/DESIGN.md` (« Motifs exclus ») : elle prime sur les décisions antérieures.

## Étape 1 — Navigation, shell et accueil

files: `App.tsx`, `components/layout/{LogoHeader,Navbar,Footer,PageHeader}.tsx`, `components/pages/Home.tsx`, `components/sections/home/{Hero,About,Trust,Products,Chiffres,Simulateur,CTA}.tsx`, `components/ui/FloatingActions.tsx`, `styles/globals.css`, `index.html`, `tailwind.config.js`
do: Harmoniser le shell partagé (logo, navigation, pied de page, actions flottantes), réparer l'encodage du français, donner à l'accueil une narration complète avec un CTA principal par section, traiter cartes/chiffres/simulateur comme une seule hiérarchie. Préserver la direction `DESIGN.md`, le carrousel accessible et les images locales. Réduire les espacements vides, retirer les textes/reliquats décoratifs, garder l'immersion sans ralentir la lecture.
done-when: `npm run build`, `npm run typecheck`; capture accueil 390×844 et 1440×900 sans débordement; les sections/chiffres sont visibles sans animation d’apparition; liens/actions primaires ont un comportement réel; tous les accents français s'affichent correctement.

## Étape 2 — Institution et catalogue de produits

files: `components/pages/MCF-PME.tsx`, `components/pages/Products.tsx`, `components/sections/MCF-PME/*.tsx`, `components/sections/products/*.tsx`, `constants/products.ts`
do: Revoir toutes les sections institutionnelles (mot du président, mission, valeurs, gouvernance, équipe) sans inventer ni renforcer des faits non sourcés; marquer les affirmations à valider. Refaire le catalogue Crédit/Épargne/Comptes avec des onglets lisibles et interactifs, des cartes éditoriales non monotones, des descriptions compactes et des liens explicites vers Contact. Vérifier les prix/conditions et signaler les éléments à confirmer plutôt que les présenter comme officiels.
done-when: `npm run build`, `npm run typecheck`; les 3 onglets fonctionnent au clavier et par URL; chaque CTA crédit/épargne/compte ouvre `/contact`; captures 390×844 et 1440×900 des routes Institution et de chaque onglet; aucun contenu illisible, tronqué ou inventé ajouté.

## Étape 3 — Documents, contact, 404 et QA de l'ensemble

files: `components/pages/{Downloads,Contact,NotFound}.tsx`, `components/sections/contact/*.tsx`, `public/documents/*.pdf`, `docs/PLAN-SITE-REFRESH.md`
do: Refaire la liste des PDF en téléchargement direct avec libellés homogènes, distinguer explicitement les formulaires générés en attente de validation de l'original récupéré; rendre Contact clair, concis et fonctionnel sans section/formulaire que le propriétaire a demandé de retirer; donner à la 404 une sortie utile. Passer chaque route en revue, vérifier destinations, encodage, focus, contrastes et responsive.
done-when: `npm run build`, `npm run typecheck`; chaque lien PDF retourne un fichier `%PDF`; Contact n'affiche aucun formulaire supprimé; navigation 404→accueil fonctionne; smoke test des routes `/#/`, `/#/presentation`, `/#/produits?tab=credits`, `?tab=epargne`, `?tab=comptes`, `/#/telechargements`, `/#/contact`, `/#/inconnue`; captures desktop/mobile; axe si l'outil est installé, sinon noter la limite.

## Points explicitement hors portée

- Création de l'API Laravel ou du back-office Filament (phase d'architecture distincte).
- Publication ou déploiement du site, fusion de PR.
- Modification de chiffres/taux ou validation réglementaire au nom de MCF-PME.

## Avancement (2026-12-13)

### Étape 1 — Shell et accueil — FAIT

- [x] Navbar `sticky` (plus de saut de mise en page), menu mobile en dialogue (focus, `Escape`, sous-liens), sous-menu desktop fermé par `Escape`
- [x] LogoHeader (monogramme, nom, téléphone), Footer (adresse, horaires, liens), FloatingActions (`Escape`, cible 44 px)
- [x] Titre d'onglet par route, retour en haut instantané (sans animation), lien d'évitement qui déplace le focus
- [x] Accueil : textes génériques retirés, `Products` dérivé du catalogue réel, `Trust` avec visuels, `Chiffres` sans affirmation non sourcée, CTA final vers Contact et Documents
- [x] Simulateur : chiffres tabulaires, région `aria-live` unique, taux de 12 % présenté comme exemple (pas une offre), `formatCFA` corrigé (« FCFA », espace insécable)
- [x] Contrastes : petit texte sur crème en `#1A5629` / `#92400E` / `#4B5563` ; voir `docs/DESIGN.md`

### Étape 2 — Institution et produits — FAIT (contenu à valider par MCF-PME)

- [x] **Réintégration à la demande du propriétaire (13 déc. 2026)** : citation, nom « M. Jean-Paul KOFFI », fonction et portrait du Président remis sur la page Institution. Ces éléments restent à confirmer par la MCF-PME (aucune source ; portrait = photo de banque d'images). `public/assets/media/president.jpg` est de nouveau utilisé.
- [x] Institution : en-tête, mission, valeurs (sans icônes), message de la présidence, équipe opérationnelle, organes de décision, bloc « Rencontrer l'équipe ». Les 4 affirmations non sourcées de la gouvernance (« audit régulier », « conformité aux normes », etc.) sont retirées.
- [x] Produits : onglets ARIA pilotés par l'URL (`?tab=`), flèches/Début/Fin au clavier ; cartes uniformes sans visuel inégal ; faute « L'Onde de roulement » corrigée ; catégories harmonisées (`usage`) ; « Populaire » retiré ; CTA explicites vers `/contact`
- [x] Textes de produits qui promettaient un taux ou une immédiateté retirés

### Étape 3 — Documents, contact, 404 — FAIT

- [x] Downloads et Contact réécrits en UTF-8 ; contrôle sur le rendu navigateur : aucun mojibake sur les 8 routes aux 4 largeurs
- [x] 4 PDF : tous répondent 200, `application/pdf`, signature `%PDF-`. Les 3 générés portent « Modèle de travail — validation MCF-PME requise » (encadré + mention par document) ; l'original récupéré est signalé comme tel
- [x] Contact : canaux (téléphone, e-mail, siège) + lien vers les documents ; aucun formulaire
- [x] 404 : retour à l'accueil (vérifié par clic) + 3 sorties
- [x] Aucun fichier de l'ancienne version n'est perdu : `ChairmanMessage`, `Team`, `Map` et `CreditCard` sont réintégrés (Institution, Contact, onglet Crédits) ; `Button` et `Reveal` sont conservés dans `components/ui` sans usage dans les pages.

### Vérifications

- `npm run typecheck` : OK · `npm run build` : OK (CSS 22,8 Ko, JS 283,7 Ko) · `npm audit --omit=dev` : 0 vulnérabilité
- Largeurs 320 / 390 / 768 / 1440 × 8 routes : débordement horizontal 0, 1 seul `h1`, 0 image cassée, aucun contenu masqué avant scroll (aucune animation d'apparition ; `Reveal` non utilisé), contraste calculé : aucun échec (hors hero : texte blanc sur voile vert à 80 %, ≥ 6:1 au pire)
- Réduction de mouvement (matchMedia forcé) : pas de bouton de pause, une seule image de hero, parallaxe 0, aucun défilement après 8 s
- Lighthouse (onglet réel) : accessibilité 100, bonnes pratiques 100 sur les 7 routes ; SEO 83 (absence de `robots.txt`, hors périmètre)
- Clavier : onglets, menu mobile (focus sur « Fermer », retour sur « Menu » à `Escape`)
- axe-core non installé : Lighthouse sert de substitut (limite notée)

### Limites

- Captures 1440 : le navigateur intégré n'offre que ~700 px de large ; elles sont des rendus d'une vraie fenêtre de 1440 px réduits à 47 %. Captures 390 à l'échelle 1.
- Captures : `docs/captures/{accueil,institution,produits-credits,produits-epargne,produits-comptes,telechargements,contact,404}-{1440,390}.jpg`
- Non vérifié sur appareil réel ni avec un lecteur d'écran.

### À valider par MCF-PME

- Mot de la présidence : texte, nom, fonction, portrait ; composition des organes de gouvernance
- Les 3 PDF générés (modèles de travail) et le PDF récupéré
- Total d'ouverture compte entreprise : 800 000 FCFA dans le guide, mais composantes listées = 600 000 FCFA (signalé sur la page Documents)
- Compte association/coopérative : total annoncé 900 000 FCFA, mais composantes listées 500 000 (capital) + 300 000 (adhésion) = 800 000 FCFA, sans dépôt initial listé (signalé sur l’écran Comptes ; aucun montant corrigé)
- Frais de tenue offerts la première année (compte particulier) : condition du guide, non garantie, à confirmer avec l’agence (signalée sur Documents)
- Taux du simulateur (12 % = exemple), montants et conditions du catalogue, valeurs, mission
- Photographies : toutes sont des images de banque d'images d'illustration

### Passe de conformité aux exclusions du propriétaire

- [x] Aucune animation d'apparition au scroll : `Reveal` est conservé dans `components/ui` mais n'est utilisé nulle part ; le CSS `.mcf-reveal` est retiré. Tout le contenu est rendu visible immédiatement.
- [x] Bordure gauche du sous-menu mobile retirée ; séparateur « · » du CTA remplacé par une mise en page sur deux lignes
- [x] `Trust` : trois cartes égales remplacées par un profil principal et une liste de deux profils (mêmes 3 profils, mêmes images)
- [x] Contrôle du code : aucune flèche décorative, pastille ou indicateur de carrousel, surtitre, italique, halo/flou, numérotation, motif pixel/grille ; une seule commande de pause du diaporama ; bouton flottant rond conservé
- [x] Focus après navigation centralisé dans `App.tsx` (hook `useRouteFocus`) : un changement de pathname déplace le focus sur le `h1`, un changement de query (onglets) non ; `FloatingActions` garde `#actions-contact` monté (`hidden`)
- [x] Écarts de contenu signalés sur l’écran Comptes (entreprise 600 000 vs 800 000 ; association 800 000 vs 900 000), « Plan de localisation inclus » corrigé, gratuité de tenue présentée comme condition à confirmer
- Non modifié : `assets/icons/index.ts` (bibliothèque d’icônes non importée, conservée telle quelle)

## Journal

| Date | Étape | Action | Vérification |
|---|---|---|---|
| 2026-12-13 | 1 | Shell, accueil, simulateur, `formatCFA`, jetons de contraste | build, typecheck, 4 largeurs |
| 2026-12-13 | 2 | Institution neutralisée, produits en onglets ARIA, constantes corrigées | clavier + URL, 3 onglets |
| 2026-12-13 | 3 | Documents/Contact UTF-8, avertissement PDF, 404 | 4 PDF `%PDF`, 404 → accueil |
| 2026-12-13 | QA | 8 routes × 4 largeurs, reduced motion, Lighthouse | accessibilité 100 |
| 2026-12-14 | 4 | Actualités, galerie, vidéo, partenaires, plan stratégique, gouvernance, CMS | typecheck, build, 3 largeurs, `/admin/` |

## Étape 4 - Actualités et administration (2026-12-14)

### Contenus réintégrés

| Section (accueil) | Source | Remarque |
|---|---|---|
| Plan stratégique 2021–2025 | `mcf-pme.ci` (diapositive + actualité) | L'extrait d'origine écrit « 2021-2021 » ; le titre publié est « 2021-2025 ». Aucun axe ni objectif inventé. |
| Nos activités en images | 8 photos `images/img/galerie/gal1..8.jpg` | Photos d'événements, pas de banque d'images. |
| Actualités et grandes dates | Vidéo `hXJdx_4Vh7Q` de la page d'accueil | Vignette locale ; pas d'iframe avant le clic. |
| Récentes activités | « Rencontre Mobile Banking », 23 septembre 2020 | Le doublon de l'ancien site n'est affiché qu'une fois. |
| Partenaires | Logo FIPME (`images/img/clients/client-2.jpg`) | Seul logo présent sur l'ancien site. |

Les organes de gouvernance sont désormais les quatre organes statutaires publiés :
Assemblée générale, Conseil d'administration, Comité de crédit, Comité de surveillance
et de contrôle.

### Administration (Decap CMS)

- Interface servie sur `/admin/`, contenus JSON dans `content/`, images dans
  `public/assets/uploads/`.
- Édition locale : `npm run dev` + `npm run cms` (proxy `decap-server`, sans
  dépendance ajoutée au projet).
- Production : backend GitHub, proxy OAuth à mettre en place ; détails dans
  `docs/CMS.md`.
- Les contenus restent des fichiers versionnés : une modification passe par une
  pull request, pas par une écriture directe en base.

### À valider par la MCF-PME (étape 4)

- URL de la chaîne YouTube : le lien « Voir notre chaîne » apparaît dès qu'elle est
  saisie ; en attendant, le lien pointe vers la vidéo.
- Plan stratégique : axes, objectifs et période définitive (2021–2025 retenu
  d'après le titre publié).
- Droit d'utiliser les photos d'événements et le logo FIPME ; confirmation du
  partenariat.
- Identifiants et proxy OAuth pour l'administration en production.

### Vérifications de l'étape 4

- `npm run typecheck` et `npm run build` passent (CSS 25,8 kB, JS 299,3 kB).
- `npm audit` : 0 vulnérabilité (le proxy CMS n'est pas une dépendance).
- Accueil : 0 débordement horizontal à 1440, 390 et 320 px.
- `/admin/` : connexion locale, collection Actualités et formulaire Plan
  stratégique fonctionnels.

