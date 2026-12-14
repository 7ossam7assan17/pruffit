-- Authoring: exercises live in the database. Anyone reads published rows,
-- only the allowlisted author account writes. The allowlist is a table, so it
-- grows with a row, not a deploy.
create table if not exists public.authors (
  email text primary key,
  note text,
  added_at timestamptz not null default now()
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  level text not null check (level in ('A1','A2','B1','B2')),
  section text not null check (section in ('lesen','hoeren','schreiben','sprechen')),
  part integer not null default 0,
  title text not null,
  payload jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  position integer not null default 0,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists exercises_public_read
  on public.exercises (level, section, part, position) where published;

alter table public.authors enable row level security;
alter table public.exercises enable row level security;

drop policy if exists authors_read_self on public.authors;
create policy authors_read_self on public.authors
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists exercises_read on public.exercises;
create policy exercises_read on public.exercises
  for select to anon, authenticated
  using (
    published
    or exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

drop policy if exists exercises_write on public.exercises;
create policy exercises_write on public.exercises
  for all to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  )
  with check (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists exercises_touch on public.exercises;
create trigger exercises_touch before update on public.exercises
  for each row execute function public.touch_updated_at();

insert into public.authors (email, note)
values ('hossam.h.abdullah@gmail.com', 'owner')
on conflict (email) do nothing;
