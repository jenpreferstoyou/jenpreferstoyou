-- Privacy hardening: authenticated readers must not be able to enumerate other reader profiles.
drop policy if exists "Authenticated users can view profiles" on public.profiles;
create policy "Readers view only their own profile"
on public.profiles for select to authenticated
using (auth.uid() = id);

-- Follows are not part of the approved product direction. Remove read/write access
-- to this legacy table without deleting existing records.
drop policy if exists "Users view own follows" on public.follows;
drop policy if exists "Users follow from own account" on public.follows;
