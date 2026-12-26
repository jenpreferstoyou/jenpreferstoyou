-- Bind owner database privileges to one explicit Auth UUID, not merely a role claim.
create schema if not exists private;
create table if not exists private.owner_accounts (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
revoke all on schema private from public, anon, authenticated;
revoke all on table private.owner_accounts from public, anon, authenticated;

create or replace function public.is_site_owner()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, private, auth
as $$
  select auth.uid() is not null
    and auth.uid() = (select user_id from private.owner_accounts where singleton = true)
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner';
$$;
revoke all on function public.is_site_owner() from public, anon;
grant execute on function public.is_site_owner() to authenticated;

drop policy if exists "Owner manages publications" on public.publications;
create policy "Owner manages publications" on public.publications
for all to authenticated using (public.is_site_owner()) with check (public.is_site_owner());

drop policy if exists "Owner manages articles" on public.articles;
create policy "Owner manages articles" on public.articles
for all to authenticated using (public.is_site_owner()) with check (public.is_site_owner());

drop policy if exists "Owner manages reader corner moderation" on public.reader_corner_submissions;
create policy "Owner manages reader corner moderation" on public.reader_corner_submissions
for update to authenticated using (public.is_site_owner()) with check (public.is_site_owner());
create policy "Owner reads reader corner submissions" on public.reader_corner_submissions
for select to authenticated using (public.is_site_owner());

drop policy if exists "Owner manages site settings" on public.site_settings;
create policy "Owner manages site settings" on public.site_settings
for all to authenticated using (public.is_site_owner()) with check (public.is_site_owner());

-- Clear case-insensitive duplicates before normalizing legacy usernames.
with ranked as (
  select id, row_number() over (partition by lower(username) order by created_at, id) as position
  from public.profiles where username is not null
)
update public.profiles p set username = null
from ranked r where p.id = r.id and r.position > 1;
update public.profiles set username = lower(username) where username is not null;
update public.profiles set username = null
where username is not null and username !~ '^[a-z0-9_]{3,24}$';

alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles add constraint profiles_username_format
check (username is null or username ~ '^[a-z0-9_]{3,24}$');
create unique index if not exists profiles_username_lower_unique
on public.profiles (lower(username)) where username is not null;

-- New email registrations create a private profile and must use a unique lowercase username.
create or replace function public.handle_new_reader_profile()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  requested_username text;
begin
  requested_username := lower(nullif(trim(new.raw_user_meta_data ->> 'username'), ''));
  if requested_username is not null and requested_username !~ '^[a-z0-9_]{3,24}$' then
    raise exception 'Username must be 3-24 characters and use only lowercase letters, numbers, or underscores.';
  end if;
  insert into public.profiles (id, username, display_name)
  values (new.id, requested_username, coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'Reader'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute procedure public.handle_new_reader_profile();

-- Backfill profiles for existing Auth users. A conflicting legacy username is left unset
-- rather than causing the entire migration to fail.
insert into public.profiles (id, username, display_name)
select u.id, lower(nullif(trim(u.raw_user_meta_data ->> 'username'), '')),
       coalesce(nullif(trim(u.raw_user_meta_data ->> 'display_name'), ''), 'Reader')
from auth.users u
on conflict do nothing;
