/*
 * File: lib/validateAuth.ts
 * Author: Munachi Amadike
 * Date: December 4, 2026
 * Description: This file contains the Zod validation rules for login and sign-up forms.
 */

import { z } from "zod";

export const authSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export type AuthFormData = z.infer<typeof authSchema>;
