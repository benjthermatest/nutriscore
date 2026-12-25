import { createHmac, timingSafeEqual } from "node:crypto";

export function stripeKey() {
  return process.env.STRIPE_SECRET_KEY?.trim() ?? "";
}

export function webhookSecret() {
  return process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
}

export function appBase(request) {
  const configured = process.env.APP_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  const origin = request.headers.get("origin");
  if (origin && origin !== "null") return origin.replace(/\/$/, "");
  return new URL(request.url).origin;
}

async function stripeForm(path, params) {
  const body = new URLSearchParams(params);
  const response = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${stripeKey()}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body,
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error("stripe");
    error.status = 502;
    throw error;
  }
  return data;
}

export async function createCheckout(userId, request) {
  return stripeForm("checkout/sessions", {
    mode: "payment",
    success_url: `${appBase(request)}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appBase(request)}/paiement/annule`,
    client_reference_id: userId,
    "metadata[user_id]": userId,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": "2000",
    "line_items[0][price_data][product_data][name]": "NutriSport — 20 € qu'une seule fois — accès à vie (guides + espace coach personnel)",
    "managed_payments[enabled]": "false",
  });
}

export async function retrieveSession(sessionId) {
  const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
    headers: { authorization: `Bearer ${stripeKey()}` },
  });
  const data = await response.json();
  if (!response.ok) return null;
  return data;
}

export function sessionPaidFor(session, userId) {
  if (!session || session.payment_status !== "paid") return false;
  if (session.mode !== "payment") return false;
  if (session.currency !== "eur" || session.amount_total !== 2000) return false;
  const owner = session.client_reference_id || session.metadata?.user_id;
  return owner === userId;
}

export function verifyWebhook(payload, header, secret) {
  if (!header || !secret) return false;
  const items = header.split(",").map((part) => part.trim().split("="));
  const timestamp = items.find(([key]) => key === "t")?.[1];
  const signatures = items.filter(([key]) => key === "v1").map(([, value]) => value);
  if (!timestamp || !signatures.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return signatures.some((signature) => {
    const actual = Buffer.from(signature, "hex");
    return actual.length === expectedBuf.length && timingSafeEqual(actual, expectedBuf);
  });
}
