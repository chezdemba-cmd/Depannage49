This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Mise en ligne et articles

Le site Next.js est hébergé sur Hostinger. Coolify suit la branche `main` via un webhook GitHub signé pour les événements push. La compilation utilise `npm run build`, le démarrage utilise `npm start` et Next.js écoute sur le port interne 3000.

Avant une publication, exécuter `npm run check`, `node --import tsx --test scripts/article.test.ts` et `npm run build`. Après le push, comparer la révision Git avec celle du déploiement Coolify puis vérifier les pages concernées sur https://www.depannage49.com.

### Publication hebdomadaire

Le workflow [Generate Auto Article](.github/workflows/generate-article.yml) est programmé le lundi à 08 h UTC. Il vérifie le contenu généré avant de l’enregistrer sur `main` et contrôle ensuite la disponibilité de la page. Il ne partage rien sur les réseaux sociaux.

Dans GitHub Actions, lancer le workflow sur `main` en laissant la case de publication décochée pour exécuter les contrôles sans appeler l’API payante ni modifier le dépôt. La génération réelle utilise le secret GitHub Actions `OPENAI_API_KEY`. Garder les clés et le secret du webhook hors du dépôt.

Si la vérification finale échoue après le push, vérifier d’abord la révision déployée et les journaux de Coolify. Relancer le déploiement de cette révision si nécessaire pour éviter la création d’un deuxième article.
