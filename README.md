# Nirappel Constructions MIS

Responsive web version of the existing MIS dashboard. The existing dashboard UI and business workflows are retained; the application now syncs its complete state to Supabase through a protected Vercel serverless API. Existing JSON backup import/export remains available.

## Deploy

1. Create a Supabase project and run `supabase-schema.sql` in its SQL editor.
2. Import this folder into Vercel (or run `npx vercel`). Set these server environment variables:
   - `SUPABASE_URL`: project URL
   - `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (server only)
3. Deploy. Open the site on phone or laptop.

The first app session seeds the database with the included Dec 17, 2026 backup if the database is empty. Existing user data stored only in another browser must be exported from that browser and imported into the app after opening it. Keep periodic JSON exports as offline backups.

The API has no app-level password. Anyone with the public Vercel URL can read and update the shared app data, so enable Vercel Deployment Protection if access must be restricted. The original Admin/Supervisor role chooser is retained.

## Local development

Install Node.js, then run `npm install` and `npm run dev`. Vercel environment variables are needed for shared sync; without them, the app falls back to its local browser backup.

