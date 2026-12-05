"use client";
/*
 * File: components/Navbar.tsx
 * Author: Noah Stelmack
 * Date: December 4th, 2026
 *
 * Description:
 * This component displays the navigation bar at the top of the application.
 * It includes the company name, a link to the movies page, and the login
 * or logout options. It also displays the user's email and role when they
 * are logged in. The logout button uses AuthContext to sign the user out.
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <div className="bg-primary p-4 w-full">
      <div className="flex flex-row gap-10 items-center">
        {/* Site name. */}
        <div className="fg-primary text-2xl font-bold font-mono text-decoration-line: underline">
          Internet Movie Rental Co.
        </div>

        {/* Main navigation link. */}
        <Link href="/">
          <div className="fg-primary text-xl font-bold font-mono hover:underline">
            Movies
          </div>
        </Link>

        {/* Show the user's account actions. */}
        <div className="ml-auto flex flex-row gap-6 items-center">
          {user ? (
            <>
              <span className="li-txt">
                {user.email} ({isAdmin ? "admin" : "user"})
              </span>
              <button
                onClick={handleLogout}
                className="fg-primary text-xl font-bold font-mono hover:underline cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login">
              <div className="fg-primary text-xl font-bold font-mono hover:underline">
                Login
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
