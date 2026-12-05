/*
 * File: app/api/movies/[id]/route.ts
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This file handles requests for individual movies using their ID. Admins
 * can update or delete a movie, while regular users are not allowed to
 * make these changes. Movie information is validated before an update is
 * saved. The API returns the updated information or an error if something
 * goes wrong.
 */

import { getRequestAuth } from "@/lib/serverAuth";
import { validateMovie } from "@/lib/validateMovie";

interface RouteProps {
  params: Promise<{ id: string }>;
}

// Update a movie for admins.
export const PATCH = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const auth = await getRequestAuth(request);
  if (!auth) {
    return Response.json({ error: "Please log in." }, { status: 401 });
  }
  if (!auth.isAdmin) {
    return Response.json(
      { error: "Only admins can edit movies." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { data: movie, errors } = validateMovie(body);
  if (!movie) {
    const firstError = Object.values(errors)[0];
    return Response.json({ error: firstError }, { status: 400 });
  }

  const { data, error } = await auth.client
    .from("movies")
    .update(movie)
    .eq("id", id)
    .select();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }
  return Response.json(data[0]);
};

// Delete a movie for admins.
export const DELETE = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const auth = await getRequestAuth(request);
  if (!auth) {
    return Response.json({ error: "Please log in." }, { status: 401 });
  }
  if (!auth.isAdmin) {
    return Response.json(
      { error: "Only admins can delete movies." },
      { status: 403 }
    );
  }

  const { data, error } = await auth.client
    .from("movies")
    .delete()
    .eq("id", id)
    .select();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }
  return Response.json({ message: "Deleted." });
};
