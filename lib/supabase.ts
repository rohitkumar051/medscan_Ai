"use client";

import { createClient } from "@supabase/supabase-js";
import { publicConfig } from "@/lib/public-config";

type SupabaseBrowserClient = ReturnType<typeof createClient>;

let browserClient: SupabaseBrowserClient | null = null;

const browserAuthOptions = {
  autoRefreshToken: true,
  persistSession: true,
  detectSessionInUrl: false,
};

const fallbackSupabaseClient = {
  auth: {
    async getSession() {
      return { data: { session: null }, error: null };
    },
    onAuthStateChange(_callback: unknown) {
      return { subscription: { unsubscribe: () => {} } };
    },
  },
} as unknown as SupabaseBrowserClient;

export function getBrowserSupabaseClient() {
  if (!browserClient) {
    if (!publicConfig.supabaseUrl || !publicConfig.supabaseAnonKey) {
      console.warn(
        "Supabase configuration is missing. Using a lightweight fallback for local development."
      );
      browserClient = fallbackSupabaseClient;
    } else {
      browserClient = createClient(
        publicConfig.supabaseUrl,
        publicConfig.supabaseAnonKey,
        {
          auth: browserAuthOptions,
        }
      );
    }
  }

  return browserClient;
}
