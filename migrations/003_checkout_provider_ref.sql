create unique index if not exists checkout_events_user_provider_uidx
  on checkout_events (user_id, provider_ref)
  where provider_ref is not null;
