-- Public guest reading: only explicitly published publications and their published articles are readable.
-- Private reader data and all write operations remain protected by separate policies.
drop policy if exists "Published publications visible" on public.publications;
create policy "Published publications visible to everyone"
on public.publications
for select
to anon, authenticated
using (is_published = true);

drop policy if exists "Published articles visible" on public.articles;
create policy "Published articles visible to everyone"
on public.articles
for select
to anon, authenticated
using (
  status = 'published'
  and publication_id is not null
  and exists (
    select 1 from public.publications p
    where p.id = articles.publication_id and p.is_published = true
  )
);
