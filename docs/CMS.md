# Administration des contenus (Decap CMS)

Le site reste statique. Les contenus éditoriaux vivent dans des fichiers JSON du
dossier `content/`, lus au build par `constants/content.ts`. L’interface
d’administration est servie sur `/admin/`.

## Ce qui est éditable

| Collection | Fichiers | Sections du site |
|---|---|---|
| Actualités | `content/actualites/*.json` | « Récentes activités » (accueil) |
| Activités en images | `content/activites/*.json` | « Nos activités en images » (accueil) |
| Vidéos | `content/videos/*.json` | « Actualités et grandes dates » (accueil) |
| Partenaires | `content/partenaires/*.json` | « Partenaires » (accueil) |
| Plan stratégique | `content/plan-strategique.json` | « Plan stratégique 2021–2025 » (accueil) |

Les images importées depuis l’administration sont copiées dans
`public/assets/uploads/` et servies sous `/assets/uploads/`.

## En local

Deux terminaux :

```bash
npm run dev    # site sur http://127.0.0.1:5173
npm run cms    # proxy Decap sur http://localhost:8081
```

Puis ouvrir <http://127.0.0.1:5173/admin/>. Le proxy est déclaré par
`local_backend: true` dans `public/admin/config.yml`. Les modifications sont
écrites directement dans les fichiers JSON : `npm run dev` recharge la page.

`npm run cms` utilise `npx --yes decap-server@3` : l’outil n’est pas une
dépendance du projet, il est téléchargé à la première exécution.

## En production

Le backend configuré est GitHub (`Akismo/mcfpme-site`, branche `main`). Decap
exige un **proxy OAuth** pour autoriser la connexion : GitHub ne permet pas à une
page statique d’ouvrir une session seul.

Deux options courantes :

1. **Netlify** : activer Identity + Git Gateway, puis remplacer le backend par
   `name: git-gateway` (aucun proxy à héberger).
2. **Hébergement propre** : déployer un proxy OAuth (par exemple
   `netlify-cms-oauth-provider` ou `decap-proxy`) et renseigner
   `backend.base_url`.

Tant que ce proxy n’est pas en place, `/admin/` reste accessible mais la
connexion échoue en production. L’édition locale, elle, fonctionne sans compte.

## Workflow

`publish_mode: editorial_workflow` : une modification passe par « Brouillon »,
« En relecture », puis « Prêt », avant publication. Sur GitHub, elle équivaut à
une branche de travail et une pull request, pas à un commit direct sur `main`.

## Limites

- Pas de prévisualisation du site dans l’éditeur (pas de `decap-server` en
  production).
- Les textes juridiques, les chiffres institutionnels et les PDF restent hors
  CMS : ils doivent être validés par la MCF-PME avant publication.
- La chaîne YouTube n’est pas renseignée : la vidéo s’affiche, le lien
  « Voir notre chaîne » apparaît dès qu’une URL est saisie dans la collection
  Vidéos.
