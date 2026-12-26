-- Ensure the three approved public writing shelves exist for the creator's CMS.
insert into public.publications (slug,title,language,description,is_published)
values
 ('sa-tahimik-na-bahagi-ng-buhay','SA TAHIMIK NA BAHAGI NG BUHAY','tl','Mga salitang nais kong iwan sa pagitan ng mga araw.',true),
 ('a-quiet-conversation-under-an-umbrella','A QUIET CONVERSATION UNDER AN UMBRELLA','en','Reflections, stories, and conversations beneath one umbrella.',true),
 ('letters-left-behind','LETTERS LEFT BEHIND','multi','Letters and words kept for meaningful moments.',true)
on conflict (slug) do nothing;
