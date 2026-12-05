"use client";

/*
 * File: context/AuthContext.tsx
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This file manages authentication information for the application using
 * React Context and Supabase. It handles signing in, creating accounts,
 * signing out, and keeping track of the current user's session and role.
 * It also makes these authentication functions and details available to
 * other components through the useAuth hook.
 */

import { createContext, useContext, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

// Context types.

export type Role = "admin" | "user";

interface SignUpResult {
  error: string | null;
  needsConfirmation: boolean; // true if Supabase wants the email confirmed first
}

interface AuthContextValue {
  user: User | null;
  session: Session | null; // session.access_token can be sent to the API
  role: Role;
  isAdmin: boolean;
  loading: boolean; // true until Supabase has told us if someone is logged in
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<SignUpResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Authentication provider.

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Load and track the Supabase session.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const user = session?.user ?? null;
  const role: Role = user?.app_metadata?.role === "admin" ? "admin" : "user";

  // Return an error message when sign-in fails.
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return error ? error.message : null;
  };

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    return {
      error: error ? error.message : null,
      needsConfirmation: !error && !data.session,
    };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        role,
        isAdmin: role === "admin",
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Access the authentication context.

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
