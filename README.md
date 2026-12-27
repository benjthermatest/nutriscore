# ClairBudget

Guide budget, économies du quotidien et impôts — France & Belgique.

## Lancer en local

```bash
npm install
npm start
```

L’application écoute sur `0.0.0.0` et le port `PORT` (3000 par défaut).

Sans `DATABASE_URL`, les données sont conservées localement dans `.pglite/`. Avec `DATABASE_URL`, l’application utilise PostgreSQL.

## Variables d’environnement

- `DATABASE_URL` : connexion PostgreSQL, fournie à la publication
- `STRIPE_SECRET_KEY` : clé secrète Stripe
- `STRIPE_WEBHOOK_SECRET` : secret du webhook Stripe
- `APP_BASE_URL` : adresse publique du site, utilisée pour les retours de paiement

Aucun secret ne doit être écrit dans le code.

## Vérifier

```bash
npm start
npm run verify
```
