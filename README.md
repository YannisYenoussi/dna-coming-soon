# DNA Medlabs Website

## À propos

Site vitrine de DNA Medlabs construit avec React, TypeScript et Vite. Le projet présente l'offre de l'entreprise autour des knowledge graphs biomédicaux, de la découverte de biomarqueurs, de la technologie propriétaire, des cas d'usage et de l'équipe.

Le site inclut actuellement les pages suivantes :

- Accueil
- Solutions
- Technology
- Use Cases
- About
- Contact
- Not Found

## Points clés

- Thème visuel aligné sur l'identité DNA Medlabs
- Mode clair et mode sombre avec bascule manuelle
- Navigation responsive desktop/mobile
- Scroll automatique en haut de page à chaque changement de route
- Section Solutions synchronisée entre la home et la page Solutions
- Métadonnées SEO de base, favicon et sitemap

## Stack technique

- Vite
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- React Router
- TanStack Query
- next-themes
- lucide-react
- react-force-graph-2d

## Installation

### Prérequis

- Node.js 18+ recommandé
- npm ou Bun

### Démarrage local

```sh
npm install
npm run dev
```

Avec Bun :

```sh
bun install
bun run dev
```

Application disponible sur `http://localhost:5173`.

## Scripts

```sh
npm run dev       # Lance le serveur de développement Vite
npm run build     # Génère la build de production
npm run build:dev # Génère une build en mode development
npm run preview   # Prévisualise la build locale
npm run lint      # Lance ESLint
```

## Structure du projet

```text
src/
├── assets/            # Images, logos et médias
├── components/
│   ├── dashboard/     # Cartes et composants de dashboard
│   ├── graphics/      # Composants graphiques et animations
│   ├── layout/        # Navbar, Footer, sections partagées
│   └── ui/            # Composants UI shadcn/ui
├── hooks/             # Hooks React personnalisés
├── lib/               # Utilitaires
├── pages/             # Pages de l'application
├── App.tsx            # Routing global + providers
├── index.css          # Variables et styles globaux
└── main.tsx           # Point d'entrée React
```

## Fichiers importants

- `src/pages/Index.tsx` : page d'accueil
- `src/pages/Solutions.tsx` : modules Solutions + modale de détail
- `src/pages/Technology.tsx` : présentation de la technologie
- `src/pages/UseCases.tsx` : cas d'usage filtrables
- `src/pages/Team.tsx` : page About / équipe
- `src/components/layout/Navbar.tsx` : navigation principale
- `src/index.css` : palette, variables globales et classes utilitaires
- `index.html` : favicon et métadonnées SEO principales

## Thèmes

Le projet utilise `next-themes` avec une bascule explicite entre :

- Light
- Dark

Le thème système n'est pas activé par défaut.

## Build et déploiement

Pour générer la version de production :

```sh
npm run build
```

Pour prévisualiser localement la build :

```sh
npm run preview
```

Les fichiers statiques de production sont générés dans `dist/`.

## Maintenance

Pour mettre à jour le contenu principal du site :

- Home : `src/pages/Index.tsx`
- Solutions : `src/pages/Solutions.tsx`
- Use Cases : `src/pages/UseCases.tsx`
- Technology : `src/pages/Technology.tsx`
- About : `src/pages/Team.tsx`
- Contact : `src/pages/Contact.tsx`

## Contribution

Process recommandé :

1. Créer une branche dédiée.
2. Apporter les modifications.
3. Vérifier au minimum `npm run build`.
4. Ouvrir une merge request ou pull request.
