import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis;

const SITE_FEEDBACK_SCHEMA = `
create table if not exists site_feedback (
  id text primary key,
  created_at timestamptz not null default now(),
  page_path text,
  pseudo text,
  liked text,
  disliked_or_idea text,
  disliked text,
  improvement_ideas text,
  value_for_money text,
  user_id text
);
alter table site_feedback add column if not exists disliked text;
alter table site_feedback add column if not exists improvement_ideas text;
create index if not exists site_feedback_created_at_idx on site_feedback (created_at desc);
`;

const MEAL_HABIT_PLANS_SCHEMA = `
create table if not exists meal_habit_plans (
  user_id text primary key references users(id),
  goal text not null,
  breakfast text not null default '',
  lunch text not null default '',
  snacks text not null default '',
  dinner text not null default '',
  tags text not null default '[]',
  exclusions text not null default '',
  plan_json text not null,
  updated_at timestamptz not null default now()
);
`;

async function ensureSchema(cacheKey, schema) {
  cache[cacheKey] ??= (async () => {
    if (databaseUrl !== "") {
      cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
      await cache.dbPool.query(schema);
      return;
    }
    const building =
      process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
    if (published && !building) {
      throw new Error("DATABASE_URL is not set");
    }
    cache.dbLocal ??= startLocal().catch((error) => {
      cache.dbLocal = undefined;
      throw error;
    });
    await (await cache.dbLocal).exec(schema);
  })().catch((error) => {
    cache[cacheKey] = undefined;
    throw error;
  });
  await cache[cacheKey];
}

async function ensureSiteFeedbackTable() {
  await ensureSchema("siteFeedbackReady", SITE_FEEDBACK_SCHEMA);
}

async function ensureMealHabitPlansTable() {
  await ensureSchema("mealHabitPlansReady", MEAL_HABIT_PLANS_SCHEMA);
}

export async function sql(text, params = []) {
  if (/\bsite_feedback\b/i.test(text)) await ensureSiteFeedbackTable();
  if (/\bmeal_habit_plans\b/i.test(text)) await ensureMealHabitPlansTable();
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows;
  }
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set");
  }
  cache.dbLocal ??= startLocal().catch((error) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query(text, params)).rows;
}

async function startLocal() {
  const production = process.env.NODE_ENV === "production";
  const db = new PGlite(production ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set((await db.query("select name from schema_migrations")).rows.map((row) => row.name));
    const files = (await readdir("migrations").catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files.filter((name) => !done.has(name))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
