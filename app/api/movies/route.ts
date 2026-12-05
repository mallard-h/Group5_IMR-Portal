/*
 * File: app/api/movies/route.ts
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This file handles requests related to the movie collection. Logged-in
 * users can retrieve the movie list, while admins can also add new movies.
 * Before adding a movie, the information is checked to make sure it is
 * valid. The results and any errors are returned as JSON responses.
 */

import { getRequestAuth } from "@/lib/serverAuth";
import { validateMovie } from "@/lib/validateMovie";

// Return all movies.
export const GET = async (request: Request) => {
  const auth = await getRequestAuth(request);
  if (!auth) {
    return Response.json({ error: "Please log in." }, { status: 401 });
  }

  const { data, error } = await auth.client
    .from("movies")
    .select("*")
    .order("id");
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data);
};

// Add a movie for admins.
export const POST = async (request: Request) => {
  const auth = await getRequestAuth(request);
  if (!auth) {
    return Response.json({ error: "Please log in." }, { status: 401 });
  }
  if (!auth.isAdmin) {
    return Response.json(
      { error: "Only admins can add movies." },
      { status: 403 }
    );
  }

  // Read the request body as JSON.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  // Validate the movie before saving it.
  const { data: movie, errors } = validateMovie(body);
  if (!movie) {
    const firstError = Object.values(errors)[0];
    return Response.json({ error: firstError }, { status: 400 });
  }

  const { data, error } = await auth.client
    .from("movies")
    .insert(movie)
    .select()
    .single();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data, { status: 201 });
};
