create table if not exists site_feedback (
  id text primary key,
  created_at timestamptz not null default now(),
  page_path text,
  pseudo text,
  liked text,
  disliked_or_idea text,
  value_for_money text,
  user_id text
);

create index if not exists site_feedback_created_at_idx on site_feedback (created_at desc);
