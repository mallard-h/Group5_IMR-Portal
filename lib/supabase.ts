/*
 * File: lib/supabase.ts
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This file creates the Supabase client used by the application.
 * It connects to the Supabase project using the URL and publishable key
 * stored in the environment variables. The client is exported so other
 * files can use it for authentication and database operations.
 */

import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
