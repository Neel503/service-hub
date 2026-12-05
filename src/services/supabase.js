import { createClient } from "@supabase/supabase-js";

// Admin features remain optional until both Vite environment variables are set.
export function createSupabaseService(env) {
  const configured = Boolean(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY);
  return {
    configured,
    supabase: configured ? createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY) : null
  };
}
