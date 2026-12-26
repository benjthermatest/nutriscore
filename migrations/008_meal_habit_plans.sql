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
