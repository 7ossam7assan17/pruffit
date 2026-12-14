-- Audio usage counters and a short-line cache. Every generated sentence costs
-- provider quota, so repeats are served from here instead of being paid twice.
create table if not exists public.tts_events (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('ok', 'cached', 'fail', 'quota')),
  ts timestamptz not null default now()
);

create index if not exists tts_events_ts on public.tts_events (ts desc);

alter table public.tts_events enable row level security;

drop policy if exists tts_events_insert_any on public.tts_events;
create policy tts_events_insert_any on public.tts_events
  for insert to anon, authenticated
  with check (true);

drop policy if exists tts_events_read_authors on public.tts_events;
create policy tts_events_read_authors on public.tts_events
  for select to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

create table if not exists public.tts_cache (
  hash text primary key,
  text_len int not null,
  audio_b64 text not null,
  created_at timestamptz not null default now()
);

alter table public.tts_cache enable row level security;

drop policy if exists tts_cache_write_any on public.tts_cache;
create policy tts_cache_write_any on public.tts_cache
  for insert to anon, authenticated
  with check (true);

drop policy if exists tts_cache_read_any on public.tts_cache;
create policy tts_cache_read_any on public.tts_cache
  for select to anon, authenticated
  using (true);
