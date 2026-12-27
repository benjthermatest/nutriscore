create table if not exists feedback_entries (
  id text primary key,
  created_at timestamptz not null default now(),
  page_path text not null,
  pseudo text,
  liked text,
  disliked_or_idea text not null,
  value_for_money text
);

create index if not exists feedback_entries_created_at_idx
  on feedback_entries (created_at desc);
