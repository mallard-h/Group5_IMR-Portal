"use client";

/*
 * File: app/page.tsx
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This file contains the main page where users can view the movie collection.
 * It retrieves the movies from the API and displays them using the MovieCard
 * component. Admins can add, edit, and delete movies, while regular users
 * can only view the collection. The page also handles loading messages and
 * errors when something goes wrong.
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { authSchema } from "@/lib/validateAuth";

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const validation = authSchema.safeParse({ email, password });
    if (!validation.success) {
      setError(validation.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setSubmitting(true);

    if (isSignUp) {
      const result = await signUp(validation.data.email, validation.data.password);
      if (result.error) {
        setError(result.error);
      } else if (result.needsConfirmation) {
        setMessage("Account created. Check your email to confirm it, then log in.");
        setIsSignUp(false);
      } else {
        router.push("/");
      }
    } else {
      const loginError = await signIn(validation.data.email, validation.data.password);
      if (loginError) {
        setError(loginError);
      } else {
        router.push("/");
      }
    }

    setSubmitting(false);
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <form
  onSubmit={handleSubmit}
  noValidate
  className="flex flex-col gap-4 w-full max-w-sm"
>
        <h1 className="text-2xl font-bold">
          {isSignUp ? "Create account" : "Login"}
        </h1>

        <label className="flex flex-col gap-1">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2"
          />
        </label>

        {error && <p className="text-red-600">{error}</p>}
        {message && <p className="text-green-700">{message}</p>}

        <button type="submit" disabled={submitting} className="border p-2 cursor-pointer">
          {submitting ? "Please wait..." : isSignUp ? "Sign up" : "Login"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError("");
            setMessage("");
          }}
          className="underline text-sm cursor-pointer"
        >
          {isSignUp ? "Already have an account? Login" : "No account? Create one"}
        </button>
      </form>
    </main>
  );
}
