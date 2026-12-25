create table if not exists fitness_tests (
  id text primary key,
  user_id text not null references users(id),
  logged_on date not null,
  push_variant text not null,
  push_reps integer not null,
  plank_sec integer not null,
  chair_sec integer not null,
  cardio_type text not null,
  cardio_value numeric not null,
  mobility integer not null,
  force_level text not null,
  cardio_level text not null,
  mobility_level text not null,
  overall text not null,
  unique (user_id, logged_on)
);

create index if not exists fitness_tests_user_id_idx on fitness_tests (user_id);
