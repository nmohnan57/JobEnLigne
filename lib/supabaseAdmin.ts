import { createClient } from "@supabase/supabase-js";

/**
 * Client Supabase côté serveur (utiliser la SERVICE_ROLE key)
 * NE JAMAIS exposer cette clé au client.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE!;

if (!supabaseUrl || !supabaseServiceRole) {
  // eslint-disable-next-line no-console
  console.warn("Supabase admin env vars are missing (NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE).");
}

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRole);