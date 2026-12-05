"use client";

/*
 * File: app/page.tsx
 * Author: Noah Stelmack
 * Date: December 4, 2026
 * Description: This page shows the movie list for logged-in users. Admins can add, edit, and delete movies, while regular users can only view them.
 */

import { useEffect, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import MovieCard from "@/components/MovieCard";
import MovieForm from "@/components/MovieForm";
import { useAuth } from "@/context/AuthContext";
import type { Movie, MovieInput } from "@/data/movies";

// Movie list content for signed-in users.
function MovieList() {
  const { session, isAdmin } = useAuth();
  const token = session?.access_token ?? "";

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Send the user's token with each API request.
  const callApi = (url: string, method: string, body?: MovieInput) =>
    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

  // Load movies when the page opens.
  useEffect(() => {
    const loadMovies = async () => {
      try {
        const response = await fetch("/api/movies", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const body = await response.json();
        if (response.ok) {
          setMovies(body);
        } else {
          setPageError(body.error);
        }
      } catch {
        setPageError("Could not reach the server.");
      }
      setLoading(false);
    };
    loadMovies();
  }, [token]);

  // Add a movie.
  const addMovie = async (movie: MovieInput): Promise<string | null> => {
    try {
      const response = await callApi("/api/movies", "POST", movie);
      const body = await response.json();
      if (!response.ok) {
        return body.error;
      }
      setMovies([...movies, body]);
      return null;
    } catch {
      return "Could not reach the server.";
    }
  };

  // Update a movie.
  const updateMovie = async (id: number, movie: MovieInput): Promise<string | null> => {
    try {
      const response = await callApi(`/api/movies/${id}`, "PATCH", movie);
      const body = await response.json();
      if (!response.ok) {
        return body.error;
      }
      setMovies(movies.map((existing) => (existing.id === id ? body : existing)));
      setEditingId(null);
      return null;
    } catch {
      return "Could not reach the server.";
    }
  };

  // Delete a movie after confirmation.
  const deleteMovie = async (movie: Movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) {
      return;
    }
    setPageError("");
    try {
      const response = await callApi(`/api/movies/${movie.id}`, "DELETE");
      if (response.ok) {
        setMovies(movies.filter((existing) => existing.id !== movie.id));
      } else {
        const body = await response.json();
        setPageError(body.error);
      }
    } catch {
      setPageError("Could not reach the server.");
    }
  };

  return (
    <main className="flex-1 p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">List of Movies:</h1>

      {pageError && <p className="text-red-600">{pageError}</p>}

      {/* Admins can add movies. */}
      {isAdmin && (
        <section className="border p-4 max-w-xl">
          <h2 className="text-xl font-bold mb-3">Add a movie</h2>
          <MovieForm submitLabel="Add movie" onSubmit={addMovie} />
        </section>
      )}

      {/* Display the movie list. */}
      {loading ? (
        <p>Loading movies...</p>
      ) : movies.length === 0 ? (
        <p>No movies yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {movies.map((movie) =>
            editingId === movie.id ? (
              <li key={movie.id} className="border p-4 max-w-xl">
                <MovieForm
                  initialMovie={movie}
                  submitLabel="Save changes"
                  onSubmit={(updated) => updateMovie(movie.id, updated)}
                  onCancel={() => setEditingId(null)}
                />
              </li>
            ) : (
              <MovieCard
                key={movie.id}
                movie={movie}
                isAdmin={isAdmin}
                onEdit={() => setEditingId(movie.id)}
                onDelete={() => deleteMovie(movie)}
              />
            )
          )}
        </ul>
      )}
    </main>
  );
}

// Protect the movie list with authentication.
export default function Home() {
  return (
    <RequireAuth>
      <MovieList />
    </RequireAuth>
  );
}
