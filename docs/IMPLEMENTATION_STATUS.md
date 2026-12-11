# Implementation status

## Added
- Next.js 15 / React 19 / TypeScript scaffold.
- Responsive monochrome editorial design and homepage.
- Email/password sign-in and sign-up UI using Supabase Auth.
- Google OAuth initiation and auth callback route (provider setup required).
- Middleware session gate for protected routes.
- Owner dashboard route gated by exact Supabase Auth user UUID.
- Starter schema for profiles, follows, publications, and articles.
- Environment template and setup instructions.

## Not implemented or verified
- Supabase project configuration and migration execution.
- Owner account provisioning and SUPABASE_OWNER_USER_ID configuration.
- Google OAuth credentials and callback allow-list.
- Password recovery flow and email templates.
- CMS CRUD, media upload, and storage policies.
- Translation provider, caching, and language preferences.
- Community posts, comments, groups, messaging, notifications, and moderation.
- Automatic creator follow after verified registration.
- Complete page routes and original artwork assets (not present in this repository).
- Automated tests, accessibility audit, security review, production deployment.

## Privacy and security
- Never add the private creator portrait to public assets.
- Never commit .env.local, API secrets, service-role keys, or passwords.
- Owner authorization uses an immutable Auth UUID, not a display name.
- The SQL migration is a starter schema, not a complete production security policy set.

## Acceptance checklist
- [ ] Supabase configured and migration applied
- [ ] Owner UUID provisioned securely
- [ ] Email registration, verification, sign-in, and recovery tested
- [ ] Google OAuth tested
- [ ] Non-owner dashboard denial and owner access tested
- [ ] RLS and storage policies reviewed
- [ ] Translation provider tested
- [ ] Media upload and publishing tested
- [ ] Security/accessibility review passed
- [ ] Production build and deployment verified