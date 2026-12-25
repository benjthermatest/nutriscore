alter table users add column if not exists has_paid boolean not null default false;
alter table users add column if not exists paid_at timestamptz;
alter table users add column if not exists stripe_session_id text;
