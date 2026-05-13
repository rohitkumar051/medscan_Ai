function requirePublicEnv(name: string, value: string | undefined) {
  if (!value) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(`Missing required environment variable: ${name}`);
    }

    console.warn(
      `Warning: ${name} is not defined. Falling back to an empty string in development.`
    );

    return "";
  }

  return value;
}

export const publicConfig = {
  supabaseUrl: requirePublicEnv(
    "NEXT_PUBLIC_SUPABASE_URL",
    process.env.NEXT_PUBLIC_SUPABASE_URL
  ),
  supabaseAnonKey: requirePublicEnv(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
};
