create table if not exists yoga_profiles (
  user_id text primary key references users(id),
  yoga_goal text,
  yoga_level text,
  yoga_body text,
  sensitive text,
  minutes integer,
  updated_at timestamptz not null default now()
);

create table if not exists yoga_logs (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  title text not null,
  minutes integer,
  feeling integer,
  note text
);

create index if not exists yoga_logs_user_id_idx on yoga_logs (user_id);
