# PLAN — MCF-PME : assainir, puis séparer front et back

**Objectif :** remplacer `mcf-pme.ci` (6 pages dont 5 renvoient 404) par un site public fiable et un back-office opérationnel.
**Périmètre V1 :** site public + API + back-office. Hors périmètre : espace sociétaire, caisse, remboursements, rapports réglementaires.
**Références :** `AUDIT.md`, `ARCHITECTURE.md`.

### Conventions de ce plan

- Chaque phase a un **critère d'acceptation vérifiable**. Une case n'est cochée que si le critère est vérifié, pas parce que le code est écrit.
- Aucun contenu inventé n'entre dans le site. Un chiffre sans source, un témoignage sans autorisation ou un logo sans accord ne sont pas « provisoires » : ils sont absents.
- Les phases sont ordonnées. La phase 0 est un prérequis : elle rend le dépôt buildable et honnête avant toute refonte.

**État au 13/12/2026 :** phase 0 exécutée sur la branche `fix/p0-audit`. Phases 1 à 4 non démarrées (elles nécessitent la création des dépôts `mcf-platform` et `mcf-api`).

---

## Phase 0 — Assainir l'existant — ✅ FAIT

### 0.1 Build et chaîne d'outils

- [x] `vite.config.ts` : `loadEnv` et l'injection `GEMINI_API_KEY` / `API_KEY` supprimés
- [x] Tailwind compilé au build (postcss + `tailwind.config.js`), `cdn.tailwindcss.com` supprimé
- [x] `importmap` vers `esm.sh` supprimé de `index.html`
- [x] `dist/` contient un fichier `.css`
- [x] `main.tsx` supprimé (doublon octet pour octet de `index.tsx`)
- [x] `react-router-dom` ≥ 7.18.7
- [x] `package-lock.json` versionné
- [x] `npm audit --omit=dev` → 0 vulnérabilité

**Vérifié :**
```
dist/index.html                1,34 kB
dist/assets/index-*.css       42,39 kB │ gzip: 7,16 kB
dist/assets/index-*.js       303,27 kB │ gzip: 90,02 kB
occurrences tailwindcss.com / esm.sh / importmap dans dist : 0
tsc --noEmit : succès
npm audit --omit=dev : found 0 vulnerabilities
```

### 0.2 Honnêteté du contenu

- [x] `Testimonials` retiré (témoignages inventés + portraits Unsplash)
- [x] `PartnerBanner` retiré (8 logos non autorisés, « Partenaire Certifié »)
- [x] `Stats` retiré (« 50B FCFA », « 5k+ membres », non sourcés)
- [x] Avatars `pravatar.cc` et note interne « 🎯 Objectif : Rassurer • Institutionnaliser • Crédibiliser » retirés
- [x] `PromoPopup` retiré (vidéo Streamable 404, popup imposé après 2,5 s)
- [x] **Ajout au périmètre :** `News` retiré (3 articles datés de mai 2024, boutons morts)
- [x] **Ajout au périmètre :** `MediaLibrary` retiré (photos Unsplash légendées « Notre Siège Social », « Remise de Crédit Campagne »)
- [x] WhatsApp factice `+225 07 07 07 07 07` retiré du site et de la configuration
- [x] Liens sociaux Facebook/LinkedIn non vérifiés retirés

**Vérifié :** `pravatar` 0 occurrence · `drive.google.com/drive` 0 · `wa.me` 0 · `postimg.cc` 0 · « Objectif : Rassurer » 0.

### 0.3 Médias cassés

- [x] Hero : vidéo Pixabay 404 remplacée par un dégradé de marque (aucun média distant)
- [x] Produits : image Unsplash 404 retirée ; `CreditCard` affiche un visuel de marque quand l'image manque
- [x] Carte : mappemonde Unsplash remplacée par un bloc adresse + itinéraire réel
- [x] Mot coloré arbitrairement dans le `h1` supprimé (hero statique, un seul `h1`)
- [x] Espace documentaire : les 3 liens `drive.google.com/.../search` deviennent « Demander par e-mail » ; le seul fichier réellement partagé garde son lien

**Vérifié :** captures 1440 px et 390 px ; aucun média de tiers dans le hero ; un seul `h1` par page.

### 0.4 Lisibilité et contraste

- [x] `#EC7E2F` → `#B45309` (texte et boutons) : 2,77:1 → 5,02:1
- [x] `#BEDBC8` → `#D8E9DF` (petit texte sur vert : 3,51:1 → 5,88:1)
- [x] `text-[9px]`/`[10px]`/`[11px]` → `text-xs` (41 occurrences)
- [x] Rayons `2.5rem` à `4rem` ramenés à `rounded-2xl` / `rounded-3xl`

