-- A code carries two facts: the plan name and the number of days. When they
-- disagree, the days are what the person actually gets, so both the code row and
-- the subscription it creates record the plan that matches those days:
-- 90 days is a quarterly plan, never a monthly one.

create or replace function public.plan_for_days(p_days integer)
returns text
language sql
immutable
as $$
  select case
    when p_days >= 300 then 'yearly'
    when p_days >= 60 then 'quarterly'
    else 'monthly'
  end;
$$;

-- Codes whose stored plan does not match their own duration.
update public.access_codes
set plan = public.plan_for_days(duration_days)
where plan is distinct from public.plan_for_days(duration_days);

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
  plan_for text;
  expires timestamptz;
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
  plan_for := public.plan_for_days(entry.duration_days);
  expires := base + make_interval(days => entry.duration_days);

  insert into public.subscriptions (user_id, plan, starts_at, expires_at, status, source)
  values (uid, plan_for, now(), expires, 'active', 'code');

  update public.access_codes set used_count = used_count + 1 where code = entry.code;

  select email into user_email from auth.users where id = uid;
  insert into public.code_redemptions (code, user_id, email) values (entry.code, uid, user_email);

  return jsonb_build_object('ok', true, 'plan', plan_for, 'expiresAt', expires);
end;
$$;

grant execute on function public.plan_for_days(integer) to anon, authenticated;

-- Existing subscriptions whose plan does not match the time they actually cover.
update public.subscriptions s
set plan = public.plan_for_days(
  greatest(1, (s.expires_at::date - s.starts_at::date))
)
where s.status = 'active'
  and s.expires_at > now()
  and s.plan is distinct from public.plan_for_days(
    greatest(1, (s.expires_at::date - s.starts_at::date))
  );
