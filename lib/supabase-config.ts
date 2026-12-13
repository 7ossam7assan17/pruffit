// Public Supabase configuration. Both values ship to the browser inside the
// bundle, so they are not secrets; row level security in the database is what
// protects the data. Set the NEXT_PUBLIC_ variables in the host to override.
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://wbaiiuzizeoqputlfpqz.supabase.co";

export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "sb_publishable_9qpWAuOgjAXz3JepbpZ3Lw_bU8XTOr6";

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);