**Reste :** passe finale sur les `text-gray-400` des fonds clairs (2,54:1) — partiellement traité, à terminer en phase 1 avec les tokens.

### 0.5 Mobile et en-tête

- [x] `LogoHeader` : image pleine largeur remplacée par un en-tête réel (monogramme + nom + slogan)
- [x] Hero : `min-h` au lieu de `h-[600px]` fixe
- [x] Chevauchement des flèches supprimé (carrousel retiré)
- [x] CTA secondaire visible sur 390 px

**Vérifié :** capture 390×844 sans chevauchement ni contenu coupé.

### 0.6 Accessibilité

- [x] Lien d'évitement « Aller au contenu »
- [x] `prefers-reduced-motion` global (animations et transitions neutralisées)
- [x] `Navbar` : `aria-expanded`, `aria-controls`, `aria-label`, `aria-current`, fermeture par `Escape`, verrouillage du scroll, `tabIndex` cohérent sur le menu mobile
- [x] `FloatingActions` : `aria-expanded`, `aria-label`, SVG décoratifs en `aria-hidden`
- [x] Champs du formulaire de contact : `<label for>`, `required`, `role="alert"` sur l'erreur, `role="status"` sur la confirmation
- [x] `aria-hidden` sur tous les SVG décoratifs des composants réécrits

**Reste :** `Modal` supprimé faute d'usage ; à réintroduire en phase 1 avec `role="dialog"`, piège de focus et `Escape`.

### 0.7 Nettoyage

- [x] 18 fichiers morts supprimés
- [x] `components/sections/home/Footer.tsx` (0 octet) supprimé
- [x] `getRouteByHash` et les alias de routes en doublon supprimés
- [x] `assets/icons/index.ts` supprimé (jamais importé)
- [x] `services/api.ts` (mock renvoyant `{}`) supprimé

**Vérifié :** `tsc --noEmit` et `vite build` passent après suppression.

### 0.8 Ressources conservées en local

