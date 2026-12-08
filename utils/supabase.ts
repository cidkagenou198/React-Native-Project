import { createClient } from '@supabase/supabase-js';

// Only the PUBLISHABLE key belongs here. Never put the database password or a secret/service-role key in the app.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

export const configError: string | null =
  !supabaseUrl || !supabaseKey
    ? 'Supabase is not configured. Copy .env.example to .env, fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY, then restart Expo.'
    : null;

// Placeholder values keep createClient from throwing at import time; screens check configError before querying.
export const supabase = createClient(
  supabaseUrl || 'https://not-configured.invalid',
  supabaseKey || 'not-configured',
);
