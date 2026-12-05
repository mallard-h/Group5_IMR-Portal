"use client";

/*
 * File: components/MovieForm.tsx
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This component provides the form used to add new movies or edit existing
 * ones. Users can enter a movie title, actors, and release year, which are
 * checked using the movie validation function before being submitted.
 * It also displays errors and clears the fields after a successful addition.
 */

import { useState } from "react";
import type { Movie, MovieInput } from "@/data/movies";
import { validateMovie, type ValidationResult } from "@/lib/validateMovie";

interface MovieFormProps {
  initialMovie?: Movie; // set when editing, left out when adding
  submitLabel: string;
  // Returns a server error or null.
  onSubmit: (movie: MovieInput) => Promise<string | null>;
  onCancel?: () => void;
}

export default function MovieForm({
  initialMovie,
  submitLabel,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  const [title, setTitle] = useState(initialMovie?.title ?? "");
  const [actorsText, setActorsText] = useState(
    initialMovie ? initialMovie.actors.join(", ") : ""
  );
  const [yearText, setYearText] = useState(
    initialMovie ? String(initialMovie.year) : ""
  );
  const [fieldErrors, setFieldErrors] = useState<ValidationResult["errors"]>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError("");

    // Build and validate the movie data.
    const { data, errors } = validateMovie({
      title,
      actors: actorsText.split(","),
      year: yearText.trim() === "" ? NaN : Number(yearText),
    });
    setFieldErrors(errors);
    if (!data) {
      return;
    }

    setSubmitting(true);
    const error = await onSubmit(data);
    setSubmitting(false);

    if (error) {
      setServerError(error);
    } else if (!initialMovie) {
      // Clear the form after adding a movie.
      setTitle("");
      setActorsText("");
      setYearText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2"
        />
        {fieldErrors.title && <span className="text-red-600">{fieldErrors.title}</span>}
      </label>

      <label className="flex flex-col gap-1">
        Actors (separate with commas)
        <input
          type="text"
          value={actorsText}
          onChange={(e) => setActorsText(e.target.value)}
          className="border p-2"
        />
        {fieldErrors.actors && <span className="text-red-600">{fieldErrors.actors}</span>}
      </label>

      <label className="flex flex-col gap-1">
        Release year
        <input
          type="text"
          inputMode="numeric"
          value={yearText}
          onChange={(e) => setYearText(e.target.value)}
          className="border p-2"
        />
        {fieldErrors.year && <span className="text-red-600">{fieldErrors.year}</span>}
      </label>

      {serverError && <p className="text-red-600">{serverError}</p>}

      <div className="flex flex-row gap-3">
        <button type="submit" disabled={submitting} className="border p-2 cursor-pointer">
          {submitting ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="border p-2 cursor-pointer">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
