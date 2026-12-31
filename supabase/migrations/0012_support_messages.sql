-- Support: a student who gets stuck can write from inside the platform, with an
-- optional screenshot, and the author reads it in /panel. Any visitor may add a
-- message; only the author account may read or change one. The screenshot is a
-- downscaled picture kept in the row itself, so there is no storage bucket and
-- no outside service to pay for.
create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  contact text not null check (char_length(contact) between 5 and 120),
  body text not null check (char_length(body) between 5 and 4000),
  shot text check (shot is null or char_length(shot) <= 2000000),
  page text,
  device text,
  email text,
  status text not null default 'new' check (status in ('new', 'replied')),
  created_at timestamptz not null default now(),
  replied_at timestamptz
);

create index if not exists support_messages_created on public.support_messages (created_at desc);

alter table public.support_messages enable row level security;

-- Anyone may write a new message, and only as a new one: a visitor cannot hand
-- himself a "replied" row or a past date.
drop policy if exists support_messages_insert_any on public.support_messages;
create policy support_messages_insert_any on public.support_messages
  for insert to anon, authenticated
  with check (status = 'new' and replied_at is null);

drop policy if exists support_messages_read_authors on public.support_messages;
create policy support_messages_read_authors on public.support_messages
  for select to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

drop policy if exists support_messages_update_authors on public.support_messages;
create policy support_messages_update_authors on public.support_messages
  for update to authenticated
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

-- One phone left open on the form must not fill the table: five messages a day
-- from the same device, and the sixth is refused.
create or replace function public.support_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.device is not null and char_length(new.device) >= 8 then
    if (
      select count(*) from public.support_messages m
      where m.device = new.device and m.created_at > now() - interval '1 day'
    ) >= 5 then
      raise exception 'support_rate_limited';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists support_messages_rate on public.support_messages;
create trigger support_messages_rate before insert on public.support_messages
  for each row execute function public.support_rate_limit();

grant select, insert on public.support_messages to anon, authenticated;
grant update on public.support_messages to authenticated;
