-- Anonymous daily usage, counted on the server against a device cookie instead
-- of the browser's local storage. No email, no sign-in: the device gets an
-- opaque id, and the counter lives here so clearing site data does not reset it.
create table if not exists public.device_usage (
  device_id text not null,
  day date not null,
  kind text not null,
  used int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (device_id, day, kind)
);

alter table public.device_usage enable row level security;

-- No direct table access for the browser; everything goes through the function.
drop policy if exists "device_usage none" on public.device_usage;

create or replace function public.consume_device_usage(p_device text, p_kind text, p_limit int)
returns table(allowed boolean, used int, cap int)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_day date := (now() at time zone 'Africa/Cairo')::date;
  v_used int;
begin
  if p_device is null or length(p_device) < 8 or length(p_device) > 64 then
    return query select true, 0, p_limit;
    return;
  end if;
  insert into public.device_usage (device_id, day, kind, used)
  values (p_device, v_day, p_kind, 1)
  on conflict (device_id, day, kind) do update
    set used = public.device_usage.used + 1,
        updated_at = now()
  returning public.device_usage.used into v_used;
  return query select (v_used <= p_limit), v_used, p_limit;
end;
$$;

grant execute on function public.consume_device_usage(text, text, int) to anon, authenticated;

-- Old rows are noise after a week.
create index if not exists device_usage_day_idx on public.device_usage (day);
