# JENPREFERSTOYOU

Public editorial website and personal library. Visitors can read published work without signing in; reader accounts are optional and reserved for personal tools.

## Stack
Next.js 16.5.3, React 19, TypeScript, Supabase Auth/Postgres.

## Local development
1. Install Node.js.
2. Run npm install.
3. Copy .env.example to .env.local and fill in the public Supabase URL and publishable/anon key.
4. Run npm run dev and open http://localhost:3000.

## Database
Review and apply the Supabase migrations in order from supabase/migrations. Committing a migration does not apply it to the hosted database. Test migrations and RLS behavior in a non-production Supabase project first.

## Creator provisioning
The creator dashboard requires both SUPABASE_OWNER_USER_ID (server-only environment variable) and the trusted Auth app_metadata.role=owner claim. Provision that claim only through a trusted Supabase administrator operation. Never trust username, display name, or user_metadata for authorization.

## Hosting
GitHub Pages cannot run Next.js server components, middleware, route handlers, or server actions. Deploy this application to a Next.js-compatible host. See docs/DEPLOYMENT_AND_SETUP.md.

## Status
The development/guest-first-platform branch contains an incremental foundation: guest-first route access, public writing collection routes, public article reader, local reading controls/bookmarks, RSS route, owner publication/article draft studio, RLS migrations, and setup documentation. The full approved platform is not yet complete or production-verified. See docs/MASTER_DEVELOPMENT_PLAN.md and docs/DEPLOYMENT_AND_SETUP.md.
