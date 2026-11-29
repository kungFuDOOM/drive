# Legacy migrations (shared PokeJam project)

These three migrations built Drive's database back when it lived in the `drive` schema of the PokeJam Supabase project, with admins taken from PokeJam's `public.pokejam_admins` table. They are kept for history only: do not apply them to Drive's own project. Everything they create is in `../migrations/20261129000000_drive_baseline.sql`, which uses Drive's own `public.drive_admins` table instead.
