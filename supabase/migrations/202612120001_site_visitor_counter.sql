-- Cumulative website page-view counter for RK Analytics Consultancy.
create table if not exists public.site_metrics (
  metric_key text primary key,
  total_visits bigint not null default 0 check (total_visits >= 0),
  updated_at timestamptz not null default now()
);

insert into public.site_metrics (metric_key, total_visits)
values ('total_visits', 0)
on conflict (metric_key) do nothing;

alter table public.site_metrics enable row level security;
revoke all on public.site_metrics from anon, authenticated;
grant all on public.site_metrics to service_role;

create or replace function public.increment_site_visits()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated_total bigint;
begin
  insert into public.site_metrics (metric_key, total_visits, updated_at)
  values ('total_visits', 1, now())
  on conflict (metric_key)
  do update set
    total_visits = public.site_metrics.total_visits + 1,
    updated_at = now()
  returning total_visits into updated_total;

  return updated_total;
end;
$$;

revoke all on function public.increment_site_visits() from public, anon, authenticated;
grant execute on function public.increment_site_visits() to service_role;
