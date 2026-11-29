// Which Supabase project the game and admin.html talk to. Both values are public and ship in the client;
// set the VITE_ variables at build time to point a build somewhere else.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://olrcdwhzidgbkwbcdbix.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_6ebMeXkhKsbaeQSvc2c8Kw_c_TORzJC';
