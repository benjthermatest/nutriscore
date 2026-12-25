# NutriSport — Guide de santé générale, nutrition et sport

NutriSport est le guide complet en français pour reprendre le contrôle de ta forme, de ton alimentation et de ta santé au quotidien, quel que soit ton niveau de départ. Tu y retrouves des programmes d'entraînement clairs et illustrés (à la maison avec ou sans matériel, ou en salle), des plans précis selon ton objectif (prise de masse, sèche, perte de poids, remise en forme), des tests sportifs interactifs pour évaluer ta force et ton endurance, des guides complets sur la nutrition, le dos, la posture, la mobilité, le sommeil et le yoga débutant à la maison, ainsi qu'un espace personnel pour suivre tes progrès étape par étape. Mis à jour régulièrement pour rester fiable, simple et concret.

Site en ligne : https://coaching-sportif-perso.onrender.com

Les contenus sont éducatifs et ne remplacent pas un avis médical.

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
