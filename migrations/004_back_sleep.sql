create table if not exists mobility_logs (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  pain integer not null,
  mobility integer not null,
  zone text not null,
  note text
);

create table if not exists sleep_logs (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  bedtime text not null,
  wake_time text not null,
  hours numeric not null,
  quality integer not null,
  note text,
  unique (user_id, logged_on)
);

create index if not exists mobility_logs_user_id_idx on mobility_logs (user_id);
create index if not exists sleep_logs_user_id_idx on sleep_logs (user_id);
