"use client";
/*
 * File: components/MovieCard.tsx
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This component displays information about an individual movie. It shows
 * the movie title, actors, and release year using the movie information
 * passed into it. Admin users are also given the option to edit or delete
 * movies, while regular users can only view them.
 */

import type { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  isAdmin: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export default function MovieCard({ movie, isAdmin, onEdit, onDelete }: MovieCardProps) {
  return (
    <li className="border p-4 flex flex-row justify-between items-start gap-4">
      <div>
        <h2 className="text-xl font-bold">{movie.title}</h2>
        <p>Actors: {movie.actors.join(", ")}</p>
        <p>Released: {movie.year}</p>
      </div>

      {/* Only admins can edit or delete movies. */}
      {isAdmin && (
        <div className="flex flex-row gap-2">
          <button onClick={onEdit} className="border px-3 py-1 cursor-pointer">
            Edit
          </button>
          <button onClick={onDelete} className="border px-3 py-1 cursor-pointer">
            Delete
          </button>
        </div>
      )}
    </li>
  );
}
