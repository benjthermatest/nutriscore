import Stripe from "stripe";

export const CHECKOUT_AMOUNT_CENTS = 2500;
export const CHECKOUT_CURRENCY = "eur";
export const CHECKOUT_PRODUCT_NAME = "ClairBudget — Accès complet à vie";
export const PUBLIC_APP_URL = "https://clairbudget.onrender.com";

function envSecret(name) {
  return process.env[name]?.trim() || "";
}

export function stripeConfigured() {
  return Boolean(envSecret("STRIPE_SECRET_KEY"));
}

export function demoCheckoutAllowed(req) {
  if (process.env.CLAIRBUDGET_DEMO_CHECKOUT !== "1") return false;
  if (stripeConfigured() || process.env.NODE_ENV === "production") return false;
  const host = String(req?.headers?.host || "").split(":")[0].toLowerCase();
  return host === "127.0.0.1" || host === "localhost";
}

function firstHeader(value) {
  return String(value ?? "").split(",")[0].trim();
}

function hostnameOf(hostHeader) {
  return hostHeader.split(":")[0].trim().toLowerCase();
}

export function appBaseUrl(req) {
  const configured = process.env.APP_BASE_URL?.trim().replace(/\/$/, "");
  if (configured) return configured;

  const hostHeader = firstHeader(req?.headers?.["x-forwarded-host"] || req?.headers?.host);
  const host = hostnameOf(hostHeader);
  if (host === "127.0.0.1" || host === "localhost") {
    return `http://${hostHeader}`;
  }

  const protoHeader = firstHeader(req?.headers?.["x-forwarded-proto"]).toLowerCase();
  const proto = protoHeader === "http" || protoHeader === "https" ? protoHeader : "https";
  if (host === "clairbudget.apps.grok.bot" || host.endsWith(".apps.grok.bot")) {
    return `${proto}://${hostHeader}`;
  }
  return PUBLIC_APP_URL;
}

function stripeClient() {
  const key = envSecret("STRIPE_SECRET_KEY");
  if (!key) {
    const error = new Error("stripe secret missing");
    error.code = "NO_STRIPE_SECRET";
    throw error;
  }
  return new Stripe(key);
}

export function sessionUserId(session) {
  return session?.metadata?.userId || session?.client_reference_id || "";
}

export function isPaidLifetimeSession(session, userId) {
  if (!session || session.payment_status !== "paid") return false;
  if (String(session.currency || "").toLowerCase() !== CHECKOUT_CURRENCY) return false;
  if (Number(session.amount_total) !== CHECKOUT_AMOUNT_CENTS) return false;
  if (userId && sessionUserId(session) !== userId) return false;
  return Boolean(sessionUserId(session));
}

export async function createCheckoutSession({ user, baseUrl }) {
  const stripe = stripeClient();
  return stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    client_reference_id: user.id,
    success_url: `${baseUrl}/acces.html?paiement=ok&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/acces.html?paiement=annule`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: CHECKOUT_CURRENCY,
          unit_amount: CHECKOUT_AMOUNT_CENTS,
          product_data: {
            name: CHECKOUT_PRODUCT_NAME,
            description: "Paiement unique de 25,00 €. Guides complets, modèles de lettres et tableau de bord personnel.",
          },
        },
      },
    ],
    metadata: { userId: user.id },
    managed_payments: { enabled: false },
  });
}

export async function retrieveCheckoutSession(sessionId) {
  const stripe = stripeClient();
  return stripe.checkout.sessions.retrieve(sessionId);
}

export function constructWebhookEvent(rawBody, signature) {
  const secret = envSecret("STRIPE_WEBHOOK_SECRET");
  if (!secret) {
    const error = new Error("webhook secret missing");
    error.code = "NO_WEBHOOK_SECRET";
    throw error;
  }
  return stripeClient().webhooks.constructEvent(rawBody, signature, secret);
}
