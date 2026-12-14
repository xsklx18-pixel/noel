import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type TrialBookingInsert = {
  name: string;
  email: string;
  native_language: "russian" | "korean" | "other";
  preferred_slot: string;
  learn_language: "english" | "japanese" | "korean" | "chinese";
  messenger?: string | null;
  locale?: string | null;
};

let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

/** Server-only client using the service role key for inserting trial bookings. */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;

  if (!client) {
    client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: { persistSession: false, autoRefreshToken: false },
      }
    );
  }

  return client;
}
