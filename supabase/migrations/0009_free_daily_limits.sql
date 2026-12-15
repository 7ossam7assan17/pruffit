-- Free daily allowances set by the owner on 15 Dec 2026:
-- dictionary 20 searches, word cards 2 topics, listening 2 texts, grader 3
-- corrections, reading/grammar/sentence building open, full exam paid only.
-- Signed-in users are counted here; anonymous visitors are counted on the device.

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
  free_limits jsonb := jsonb_build_object(
    'woerterbuch', 20, 'wortbilder', 2, 'hoeren', 2, 'schreiben', 3,
    'lesen', 999, 'fullExam', 0
  );
begin
  if uid is null then
    return jsonb_build_object('signedIn', false, 'plan', 'free', 'limits', free_limits);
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
      'limits', free_limits,
      'used', coalesce(result, '{}'::jsonb)
    );
  end if;

  return jsonb_build_object(
    'signedIn', true,
    'plan', plan,
    'expiresAt', expires,
    'limits', jsonb_build_object(
      'woerterbuch', 999, 'wortbilder', 999, 'hoeren', 999, 'schreiben', 999,
      'lesen', 999, 'fullExam', 999
    ),
    'used', '{}'::jsonb
  );
end;
$$;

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
    when 'woerterbuch' then 20
    when 'wortbilder' then 2
    when 'hoeren' then 2
    when 'schreiben' then 3
    when 'lesen' then 999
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

grant execute on function public.my_access() to anon, authenticated;
grant execute on function public.consume_usage(text) to anon, authenticated;
