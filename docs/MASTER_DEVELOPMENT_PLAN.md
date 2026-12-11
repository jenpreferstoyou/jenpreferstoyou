# JENPREFERSTOYOU — Master Development Plan
Version 7.0 · December 2026

## Vision
An independent literary publishing and community platform for reading, writing, discovering, and connecting. Public identity is JENPREFERSTOYOU; the creator remains anonymous.

## Brand
- Minimalist black, white, warm ivory, charcoal, and grey editorial identity.
- Preserve original umbrella logos, publication artwork, and signature unchanged.
- No public creator portrait. Never add the private portrait to public assets.
- Light, dark, and system theme modes.
- Silent opening sequence: umbrella mark, wordmark, sign-in.

## Accounts and access
- Main platform requires authentication.
- Email/password registration, verification, sign-in, recovery, and Google OAuth.
- Creator display name JEN; reserved username jenpreferstoyou.
- Official owner is provisioned using immutable Supabase Auth UUID, never a user-entered name.
- Server-side owner checks and database RLS are mandatory.
- Verified members should automatically follow the official creator through a secure server-side workflow; not yet enabled.

## Pages
Independent Home, About, Behind the Umbrella, Beyond the Umbrella, Publications, English publication, Tagalog publication, Explore, Community, Search, Contact, and Account routes. Home should be concise; article pages may scroll normally.

## Owner tools
Dashboard modules: overview, page editor, media library, publication CMS, navigation, appearance, member management, projects, translation settings, security, backups, and audit logs. Owner must be able to create, edit, preview, publish, unpublish, schedule, archive, and manage media without source-code edits.

## Publications
- A QUIET CONVERSATION UNDER AN UMBRELLA (English).
- SA TAHIMIK NA BAHAGI NG BUHAY (Tagalog).
Preserve original artwork and aspect ratios. Show covers fully without stretching or unwanted cropping.

## Translation
Language detection, preferred target language, original-only / ask / automatic modes, visible Original and Translate controls, machine-translation labels, preserved formatting, caching, provider abstraction, and graceful failure. Private messages must not be sent to an external provider without explicit user action and disclosure. UI localization is separate from content translation.

## Community roadmap
Profiles, follows, feed, posts, reactions, comments, bookmarks, groups, notifications, reporting, moderation, and private messaging. Voice/video calls are later phase.

## Architecture
Next.js, React, TypeScript; Supabase PostgreSQL, Auth, Storage, Realtime; Vercel hosting; private GitHub repository. Server-only secrets. No service-role key in client code.

## Security
HTTPS, secure sessions, server authorization, RLS, input validation, rate limiting, upload restrictions, audit logs, backups, account export/deletion, privacy policy, terms, and community guidelines. Do not claim production security unless implemented and audited.

## Delivery stages
1. Application foundation and design.
2. Authentication and secure owner provisioning.
3. Dashboard and CMS.
4. Media library and publication pages.
5. Translation.
6. Community and messaging.
7. Security, accessibility, and QA.
8. Deployment and owner acceptance.
9. PWA, Android, iOS, and desktop.

## Current state
This is the specification. The repository contains an initial scaffold, auth UI, route gate, owner UUID check, and starter migration. External configuration, remaining features, tests, and deployment are outstanding. See docs/IMPLEMENTATION_STATUS.md.