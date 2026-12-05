/*
 * File: data/movies.ts
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This file contains the TypeScript types used to describe movie information.
 * The Movie interface represents a movie stored in the database, including
 * its ID, title, actors, and release year. MovieInput is used when adding
 * or editing movies because an ID is not needed when submitting new data.
 */

// A movie row from Supabase.
export interface Movie {
  id: number;
  title: string;
  actors: string[];
  year: number;
}

// Movie details without the database ID.
export type MovieInput = Omit<Movie, "id">;
