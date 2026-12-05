"use client";

/*
 * File: components/RequireAuth.tsx
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This component makes sure users are logged in before accessing protected
 * pages. It checks the authentication status using AuthContext and displays
 * a loading message while checking. If the user is not logged in, they are
 * redirected to the login page instead of seeing the protected content.
 */

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return <p className="p-6">Loading...</p>;
  }

  return <>{children}</>;
}
