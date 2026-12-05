/*
 * File: lib/validateMovie.ts
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This file validates movie information before it is saved to the database.
 * It uses Zod to check that the movie title, actors, and release year meet
 * the required conditions. It also removes extra spaces and checks that
 * all required fields contain valid information. If something is incorrect,
 * it returns error messages that can be displayed to the user.
 */

import { z } from "zod";
import type { MovieInput } from "@/data/movies";

const currentYear = new Date().getFullYear();

export const movieSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(100, "Title must be 100 characters or fewer."),
  actors: z.array(
    z.string().trim().min(1, "Actor names cannot be empty.").max(100, "Each actor name must be 100 characters or fewer.")
  ).min(1, "Enter at least one actor."),
  year: z.coerce.number()
    .int("Year must be a whole number.")
    .min(1888, "Year must be 1888 or later.")
    .max(currentYear + 5, `Year must be ${currentYear + 5} or earlier.`),
});

export interface ValidationResult {
  data: MovieInput | null;
  errors: { title?: string; actors?: string; year?: string };
}

export function validateMovie(input: unknown): ValidationResult {
  const result = movieSchema.safeParse(input);

  if (!result.success) {
    const errors: ValidationResult["errors"] = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof ValidationResult["errors"] | undefined;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { data: null, errors };
  }

  return { data: result.data, errors: {} };
}
