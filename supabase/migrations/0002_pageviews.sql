-- Page views: one row per visit. Any visitor may add a row; only the author
-- account may read them. No personal data is stored, only the path, a random
-- per-tab label and the time.
create table if not exists public.pageviews (
  id bigint generated always as identity primary key,
  path text not null,
  session text,
  ts timestamptz not null default now()
);

create index if not exists pageviews_ts on public.pageviews (ts desc);

alter table public.pageviews enable row level security;

drop policy if exists pageviews_insert_any on public.pageviews;
create policy pageviews_insert_any on public.pageviews
  for insert to anon, authenticated
  with check (true);

drop policy if exists pageviews_read_authors on public.pageviews;
create policy pageviews_read_authors on public.pageviews
  for select to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );
