# Deployment and environment setup

## Production hosting
The existing public URL uses GitHub Pages. GitHub Pages serves static files and cannot execute this application's Next.js middleware, server components, route handlers, server actions, or authenticated Supabase server operations. Do not point the production domain at a static export of this application.

Use a Next.js-compatible host (Vercel is one option) and connect the GitHub repository. Keep GitHub as source control. Configure the host to deploy the approved production branch only after the pull request is reviewed and merged.

Set the project root to the repository root and use:
- Install: npm install
- Build: npm run build
- Output: Next.js default output (do not set a static export directory)

## Required environment variables
Configure these in the hosting provider's encrypted environment settings:
- NEXT_PUBLIC_SUPABASE_URL — Supabase project URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY — publishable key (or legacy anon key)
- SUPABASE_OWNER_USER_ID — verified creator Auth UUID; server-only
- NEXT_PUBLIC_SITE_URL — final HTTPS production origin, without a trailing slash

Never commit .env.local, service-role keys, access tokens, OAuth client secrets, passwords, or private credentials. The NEXT_PUBLIC_ prefix is only for values intended to be public; never put a service-role key there.

## Supabase migration order
Apply the SQL files in order using the Supabase SQL editor or a trusted migration pipeline:
1. 0001_initial_schema.sql
2. 0002_public_guest_reading.sql
3. 0003_reader_tools_and_owner_policies.sql
4. 0004_profile_privacy_hardening.sql

Review the SQL and test it on a non-production project before applying to production. These files are not applied to your Supabase project merely by committing them to GitHub.

## Provision the creator account
1. Create/sign in to the intended creator Auth account.
2. Verify its Auth user UUID in the Supabase dashboard.
3. Set SUPABASE_OWNER_USER_ID in the server environment to that exact UUID.
4. Using a trusted Supabase administrator operation (never a browser/client action), set that user's app_metadata.role to owner.
5. Sign out and sign in again so the session receives the updated trusted claim.
6. Verify /dashboard and /dashboard/content with the creator account and with a separate ordinary reader account.

The display name JEN and username jenpreferstoyou do not grant privileges. Do not set owner role in user_metadata; users may control their own user metadata.

## Verification checklist before launch
- Run npm install and npm run build in a clean environment.
- Test anonymous reads of published articles.
- Confirm anonymous users cannot read drafts, unpublished publications, profiles, notes, bookmarks, progress, or submissions.
- Confirm a reader can access only their own private rows.
- Confirm only the creator can create/update/delete publications and articles and moderate submissions.
- Test email verification, sign-in, password reset, OAuth redirect URLs, and session expiry.
- Verify no secrets are present in repository history or browser bundles.
- Test mobile, keyboard navigation, screen readers, contrast, and article formatting.
- Confirm RSS links resolve and feed output contains only public content.
- Add final privacy policy, terms, community guidelines, and contact route before opening accounts/community features.

## Current limitations
The current implementation branch is an incremental foundation. The CMS supports creating publications and draft text articles plus changing article status. Full rich-text authoring, media management, scheduled publishing, page editor, translation provider integration, synced bookmarks/progress/notes, moderation UI, account export/deletion, and the complete ten-feature set are not yet finished. No production build, SQL application, or deployment has been verified from this connector session.
