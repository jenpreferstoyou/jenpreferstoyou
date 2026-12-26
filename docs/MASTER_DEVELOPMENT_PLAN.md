# JENPREFERSTOYOU — Master Development Plan
Version 8.0 · December 2026

## Product direction
A public editorial personal-library and publishing website. Visitors can browse and read all content explicitly published by the creator without registering or signing in. Accounts are optional and exist only for personal reader features.

## Public identity and privacy
- Public brand: JENPREFERSTOYOU. Creator display identity: JEN.
- Do not publish the creator's private portrait, private contact details, diary source files, credentials, or personal account identifiers.
- Preserve supplied umbrella logos, publication artwork, and signature assets unchanged.
- Minimalist black, white, warm ivory, charcoal, and grey editorial design; light/dark/system themes.
- Silent opening identity treatment; do not block reading behind sign-in.

## Access model
### Guests
- Read published pages and articles, browse publications, search and filter public archive, and share public URLs.
- No account required for public reading.
### Optional reader accounts
- Email-based registration, verification, sign-in, recovery, and optional Google OAuth.
- Unique username; never use a display name or username as proof of administrator status.
- Private bookmarks, reading progress/history, notes, accessibility and language preferences, and optional reader-corner submissions.
- Reader private data must be isolated to the owning account by RLS.
### Creator
- Only the securely provisioned owner Auth UUID may access publishing and administration tools.
- Owner checks must be server-side and enforced in database write operations. No client-side role trust.
- Username jenpreferstoyou and display name JEN are presentation identifiers only, not authentication factors.

## Information architecture
- Home
- Writings: SA TAHIMIK NA BAHAGI NG BUHAY; A QUIET CONVERSATION UNDER AN UMBRELLA; LETTERS LEFT BEHIND
- Podcast
- She Speaks / Advocacy
- About / Behind the Umbrella
- Archive, Library, Search
- Reader's Corner (moderated)
- Privacy & Copyright
- Contact
- Optional account pages and private reader tools
Each primary section is an independent page. The homepage remains concise.

## Approved reader features
1. Distraction-free Reading Mode
2. Reading Progress and History
3. Letters Left Behind
4. You Might Relate To This
5. Private Reading Notes
6. Advanced Archive
7. Reading Accessibility
8. Privacy and Copyright Center
9. RSS / Publication Updates
10. Optional moderated Reader's Corner

## Publishing and owner dashboard
Functional owner-only tools for page/navigation editing, publication and article CRUD, drafts, preview, scheduling, publishing/unpublishing, archive, media management, moderation, member/role administration, translation settings, security, backups, and audit logs. No placeholder modules in the final release.

## Translation
Separate interface localization from article translation. Offer original-only, ask-to-translate, and automatic preference modes; visibly label machine translations; preserve formatting; cache safely; disclose external providers. Never send private notes or private reader data to translation providers.

## Technical architecture and hosting
- Existing baseline: Next.js 15, React 19, TypeScript, Supabase Auth/Postgres/Storage.
- GitHub Pages cannot run Next.js server routes, middleware, or server-side Supabase authorization. Use a compatible Next.js host (for example, Vercel or equivalent) for the production application; retain GitHub as source control.
- Do not assume existing Supabase project configuration is valid. Verify environment variable names and deployment settings without exposing secret values.
- Public reads are restricted to explicitly published content. Drafts, scheduled articles, unpublished publications, private notes, profiles, and account data must not be exposed to anonymous users.
- Server-only secrets; never commit .env files, service-role keys, OAuth secrets, or passwords.

## Security and quality requirements
HTTPS, secure sessions, server authorization, least-privilege RLS, input validation, rate limiting, upload restrictions, safe rich-text rendering, audit logs, backups, account export/deletion, privacy policy, terms, and community guidelines.
Production readiness requires build, typecheck, route, auth, RLS, accessibility, responsive, and security tests. Do not claim production security until tested.

## Delivery sequence
1. Guest-first application foundation and deployment architecture.
2. Database migrations and secure optional accounts.
3. Full public pages, navigation, publication and article experience.
4. Owner dashboard and publishing CMS.
5. Ten approved reader features.
6. Translation, RSS, moderation, and media workflows.
7. Security, accessibility, responsive QA and automated tests.
8. Production deployment and owner acceptance.
9. PWA and future Android/iOS/desktop packaging.

## Current implementation notes
This document supersedes the previous authentication-required direction. Changes are being prepared on development/guest-first-platform; main remains untouched until review and validation.
