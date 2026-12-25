create table if not exists ad_inquiries (
  id text primary key,
  name text not null,
  email text not null,
  format text not null,
  budget text not null,
  message text not null,
  created_at timestamptz not null default now()
);
