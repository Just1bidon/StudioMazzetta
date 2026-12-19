# Studio Mazzetta

Site vitrine du Studio Mazzetta, location de vacances à Porto-Vecchio : https://studio-mazzetta.fr

## Technique

- Next.js (App Router), React, Tailwind CSS, gestionnaire de paquets pnpm.
- Déploiement automatique sur Vercel à chaque push sur `main` ; chaque autre branche obtient un aperçu.
- La version de Node utilisée par Vercel est fixée par `engines.node` dans `package.json`.

## Développer en local

```bash
pnpm install
pnpm dev
```

Le site est alors sur http://localhost:3000. Pour vérifier une version de production : `pnpm build` puis `pnpm start`.

## Où modifier le contenu

- Textes et photos des pages : `src/app/<page>/page.tsx` (accueil : `src/app/page.tsx`).
- Lieux incontournables : `src/data/locations.json`.
- Activités et leurs liens : `src/data/activites.json`.
- Lien de réservation Airbnb : `src/app/constants.ts`.
- Titres et descriptions pour Google et les partages : `src/app/seo.ts` et l'export `metadata` de chaque page.
- Photos : `public/` (JPEG de préférence ; les vignettes sont redimensionnées automatiquement).
