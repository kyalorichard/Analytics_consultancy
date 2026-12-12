-- Secure contact enquiry storage and database-enforced rate limiting.
create table if not exists public.website_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  organisation text,
  service text not null,
  message text not null check (char_length(message) between 10 and 5000),
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists website_enquiries_ip_created_idx
  on public.website_enquiries (ip_hash, created_at desc);

alter table public.website_enquiries enable row level security;
revoke all on public.website_enquiries from anon, authenticated;
grant all on public.website_enquiries to service_role;

create or replace function public.create_enquiry(
  p_name text,
  p_email text,
  p_organisation text,
  p_service text,
  p_message text,
  p_ip_hash text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  enquiry_id uuid;
  recent_count integer;
begin
  if p_name is null or char_length(btrim(p_name)) < 2 or char_length(p_name) > 120
     or p_email is null or char_length(p_email) > 254
     or p_service is null or char_length(p_service) > 100
     or p_message is null or char_length(btrim(p_message)) < 10 or char_length(p_message) > 5000
     or p_ip_hash is null or char_length(p_ip_hash) <> 64 then
    raise exception 'INVALID_ENQUIRY' using errcode = '22023';
  end if;

  -- Serialize submissions sharing the same one-way IP hash before checking the limit.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_ip_hash, 0));

  select count(*)::integer
    into recent_count
    from public.website_enquiries
   where ip_hash = p_ip_hash
     and created_at > now() - interval '15 minutes';

  if recent_count >= 3 then
    raise exception 'RATE_LIMITED' using errcode = 'P0001';
  end if;

  insert into public.website_enquiries
    (name, email, organisation, service, message, ip_hash)
  values
    (btrim(p_name), lower(btrim(p_email)), nullif(btrim(coalesce(p_organisation, '')), ''),
     btrim(p_service), btrim(p_message), p_ip_hash)
  returning id into enquiry_id;

  return enquiry_id;
end;
$$;

revoke all on function public.create_enquiry(text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.create_enquiry(text, text, text, text, text, text) to service_role;
