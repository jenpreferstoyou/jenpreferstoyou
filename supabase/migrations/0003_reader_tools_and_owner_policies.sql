-- Reader tools and owner authorization foundation.
-- IMPORTANT: Set app_metadata.role = 'owner' only for the verified creator Auth user
-- using a trusted server/admin operation. Never set this from a client or user-editable metadata.

create table if not exists public.reader_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  article_id uuid not null references public.articles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, article_id)
);
create table if not exists public.reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  article_id uuid not null references public.articles(id) on delete cascade,
  progress_percent numeric(5,2) not null default 0 check(progress_percent between 0 and 100),
  last_read_at timestamptz not null default now(),
  unique(user_id, article_id)
);
create table if not exists public.private_reading_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  article_id uuid references public.articles(id) on delete cascade,
  title text,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.reader_corner_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text,
  body text not null check (char_length(body) between 1 and 3000),
  status text not null default 'pending' check(status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.reader_bookmarks enable row level security;
alter table public.reading_progress enable row level security;
alter table public.private_reading_notes enable row level security;
alter table public.reader_corner_submissions enable row level security;
alter table public.site_settings enable row level security;

create policy "Readers manage their own bookmarks" on public.reader_bookmarks
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Readers manage their own progress" on public.reading_progress
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Readers manage their own private notes" on public.private_reading_notes
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Readers submit their own corner entries" on public.reader_corner_submissions
for insert to authenticated with check (auth.uid() = user_id and status = 'pending');
create policy "Readers see their own corner submissions" on public.reader_corner_submissions
for select to authenticated using (auth.uid() = user_id);
create policy "Public sees approved corner entries" on public.reader_corner_submissions
for select to anon, authenticated using (status = 'approved');

-- Owner-managed content writes require a trusted app_metadata claim.
create policy "Owner manages publications" on public.publications
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
create policy "Owner manages articles" on public.articles
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
create policy "Owner manages reader corner moderation" on public.reader_corner_submissions
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
create policy "Owner manages site settings" on public.site_settings
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

-- No public read access to private reader tables or site settings.
