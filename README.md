# Claie des Sens — Site Officiel

Site web officiel de l'association **Claie des Sens**, dédié à l'accompagnement, la guidance et la transmission.

Ce projet est une refonte complète de l'ancien site Wix, conçue avec des standards de qualité "entreprise" en matière de performance, de sécurité, d'accessibilité et de SEO.

---

## 🚀 Stack Technique

Ce projet est construit avec les technologies web les plus modernes et les plus robustes :

- **Framework** : [Next.js 16](https://nextjs.org/) (App Router, React Server Components)
- **Langage** : [TypeScript](https://www.typescriptlang.org/) (Mode strict)
- **Styling** : [Tailwind CSS v4](https://tailwindcss.com/)
- **Gestionnaire de paquets** : [pnpm](https://pnpm.io/)
- **Bundler** : [Turbopack](https://turbo.build/pack)
- **Hébergement** : [Vercel](https://vercel.com/)

---

## 🧪 Tests & Qualité

La fiabilité du code est garantie par une suite de tests automatisés :

- **Tests Unitaires & d'Intégration** : [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- **Tests End-to-End (E2E)** : [Playwright](https://playwright.dev/)
- **Linter** : ESLint (configuration Next.js)

---

## 🔒 Sécurité (Grade Entreprise)

Le site a été conçu avec une approche "Security by Design". Les mesures suivantes sont en place :

- **Content Security Policy (CSP)** stricte avec génération de `nonce` à chaque requête (protection anti-XSS).
- **En-têtes HTTP de sécurité** : HSTS, X-Frame-Options (anti-clickjacking), X-Content-Type-Options, Cross-Origin-Opener-Policy, etc.
- **Proxy de sécurité** (`proxy.ts`) : Gestion centralisée des en-têtes et de la CSP.
- **Fichier `security.txt`** : Permet aux chercheurs en sécurité de signaler des vulnérabilités.
- **Dependabot** : Surveillance automatisée des mises à jour de sécurité des dépendances.

---

## 📂 Architecture du Projet

```text
claie-des-sens/
├── .github/               # Workflows CI/CD et config Dependabot
├── public/                # Assets statiques (images, logos, favicons)
├── src/
│   ├── app/               # Routes Next.js (App Router)
│   │   ├── contact/       # Page de contact
│   │   ├── decouvrir-claie/ # Page biographie
│   │   ├── livres/        # Page des ouvrages
│   │   ├── mentions-legales/
│   │   ├── modalites-accueil/
│   │   ├── politique-de-confidentialite/
│   │   ├── globals.css    # Design system (Tailwind v4)
│   │   ├── layout.tsx     # Layout racine
│   │   ├── page.tsx       # Page d'accueil (L'Univers)
│   │   ├── robots.ts      # Génération dynamique de robots.txt
│   │   └── sitemap.ts     # Génération dynamique de sitemap.xml
│   └── components/
│       ├── layout/        # Header, Footer
│       └── ui/            # Composants réutilisables (Boutons, Breadcrumb)
├── tests/
│   ├── e2e/               # Tests Playwright
│   ├── integration/       # Tests d'intégration (Vitest)
│   └── unit/              # Tests unitaires (Vitest)
├── next.config.ts         # Configuration Next.js
├── playwright.config.ts   # Configuration Playwright
├── proxy.ts               # Sécurité & CSP (ex-middleware)
├── vitest.config.mts      # Configuration Vitest
└── package.json           # Dépendances et scripts
```

---

## 🛠️ Installation & Développement Local

### Prérequis

- **Node.js** : v20.9.0 ou supérieur
- **pnpm** : v9 ou supérieur (`npm install -g pnpm`)

### Démarrage

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/MacFly-99/Claie-des-Sens.git
   cd claie-des-sens
   ```

2. Installer les dépendances :

   ```bash
   pnpm install
   ```

3. Lancer le serveur de développement :

   ```bash
   pnpm dev
   ```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).

---

## 📜 Scripts Disponibles

| Commande           | Description                                             |
| ------------------ | ------------------------------------------------------- |
| `pnpm dev`         | Lance le serveur de développement avec Turbopack        |
| `pnpm build`       | Compile le site pour la production                      |
| `pnpm start`       | Lance le serveur de production local                    |
| `pnpm lint`        | Lance ESLint                                            |
| `pnpm test:unit`   | Lance les tests unitaires et d'intégration (Vitest)     |
| `pnpm test:e2e`    | Lance les tests de bout en bout (Playwright)            |
| `pnpm test:e2e:ui` | Lance Playwright en mode interface graphique (débogage) |

---

## 🌐 Déploiement

Le site est déployé automatiquement sur **Vercel** à chaque push sur la branche `main`.

---

## 👤 Auteur

Développé et maintenu par [MacFly-99](https://github.com/MacFly-99).

Pour signaler une vulnérabilité, veuillez consulter le fichier `SECURITY.md`.

---

© 2026 Association Claie des Sens. Tous droits réservés.
