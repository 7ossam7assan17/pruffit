-- Who redeemed which code, and read access for the author account so the panel
-- can show a real list of codes with their usage.

create table if not exists public.code_redemptions (
  id bigint generated always as identity primary key,
  code text not null references public.access_codes (code) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  email text,
  redeemed_at timestamptz not null default now()
);

alter table public.code_redemptions enable row level security;

drop policy if exists codes_read_authors on public.access_codes;
create policy codes_read_authors on public.access_codes
  for select to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

drop policy if exists redemptions_read_authors on public.code_redemptions;
create policy redemptions_read_authors on public.code_redemptions
  for select to authenticated
  using (
    exists (
      select 1 from public.authors a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

create or replace function public.redeem_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  entry public.access_codes%rowtype;
  base timestamptz;
  user_email text;
begin
  if uid is null then
    return jsonb_build_object('ok', false, 'reason', 'signed_out');
  end if;

  select * into entry
  from public.access_codes c
  where upper(c.code) = upper(btrim(p_code))
  for update;

  if entry.code is null then
    return jsonb_build_object('ok', false, 'reason', 'not_found');
  end if;
  if entry.expires_at is not null and entry.expires_at < now() then
    return jsonb_build_object('ok', false, 'reason', 'code_expired');
  end if;
  if entry.used_count >= entry.max_uses then
    return jsonb_build_object('ok', false, 'reason', 'code_used');
  end if;

  select max(s.expires_at) into base
  from public.subscriptions s
  where s.user_id = uid and s.status = 'active' and s.expires_at > now();

  base := coalesce(base, now());

  insert into public.subscriptions (user_id, plan, starts_at, expires_at, status, source)
  values (uid, entry.plan, now(), base + make_interval(days => entry.duration_days), 'active', 'code');

  update public.access_codes set used_count = used_count + 1 where code = entry.code;

  select email into user_email from auth.users where id = uid;
  insert into public.code_redemptions (code, user_id, email) values (entry.code, uid, user_email);

  return jsonb_build_object('ok', true, 'plan', entry.plan, 'expiresAt', base + make_interval(days => entry.duration_days));
end;
$$;
