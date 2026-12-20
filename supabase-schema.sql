create table if not exists public.app_state (
  id text primary key check (id = 'main'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;
-- The app accesses this table only through its Vercel API using the service role key.
