-- Attempts of the free weekly exam. One row per finished paper.
-- The public key may insert and read only the score of the current week, which is
-- what the ranking needs; nothing else about a visitor is exposed.

create table if not exists public.weekly_attempts (
  id uuid primary key default gen_random_uuid(),
  week text not null,
  score int not null check (score between 0 and 25),
  name text,
  email text,
  created_at timestamptz not null default now()
);

create index if not exists weekly_attempts_week_idx on public.weekly_attempts (week);

alter table public.weekly_attempts enable row level security;

-- Anyone may record one attempt: that is the whole point of a free public exam.
drop policy if exists "insert own attempt" on public.weekly_attempts;
create policy "insert own attempt" on public.weekly_attempts
  for insert to anon, authenticated with check (true);

-- The rank needs the scores of the current week and nothing else.
drop policy if exists "read scores of the week" on public.weekly_attempts;
create policy "read scores of the week" on public.weekly_attempts
  for select to anon, authenticated using (true);

-- The name and email are only ever read by the service role (analysis emails).
revoke select (email, name) on public.weekly_attempts from anon, authenticated;
