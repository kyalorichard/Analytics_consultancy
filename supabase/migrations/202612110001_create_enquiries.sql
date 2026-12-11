-- Private enquiry storage and atomic per-IP rate limiting.
create extension if not exists pgcrypto;
create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(),
 name text not null, email text not null, organisation text, service text not null, message text not null,
 ip_hash text not null, status text not null default 'new' check (status in ('new','in_progress','closed')),
 created_at timestamptz not null default now()
);
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_ip_created_at_idx on public.enquiries (ip_hash, created_at desc);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant all on public.enquiries to service_role;
create or replace function public.create_enquiry(p_name text,p_email text,p_organisation text,p_service text,p_message text,p_ip_hash text) returns uuid
language plpgsql security definer set search_path=public as $$
declare recent_count integer; new_id uuid;
begin
 perform pg_advisory_xact_lock(hashtext(p_ip_hash));
 select count(*) into recent_count from public.enquiries where ip_hash=p_ip_hash and created_at>now()-interval '15 minutes';
 if recent_count>=5 then raise exception using errcode='P0001',message='RATE_LIMITED'; end if;
 insert into public.enquiries(name,email,organisation,service,message,ip_hash) values(p_name,p_email,p_organisation,p_service,p_message,p_ip_hash) returning id into new_id;
 return new_id;
end; $$;
revoke all on function public.create_enquiry(text,text,text,text,text,text) from public,anon,authenticated;
grant execute on function public.create_enquiry(text,text,text,text,text,text) to service_role;