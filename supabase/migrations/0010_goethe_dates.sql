-- Last successful read of the Goethe-Institut exam dates for Egypt, refreshed by
-- the daily cron at /api/goethe/refresh. One row, id = 1.
create table if not exists public.goethe_dates (
  id int primary key,
  payload jsonb not null,
  fetched_at timestamptz not null,
  source_ok boolean not null default true,
  note text
);

alter table public.goethe_dates enable row level security;

drop policy if exists "goethe_dates read" on public.goethe_dates;
create policy "goethe_dates read" on public.goethe_dates for select using (true);

drop policy if exists "goethe_dates write" on public.goethe_dates;
create policy "goethe_dates write" on public.goethe_dates for insert with check (true);

drop policy if exists "goethe_dates update" on public.goethe_dates;
create policy "goethe_dates update" on public.goethe_dates for update using (true) with check (true);
