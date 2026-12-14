-- Subscriptions, access codes and the daily free limits. All writes go through
-- SECURITY DEFINER functions so the browser never gets a writable table, and
-- the rules are enforced in one place the client cannot skip.

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('monthly', 'quarterly', 'yearly')),
  starts_at timestamptz not null default now(),
  expires_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'expired', 'canceled')),
  source text not null default 'code',
  created_at timestamptz not null default now()
);

create index if not exists subscriptions_user_idx on public.subscriptions (user_id, expires_at desc);

create table if not exists public.access_codes (
  code text primary key,
  plan text not null check (plan in ('monthly', 'quarterly', 'yearly')),
  duration_days integer not null,
  max_uses integer not null default 1,
  used_count integer not null default 0,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  created_by text
);

create table if not exists public.usage_daily (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  kind text not null,
  count integer not null default 0,
  primary key (user_id, day, kind)
);

alter table public.subscriptions enable row level security;
alter table public.access_codes enable row level security;
alter table public.usage_daily enable row level security;

drop policy if exists subscriptions_read_own on public.subscriptions;
create policy subscriptions_read_own on public.subscriptions
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists usage_read_own on public.usage_daily;
create policy usage_read_own on public.usage_daily
  for select to authenticated
  using (user_id = auth.uid());

-- The active plan of the calling user, or 'free'.
create or replace function public.my_plan()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select s.plan
      from public.subscriptions s
      where s.user_id = auth.uid()
        and s.status = 'active'
        and s.expires_at > now()
      order by s.expires_at desc
      limit 1
    ),
    'free'
  );
$$;

-- What the calling user may still do today, and why not.
create or replace function public.my_access()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  plan text;
  expires timestamptz;
  result jsonb;
begin
  if uid is null then
    return jsonb_build_object('signedIn', false, 'plan', 'free', 'limits', jsonb_build_object('lesen', 1, 'hoeren', 1, 'schreiben', 1, 'fullExam', 0));
  end if;

  select s.plan, s.expires_at into plan, expires
  from public.subscriptions s
  where s.user_id = uid and s.status = 'active' and s.expires_at > now()
  order by s.expires_at desc
  limit 1;

  if plan is null then
    select jsonb_object_agg(u.kind, u.count)
      into result
    from public.usage_daily u
    where u.user_id = uid and u.day = current_date;

    return jsonb_build_object(
      'signedIn', true,
      'plan', 'free',
      'limits', jsonb_build_object('lesen', 1, 'hoeren', 1, 'schreiben', 1, 'fullExam', 0),
      'used', coalesce(result, '{}'::jsonb)
    );
  end if;

  return jsonb_build_object(
    'signedIn', true,
    'plan', plan,
    'expiresAt', expires,
    'limits', jsonb_build_object('lesen', 999, 'hoeren', 999, 'schreiben', 999, 'fullExam', 999),
    'used', '{}'::jsonb
  );
end;
$$;

-- Count one use of a feature. Returns whether it is allowed.
create or replace function public.consume_usage(p_kind text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  plan text;
  allowed integer;
  used integer;
begin
  if uid is null then
    return jsonb_build_object('allowed', false, 'reason', 'signed_out', 'limit', 0, 'used', 0);
  end if;

  select public.my_plan() into plan;

  if plan <> 'free' then
    return jsonb_build_object('allowed', true, 'plan', plan, 'limit', null, 'used', null);
  end if;

  allowed := case p_kind
    when 'lesen' then 1
    when 'hoeren' then 1
    when 'schreiben' then 1
    when 'fullExam' then 0
    else 0
  end;

  if allowed = 0 then
    return jsonb_build_object('allowed', false, 'reason', 'plan_required', 'limit', 0, 'used', 0);
  end if;

  insert into public.usage_daily (user_id, day, kind, count)
  values (uid, current_date, p_kind, 1)
  on conflict (user_id, day, kind) do update set count = public.usage_daily.count + 1
  returning count into used;

  return jsonb_build_object('allowed', used <= allowed, 'reason', case when used <= allowed then null else 'daily_limit' end, 'limit', allowed, 'used', used);
end;
$$;

-- Redeem an access code: creates or extends the subscription of the caller.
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

  return jsonb_build_object('ok', true, 'plan', entry.plan, 'expiresAt', base + make_interval(days => entry.duration_days));
end;
$$;

-- Only an author may create codes. The generator returns the new codes so the
-- panel can show them once.
create or replace function public.create_access_codes(p_plan text, p_count integer, p_duration_days integer, p_max_uses integer default 1)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  is_author boolean;
  created text[] := '{}';
  new_code text;
  i integer;
begin
  select exists (
    select 1 from public.authors a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  ) into is_author;

  if not is_author then
    return jsonb_build_object('ok', false, 'reason', 'not_author');
  end if;
  if p_plan not in ('monthly', 'quarterly', 'yearly') then
    return jsonb_build_object('ok', false, 'reason', 'bad_plan');
  end if;
  if p_count < 1 or p_count > 100 then
    return jsonb_build_object('ok', false, 'reason', 'bad_count');
  end if;

  for i in 1..p_count loop
    new_code := 'PF-' || upper(substr(md5(random()::text), 1, 4)) || '-' || upper(substr(md5(random()::text), 1, 4));
    insert into public.access_codes (code, plan, duration_days, max_uses, created_by)
    values (new_code, p_plan, p_duration_days, greatest(p_max_uses, 1), auth.jwt() ->> 'email')
    on conflict (code) do nothing;
    created := array_append(created, new_code);
  end loop;

  return jsonb_build_object('ok', true, 'codes', to_jsonb(created));
end;
$$;

grant execute on function public.my_plan() to anon, authenticated;
grant execute on function public.my_access() to anon, authenticated;
grant execute on function public.consume_usage(text) to anon, authenticated;
grant execute on function public.redeem_code(text) to anon, authenticated;
grant execute on function public.create_access_codes(text, integer, integer, integer) to authenticated;
