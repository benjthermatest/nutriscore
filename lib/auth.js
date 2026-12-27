import crypto from "node:crypto";
import { sql } from "./db.js";

const SESSION_COOKIE = "cb_session";
const SESSION_DAYS = 30;
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LEN = 64;

const attempts = new Map();

export function normalizeEmail(email) {
  return String(email ?? "").trim().toLowerCase();
}

export function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 180;
}

export function validPassword(password) {
  return typeof password === "string" && password.length >= 8 && password.length <= 200;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, KEY_LEN, { N: SCRYPT_N, r: SCRYPT_R, p: SCRYPT_P });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export function verifyPassword(password, stored) {
  try {
    const [scheme, n, r, p, saltB64, hashB64] = String(stored).split("$");
    if (scheme !== "scrypt") return false;
    const salt = Buffer.from(saltB64, "base64");
    const expected = Buffer.from(hashB64, "base64");
    const actual = crypto.scryptSync(password, salt, expected.length, {
      N: Number(n),
      r: Number(r),
      p: Number(p),
    });
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function parseCookies(header) {
  const out = {};
  for (const part of String(header ?? "").split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(value);
  }
  return out;
}

export function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim();
  return forwarded || req.socket?.remoteAddress || "unknown";
}

export function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  const row = attempts.get(key);
  if (!row || now > row.reset) {
    attempts.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  row.count += 1;
  return row.count <= limit;
}

export function sameOriginWrite(req) {
  const site = req.headers["sec-fetch-site"];
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = req.headers.origin;
  if (!origin || origin === "null") return false;
  try {
    const originHost = new URL(origin).host;
    const host = req.headers.host;
    return Boolean(host) && originHost === host;
  } catch {
    return false;
  }
}

export async function createSession(res, userId, secure) {
  const id = crypto.randomUUID();
  const token = crypto.randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql(
    "insert into sessions (id, user_id, token_hash, expires_at) values ($1, $2, $3, $4)",
    [id, userId, hashToken(token), expires.toISOString()],
  );
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(`${id}.${token}`)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_DAYS * 24 * 60 * 60}`,
  ];
  if (secure) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

export async function clearSession(req, res, secure) {
  const raw = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  const id = raw?.split(".")[0];
  if (id) await sql("delete from sessions where id = $1", [id]);
  const parts = [`${SESSION_COOKIE}=`, "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"];
  if (secure) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

export async function currentUser(req) {
  const raw = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (!raw || !raw.includes(".")) return null;
  const [id, token] = raw.split(".");
  if (!id || !token) return null;
  const rows = await sql(
    `select u.id, u.email, u.country, u.situation, u.goal, u.lifetime_access, s.expires_at
     from sessions s
     join users u on u.id = s.user_id
     where s.id = $1 and s.token_hash = $2`,
    [id, hashToken(token)],
  );
  const row = rows[0];
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    await sql("delete from sessions where id = $1", [id]);
    return null;
  }
  return {
    id: row.id,
    email: row.email,
    country: row.country,
    situation: row.situation,
    goal: row.goal,
    lifetimeAccess: Boolean(row.lifetime_access),
  };
}

export function publicUser(user) {
  if (!user) return null;
  return {
    email: user.email,
    country: user.country,
    situation: user.situation,
    goal: user.goal,
    lifetimeAccess: user.lifetimeAccess,
  };
}

export function cookieSecure(req) {
  if (process.env.NODE_ENV === "production") return true;
  return req.headers["x-forwarded-proto"] === "https";
}
