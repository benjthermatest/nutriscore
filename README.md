# NutriSport — Guide de santé générale, nutrition et sport

NutriSport est un site d’information en français consacré à la santé générale, à la nutrition et au sport. Les contenus sont éducatifs et ne remplacent pas un avis médical.

Le site propose des guides gratuits (nutrition, aliments, exercices, récupération, sommeil, profils, FAQ, etc.) ainsi qu’un accès complet payant, une seule fois, pour les guides avancés et l’espace personnel.

## Prérequis

- Node.js 18 ou plus récent
- npm

## Commandes

Installer les dépendances :

```bash
npm install
```

Construire le site (schémas, pages HTML, index de recherche, dossier `dist/`, puis migrations si `DATABASE_URL` est défini) :

```bash
npm run build
```

Démarrer le serveur Node, qui sert `dist/` et l’API :

```bash
npm start
```

En local, le serveur écoute par défaut le port `4173`. Pour le développement avec rechargement :

```bash
npm run dev
```

## Variables d’environnement

Aucune de ces valeurs ne doit être versionnée. Créez-les dans l’environnement d’exécution, jamais dans le dépôt.

| Variable | Rôle |
| --- | --- |
| `DATABASE_URL` | URL de connexion Postgres. Si elle est absente en local, les comptes sont stockés dans `.pglite/`. |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe utilisée pour créer la session de paiement. Sans cette clé, le site démarre et le bouton de paiement affiche un message clair. |
| `STRIPE_WEBHOOK_SECRET` | Secret du webhook Stripe (`/api/stripe/webhook`) pour confirmer un paiement. |
| `APP_URL` | Adresse publique du site, utilisée pour les URL de retour Stripe. |
| `PORT` | Port d’écoute du serveur. Valeur par défaut : `4173`. |

Exemple (valeurs fictives, à remplacer) :

```bash
export DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/nutrisport"
export STRIPE_SECRET_KEY="votre_cle_secrete_stripe"
export STRIPE_WEBHOOK_SECRET="votre_secret_webhook_stripe"
export APP_URL="https://votre-domaine.example"
export PORT="4173"
```

## Structure

- Pages HTML à la racine, générées à partir de `src/`
- `server.js` et `server/` : serveur HTTP, API, comptes et paiement
- `migrations/` : schéma Postgres
- `public/` : images, schémas, favicon, sitemap
- `scripts/` : génération des pages, des schémas et migrations
