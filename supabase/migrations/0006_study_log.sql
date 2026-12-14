-- What a student actually did, day by day: a finished plan task, a grammar node
-- drilled on the map. The results table keeps graded attempts; this keeps the
-- study trail the first-week path reads back. One row per item per day, so a
-- repeat on the same day never counts twice.

create table if not exists public.study_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null,
  ref text not null,
  day date not null,
  score integer,
  max_score integer,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref, day)
);

create index if not exists study_log_user_day_idx on public.study_log (user_id, day desc);

alter table public.study_log enable row level security;

drop policy if exists study_log_own on public.study_log;
create policy study_log_own on public.study_log
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
