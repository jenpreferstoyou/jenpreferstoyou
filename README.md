# JENPREFERSTOYOU

Private Next.js application for the JENPREFERSTOYOU publishing and community platform.

## Stack
Next.js 15, React 19, TypeScript, Supabase Auth/Postgres/Storage.

## Local setup
1. Install Node.js and Git.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a Supabase project and fill in its URL and anon/publishable key.
5. Apply `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor.
6. Run `npm run dev` and open http://localhost:3000.

## Owner provisioning
Create and verify the owner account through Supabase Auth. Obtain its Auth user UUID from the Supabase dashboard and set `SUPABASE_OWNER_USER_ID` in the server environment. Never determine owner status from a display name or user-entered email. Do not expose service-role keys.

## Status
This is an initial scaffold with sign-in UI, protected route middleware, owner-dashboard gate, and starter database migration. Production OAuth, owner provisioning, translation, media policies, community features, and deployment still require configuration and testing. See `docs/IMPLEMENTATION_STATUS.md`.