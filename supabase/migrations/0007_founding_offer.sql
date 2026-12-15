BEGIN;

-- This ledger records confirmed founder prices, not payments. A slot is never
-- counted twice, and it stays used if the student later closes their account.
create table if not exists public.founding_offer_accounts (
  account_id uuid primary key,
  assigned_at timestamptz not null default now()
);
alter table public.founding_offer_accounts enable row level security;
revoke all on public.founding_offer_accounts from public, anon, authenticated;

create or replace function public.founding_offer_count()
returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::integer from public.founding_offer_accounts;
$$;
revoke all on function public.founding_offer_count() from public;
grant execute on function public.founding_offer_count() to anon, authenticated;

create or replace function public.record_founding_offer(p_email text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  target_id uuid;
  assigned integer;
begin
  if auth.uid() is null or not exists (
    select 1 from public.authors where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  ) then
    return jsonb_build_object('status', 'forbidden');
  end if;
  select id into target_id from auth.users where lower(email) = lower(btrim(p_email));
  if target_id is null then
    return jsonb_build_object('status', 'no_account');
  end if;
  -- Serialize assignments so two authors cannot both take the last spot.
  perform pg_advisory_xact_lock(19474029);
  select public.founding_offer_count() into assigned;
  if exists (select 1 from public.founding_offer_accounts where account_id = target_id) then
    return jsonb_build_object('status', 'already_assigned', 'count', assigned);
  end if;
  -- This backstop mirrors the published first-100 rule; transfers have no API.
  if assigned >= 100 then
    return jsonb_build_object('status', 'full', 'count', assigned);
  end if;
  insert into public.founding_offer_accounts (account_id) values (target_id);
  return jsonb_build_object('status', 'assigned', 'count', assigned + 1);
end;
$$;
revoke all on function public.record_founding_offer(text) from public, anon;
grant execute on function public.record_founding_offer(text) to authenticated;

COMMIT;
