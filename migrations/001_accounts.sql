create table if not exists users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id text not null references users(id),
  expires_at timestamptz not null
);

create table if not exists profiles (
  user_id text primary key references users(id),
  display_name text,
  age integer,
  sex text,
  height_cm numeric,
  weight_kg numeric,
  goal_weight_kg numeric,
  goal text,
  activity text,
  diet text,
  equipment text,
  sessions_per_week integer,
  updated_at timestamptz not null default now()
);

create table if not exists weight_logs (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  weight_kg numeric not null,
  unique (user_id, logged_on)
);

create table if not exists session_logs (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  title text not null,
  minutes integer,
  note text
);

create index if not exists sessions_user_id_idx on sessions (user_id);
create index if not exists weight_logs_user_id_idx on weight_logs (user_id);
create index if not exists session_logs_user_id_idx on session_logs (user_id);
