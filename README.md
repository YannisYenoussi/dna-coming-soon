# DNA Medlabs Website

## À propos du projet

Site web de présentation pour DNA Medlabs, mettant en avant nos solutions innovantes, notre technologie, notre équipe et nos cas d'usage.

Le site offre une expérience utilisateur moderne et interactive avec des pages dédiées à :
- **Solutions** - Nos services et offres principales
- **Technologie** - Les technologies et innovations que nous utilisons
- **Équipe** - Présentation de notre équipe
- **Cas d'usage** - Exemples concrets et études de cas
- **Contact** - Formulaire de contact pour les demandes

## Comment éditer le code ?

### Prérequis

- Node.js & npm installés ([installer avec nvm](https://github.com/nvm-sh/nvm#installing-and-updating)) ou Bun

### Installation et démarrage

```sh
# Clone le dépôt
git clone <YOUR_GIT_URL>

# Navigue vers le dossier du projet
cd dna_website

# Installe les dépendances
npm install
# ou avec Bun
bun install

# Démarre le serveur de développement
npm run dev
# ou avec Bun
bun run dev
```

Le site sera accessible sur `http://localhost:5173`

### Édition des fichiers

- **Pages** : [src/pages/](src/pages/) - Pages principales du site
- **Composants** : [src/components/](src/components/) - Composants réutilisables
- **Styles** : [src/index.css](src/index.css) - Styles globaux
- **Configuration** : [tailwind.config.ts](tailwind.config.ts) et [vite.config.ts](vite.config.ts)

## Technologies utilisées

Ce projet est construit avec :

- **Vite** - Build tool et dev server rapide
- **React** - Bibliothèque UI
- **TypeScript** - Typage statique pour JavaScript
- **Tailwind CSS** - Framework CSS utilitaire
- **shadcn-ui** - Composants React accessibles et personnalisables
<<<<<<< HEAD
- **Bun** - JavaScript runtime et package manager (optionnel)

=======
- **react-force-graph-2d** - Bibliothèque de visualisation de graphes utilisée sur les pages "Technologie" et d'accueil
- **next-themes** - Gestion du mode sombre/clair
- **Bun** - JavaScript runtime et package manager (optionnel)

## Mode sombre

Le site supporte un mode sombre complet avec :
- **Basculement automatique** : Détection des préférences système
- **Bouton de basculement** : Dans la navbar (desktop et mobile)
- **Options** : Light, Dark, ou System (suit les préférences OS)
- **Thème cohérent** : Toutes les couleurs adaptées au mode sombre

Le bouton de basculement se trouve dans la barre de navigation en haut à droite.

>>>>>>> 1aa86d4 (site web finaliser - first commit)
## Déploiement

Le site peut être déployé sur plusieurs plateformes :

```sh
# Générer la version de production
npm run build

# Prévisualiser la build
npm run preview
```

## Structure du projet

```
src/
├── components/        # Composants réutilisables
│   ├── layout/       # Composants de mise en page (Navbar, Footer)
│   ├── ui/           # Composants UI (boutons, modals, etc.)
│   ├── dashboard/    # Composants dashboard
│   └── graphics/     # Composants graphiques
├── pages/            # Pages du site
├── hooks/            # Hooks React personnalisés
├── lib/              # Fonctions utilitaires
└── assets/           # Assets (images, icônes, etc.)
```

## Contributing

Les contributions sont bienvenues ! N'hésitez pas à :
1. Créer une branche pour votre contribution
2. Faire vos modifications
3. Soumettre une Pull Request

# DNA Medlabs Website

## À propos du projet

Site web de présentation pour DNA Medlabs, mettant en avant nos solutions innovantes, notre technologie, notre équipe et nos cas d'usage.

Le site offre une expérience utilisateur moderne et interactive avec des pages dédiées à :
- **Solutions** - Nos services et offres principales
- **Technologie** - Les technologies et innovations que nous utilisons
- **Équipe** - Présentation de notre équipe
- **Cas d'usage** - Exemples concrets et études de cas
- **Contact** - Formulaire de contact pour les demandes

## Comment éditer le code ?

### Prérequis

- Node.js & npm installés ([installer avec nvm](https://github.com/nvm-sh/nvm#installing-and-updating)) ou Bun

### Installation et démarrage

```sh
# Clone le dépôt
git clone <YOUR_GIT_URL>

# Navigue vers le dossier du projet
cd dna_website

# Installe les dépendances
npm install
# ou avec Bun
bun install

# Démarre le serveur de développement
npm run dev
# ou avec Bun
bun run dev
```

Le site sera accessible sur `http://localhost:5173`

### Édition des fichiers

- **Pages** : [src/pages/](src/pages/) - Pages principales du site
- **Composants** : [src/components/](src/components/) - Composants réutilisables
- **Styles** : [src/index.css](src/index.css) - Styles globaux
- **Configuration** : [tailwind.config.ts](tailwind.config.ts) et [vite.config.ts](vite.config.ts)

## Technologies utilisées

Ce projet est construit avec :

- **Vite** - Build tool et dev server rapide
- **React** - Bibliothèque UI
- **TypeScript** - Typage statique pour JavaScript
- **Tailwind CSS** - Framework CSS utilitaire
- **shadcn-ui** - Composants React accessibles et personnalisables
- **vis-network** - Bibliothèque de visualisation de graphes utilisée sur les pages "Technologie" et d'accueil
- **next-themes** - Gestion du mode sombre/clair
- **Bun** - JavaScript runtime et package manager (optionnel)

## Mode sombre

Le site supporte un mode sombre complet avec :
- **Basculement automatique** : Détection des préférences système
- **Bouton de basculement** : Dans la navbar (desktop et mobile)
- **Options** : Light, Dark, ou System (suit les préférences OS)
- **Thème cohérent** : Toutes les couleurs adaptées au mode sombre

Le bouton de basculement se trouve dans la barre de navigation en haut à droite.

## Déploiement


Le site peut être déployé sur plusieurs plateformes :

```sh
# Générer la version de production
npm run build

# Prévisualiser la build
npm run preview
```

## Structure du projet

```
src/
├── components/        # Composants réutilisables
│   ├── layout/       # Composants de mise en page (Navbar, Footer)
│   ├── ui/           # Composants UI (boutons, modals, etc.)
│   ├── dashboard/    # Composants dashboard
│   └── graphics/     # Composants graphiques
├── pages/            # Pages du site
├── hooks/            # Hooks React personnalisés
├── lib/              # Fonctions utilitaires
└── assets/           # Assets (images, icônes, etc.)
```

## Contributing

Les contributions sont bienvenues ! N'hésitez pas à :
1. Créer une branche pour votre contribution
2. Faire vos modifications
3. Soumettre une Pull Request
