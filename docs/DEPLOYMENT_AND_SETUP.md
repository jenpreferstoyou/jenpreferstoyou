# Deployment and environment setup

## Production hosting
The current public URL uses GitHub Pages. GitHub Pages cannot execute this application's Next.js middleware, server components, route handlers, server actions, or authenticated Supabase server operations. Keep GitHub as source control and deploy the Next.js app to a compatible host such as Vercel. Do not use a static export for production.

Configure the hosting project:
- Repository: this GitHub repository
- Project root: repository root
- Install command: npm install
- Build command: npm run build
- Output: Next.js default output

## Required encrypted environment variables
- NEXT_PUBLIC_SUPABASE_URL — Supabase project URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY — Supabase publishable key (or legacy anon key)
- SUPABASE_OWNER_USER_ID — verified creator Auth UUID; server-only, never NEXT_PUBLIC_
- NEXT_PUBLIC_SITE_URL — final HTTPS production origin, without trailing slash

Never commit .env.local, service-role keys, access tokens, OAuth client secrets, passwords, or other private credentials. Never put a service-role key in a browser-exposed variable.

## Supabase migration order
Review and apply these migrations in order in a staging project first:
1. supabase/migrations/0001_initial_schema.sql
2. supabase/migrations/0002_public_guest_reading.sql
3. supabase/migrations/0003_reader_tools_and_owner_policies.sql
4. supabase/migrations/0004_profile_privacy_hardening.sql
5. supabase/migrations/0005_owner_uuid_and_reader_usernames.sql
6. supabase/migrations/0006_seed_publication_shelves.sql

Committing SQL files to GitHub does not apply them to Supabase. Confirm the actual schema and test RLS before production.

## Provision the creator account securely
1. Create or sign in to the intended creator account in Supabase Auth.
2. Verify the exact Auth user UUID in the Supabase dashboard.
3. Using a trusted Supabase administrator operation, set that user's app_metadata.role to owner. Never set this in user_metadata or from a browser/client.
4. In the Supabase SQL editor, insert that exact UUID into the private owner table:
   insert into private.owner_accounts(user_id) values ('VERIFIED-AUTH-UUID');
   Do not use an email, username, display name, or guessed identifier.
5. Set the same UUID in the server-only SUPABASE_OWNER_USER_ID environment variable.
6. Sign out and sign in again so the session receives the trusted role claim.
7. Verify /dashboard and /dashboard/content with the creator account and a separate reader account.

Database owner writes require the authenticated UUID, the private private.owner_accounts record, and the trusted app_metadata.role=owner claim to agree. The display name JEN and username jenpreferstoyou do not grant privileges.

## OAuth and email setup
- Configure Supabase Site URL and allowed redirect URLs for the final HTTPS domain and local development.
- Configure Google OAuth credentials and callback URLs in Supabase only if Google sign-in is enabled.
- Configure email verification and password recovery templates.
- Verify sender/domain settings before opening registration publicly.
- Email registration asks for a unique lowercase username. Google OAuth readers without a username are sent to profile completion.

## Launch verification checklist
- Run npm install and npm run build on the exact release commit.
- Test guest access to published articles and denial of drafts/unpublished content.
- Confirm anonymous users cannot read private profiles, bookmarks, reading progress, notes, pending submissions, or site settings.
- Confirm a reader can access only their own bookmarks, progress, notes, and submissions.
- Confirm only the verified creator can create/update/publish/archive articles and collections or moderate submissions.
- Test email verification, sign-in, password reset, OAuth callback, and session expiry.
- Verify no secrets appear in repository history or browser bundles.
- Test mobile layouts, keyboard navigation, screen readers, contrast, focus mode, font sizing, and language handling.
- Confirm RSS output contains only published entries and URLs point to the production host.
- Add the real public privacy contact address, data deletion/export process, retention periods, and provider data-location disclosures. Obtain legal review of privacy and terms.
- Test backups, restoration, incident response, and database access logs.

## Current implementation
Implemented in the development branch:
- Guest-first public routes and published-only collection/archive/search queries.
- Publication-scoped article reader, related-article suggestions, RSS feed.
- Optional email/password accounts with unique usernames, Google OAuth profile completion, and password recovery screens.
- Reader font controls, focus mode, guest device bookmarks, synced bookmarks, reading progress, private notes, and private reader library.
- Owner-only publication/article create and edit flows, publish/archive controls, and Reader's Corner moderation queue.
- Moderated public Reader's Corner, privacy/copyright, terms, community guidelines, contact, and shared theme/navigation components.
- SQL migrations for public read rules, private reader data, owner UUID authorization, profile privacy, and initial publication shelves.

## Remaining before production
- Supabase migrations have not been applied or tested against the live project.
- Vercel (or another Next.js host), encrypted environment variables, OAuth provider configuration, and production deployment have not been configured.
- The public contact address, final retention/deletion/export process, and provider data-location disclosures remain to be supplied by the site owner.
- The CMS currently supports plain-text article editing; rich-text blocks, media uploads, scheduled publishing, and full page/navigation editor remain unfinished.
- Translation-provider integration, full language-switching workflow, PWA packaging, automated accessibility/security testing, and backup/restore verification remain unfinished.
- The repository does not yet include the creator's original logo/signature artwork. Do not substitute a recreated signature or publish private portrait assets.
- No production database migration or deployment has been performed from this development session.