- [x] `public/assets/brand/` : `logo-mark.png`, `logo-banner.png`, `favicon.png` (rapatriés depuis `postimg.cc`)
- [x] `public/assets/media/` : 14 visuels (sections, produits, segments) — plus aucune image chargée depuis Unsplash
- [x] `assets/media/archive/` : images des sections retirées, conservées dans le dépôt
- [x] `assets/icons/index.ts` restauré (bibliothèque d'icônes conservée)
- [x] Logos et favicon réaffichés dans l'en-tête, la navbar, le footer et l'onglet du navigateur
- [x] `docs/RESSOURCES.md` : inventaire fichier par fichier, URL d'origine et usage
- [x] Les 4 liens Google Drive d'origine documentés (dont 3 inutilisables)

**Vérifié :** `postimg.cc`, `images.unsplash.com`, `pravatar.cc` → 0 occurrence dans le code.

**Constat de la récupération :** les 8 logos partenaires (CIE, SODECI, SITARAIL, PAD, Bolloré, SGCI, Orange, MTN) **renvoient tous 404**. Ils n'ont jamais été servis — ce qui confirme que le bandeau « Partenaire Certifié » ne reposait sur aucune ressource réelle.

### 0.9 Hors phase 0 — nécessaire avant mise en ligne

- [ ] Pages légales (mentions, confidentialité, médiation) — **contenu juridique à fournir par le client**
- [ ] Numéro d'agrément MEF affiché avec sa référence
- [ ] PDF réels hébergés sur le site (aujourd'hui 1 fichier Google Drive + 3 demandes par e-mail)

---

## Phase 1 — Front public en Astro (5 jours) — ⏳ À DÉMARRER

Prérequis : création du dépôt `mcf-platform`.

- [ ] Créer `mcf-platform` : `apps/web` (Astro 5) + `packages/ui`
- [ ] Reprendre les tokens de `AUDIT.md` §7.2 dans `@theme`
- [ ] Pages : accueil, institution, solutions, simulateur, adhésion, documents, actualités, contact, zones, légales
- [ ] Contenu en `content collections` (produits, actualités, zones)
- [ ] Simulateur en îlot React (calcul mensualité, sans stockage)
- [ ] Formulaires : contact, adhésion, demande de crédit → API
- [ ] SEO : métadonnées par page, `sitemap.xml`, `robots.txt`, JSON-LD `FinancialService`, Open Graph
- [ ] Redirections 301 depuis les URLs de `mcf-pme.ci`

**Critère :** Lighthouse ≥ 95 en performance, accessibilité et SEO ; JS initial < 40 Ko gzip ; chaque page a un titre et une description uniques.

---

## Phase 2 — API Laravel (4 jours) — ⏳ À DÉMARRER

Prérequis : création du dépôt `mcf-api`.

- [ ] Laravel 12/13, MySQL, Redis, Sanctum, Spatie Permission
- [ ] Modules `Societaires`, `Dossiers`, `Documents`, `Contenu`, `Audit`
- [ ] Endpoints publics : solutions, actualités, zones, documents publics, simulations, contact, adhésion, crédit
- [ ] Turnstile + honeypot + `throttle` sur les 3 endpoints d'écriture
- [ ] `Idempotency-Key` sur les formulaires
- [ ] OpenAPI généré (Scramble) + client TypeScript généré
- [ ] Journal d'audit append-only
- [ ] Seeders avec le contenu réel fourni par le client

**Critère :** 100 % des tests Pest passent ; `phpstan level 8` sans erreur ; OpenAPI valide ; aucun endpoint d'écriture sans protection.

---

## Phase 3 — Back-office Filament (5 jours) — ⏳ À DÉMARRER

- [ ] Panneau `/operations` : Sociétaires, Demandes de crédit, Demandes d'adhésion, Documents, Rendez-vous
- [ ] Panneau `/site` : actualités, partenaires, documents publics, barèmes du simulateur
- [ ] Panneau `/administration` : utilisateurs, rôles, agences, produits
- [ ] Rôles : Super admin, Directeur d'agence, Chargé de crédit, Conseiller, Auditeur, Éditeur web
- [ ] Séparation des tâches : instruire ≠ approuver
- [ ] Politiques Laravel, aucune permission en dur dans une vue
- [ ] Widgets : dossiers reçus, en attente > 48 h, taux d'approbation, prospects
- [ ] 2FA obligatoire pour le personnel

**Critère :** un chargé de crédit ne peut pas approuver un dossier (test de permission) ; chaque décision est journalisée avec son motif.

---

## Phase 4 — Bascule (2 jours) — ⏳ À DÉMARRER

- [ ] Staging complet + recette métier avec le client
- [ ] Sauvegardes automatiques + test de restauration
- [ ] Monitoring (Sentry, Uptime)
- [ ] DNS, en-têtes de sécurité, HSTS, CSP par sous-domaine
- [ ] Redirections 301, Search Console, soumission du sitemap
- [ ] Retrait de `mcfpme-site` ou passage en lecture seule

**Critère :** aucune 404 sur les anciennes URLs ; restauration testée ; alertes actives.

---

## Décisions ouvertes

| # | Question | Impact | Valeur par défaut retenue |
|---|---|---|---|
| 1 | MySQL ou PostgreSQL | Faible (Laravel abstrait) | **MySQL** (équipe déjà formée) |
| 2 | Hébergement fronts/API | Moyen | Fronts Vercel/Netlify, API VPS Docker |
| 3 | Reprise de données existantes | Moyen | Base vide, import documenté |

---

## Journal d'exécution

| Date | Phase | Action | Vérification |
|---|---|---|---|
| 2026-12-13 | 0 | Branche `fix/p0-audit`, plan rédigé | — |
| 2026-12-13 | 0.1 | Tailwind compilé, CDN/importmap/clé Gemini retirés, CVE corrigées | `dist` contient 42,39 kB de CSS ; `npm audit` 0 ; `tsc` OK |
| 2026-12-13 | 0.2 | 6 sections fabriquées retirées, WhatsApp et réseaux factices supprimés | grep : pravatar 0, postimg 0, wa.me 0 |
| 2026-12-13 | 0.3 | Médias 404 remplacés, liens Drive corrigés, `h1` unique | captures desktop + mobile |
| 2026-12-13 | 0.4 | Palette accessible, tailles minimales, rayons réduits | `#B45309` 5,02:1 ; `#D8E9DF` sur vert 5,88:1 |
| 2026-12-13 | 0.5 | En-tête réel, hero `min-h`, carrousel retiré | capture 390×844 |
| 2026-12-13 | 0.6 | Skip link, reduced-motion, ARIA navbar/floating/formulaire | navigation clavier |
| 2026-12-13 | 0.7 | 22 fichiers morts supprimés | build + typecheck |
| 2026-12-13 | 0.5 | Diaporama du hero rétabli (images locales, pause, reduced-motion) | 3 images chargées, fondu vérifié |
