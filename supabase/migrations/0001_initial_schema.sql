create extension if not exists pgcrypto;
create table if not exists public.profiles(id uuid primary key references auth.users(id) on delete cascade,username text unique,display_name text,preferred_language text not null default 'en',created_at timestamptz not null default now());
create table if not exists public.follows(follower_id uuid not null references public.profiles(id) on delete cascade,followed_id uuid not null references public.profiles(id) on delete cascade,created_at timestamptz not null default now(),primary key(follower_id,followed_id),check(follower_id<>followed_id));
create table if not exists public.publications(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,language text not null,description text,cover_path text,is_published boolean not null default false,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table if not exists public.articles(id uuid primary key default gen_random_uuid(),publication_id uuid references public.publications(id) on delete cascade,slug text not null,title text not null,subtitle text,body jsonb not null default '{}'::jsonb,status text not null default 'draft' check(status in ('draft','scheduled','published','archived')),published_at timestamptz,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),unique(publication_id,slug));
alter table public.profiles enable row level security;alter table public.follows enable row level security;alter table public.publications enable row level security;alter table public.articles enable row level security;
create policy "Authenticated users can view profiles" on public.profiles for select to authenticated using(true);
create policy "Users create own profile" on public.profiles for insert to authenticated with check(auth.uid()=id);
create policy "Users update own profile" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);
create policy "Users view own follows" on public.follows for select to authenticated using(auth.uid()=follower_id or auth.uid()=followed_id);
create policy "Users follow from own account" on public.follows for insert to authenticated with check(auth.uid()=follower_id);
create policy "Published publications visible" on public.publications for select to authenticated using(is_published=true);
create policy "Published articles visible" on public.articles for select to authenticated using(status='published');
-- No client-side owner write policy is granted. Add verified server-side owner operations after owner UUID provisioning.
-- Never expose a Supabase service-role key in browser code.