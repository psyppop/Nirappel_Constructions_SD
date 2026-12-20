# Nirappel Constructions MIS

Responsive web version of the existing MIS dashboard. The existing dashboard UI and business workflows are retained; the application now syncs its complete state to Supabase through a protected Vercel serverless API. Existing JSON backup import/export remains available.

## Deploy

1. Create a Supabase project and run `supabase-schema.sql` in its SQL editor.
2. Import this folder into Vercel (or run `npx vercel`). Set these server environment variables:
   - `SUPABASE_URL`: project URL
   - `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (server only)
   - `APP_ACCESS_KEY`: a long private access code shared with authorized users
3. Deploy. Open the site on phone or laptop and enter the access code once per browser session.

The first app session seeds the database with the included Dec 17, 2026 backup if the database is empty. Existing user data stored only in another browser must be exported from that browser and imported into the app after opening it. Keep periodic JSON exports as offline backups.

The shared access code gates the API. The original Admin/Supervisor role chooser is retained, and supervisor views continue to hide financial data. Configure the access code privately; do not put the Supabase service role key in browser settings.

## Local development

Install Node.js, then run `npm install` and `npm run dev`. Vercel environment variables are needed for shared sync; without them, the app falls back to its local browser backup.
