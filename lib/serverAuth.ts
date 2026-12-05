/*
 * File: lib/serverAuth.ts
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This file handles authentication for requests sent to the API routes.
 * It checks the user's access token with Supabase to make sure they are
 * logged in. It also checks whether the user has an admin role and returns
 * their authentication information for the API routes to use.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface RequestAuth {
  client: SupabaseClient;
  isAdmin: boolean;
}

export async function getRequestAuth(
  request: Request
): Promise<RequestAuth | null> {
  // Read the bearer token.
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token === "") {
    return null;
  }

  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } }
  );

  // Verify the token with Supabase.
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) {
    return null;
  }

  return { client, isAdmin: data.user.app_metadata?.role === "admin" };
}
