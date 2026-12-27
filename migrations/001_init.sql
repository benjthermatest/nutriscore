create table if not exists app_settings (
  key text primary key,
  value text not null
);

create table if not exists users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  country text,
  situation text,
  goal text,
  lifetime_access boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on sessions (user_id);

create table if not exists budget_lines (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  month text not null,
  category text not null,
  label text not null,
  amount_cents integer not null,
  created_at timestamptz not null default now()
);

create index if not exists budget_lines_user_month_idx on budget_lines (user_id, month);

create table if not exists subscriptions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  name text not null,
  amount_cents integer not null,
  period text not null,
  created_at timestamptz not null default now()
);

create index if not exists subscriptions_user_id_idx on subscriptions (user_id);

create table if not exists savings_goals (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  name text not null,
  target_cents integer not null,
  current_cents integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists savings_goals_user_id_idx on savings_goals (user_id);

create table if not exists tax_checks (
  user_id text not null references users(id) on delete cascade,
  country text not null,
  item_key text not null,
  checked boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, country, item_key)
);

create table if not exists checkout_events (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  provider_ref text,
  status text not null,
  created_at timestamptz not null default now()
);
