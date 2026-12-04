"use client";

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
        {/* Company name */}
        <div className="fg-primary text-2xl font-bold font-mono text-decoration-line: underline">
          Internet Movie Rental Co.
        </div>

        {/* Page links */}
        <Link href="/">
          <div className="fg-primary text-xl font-bold font-mono hover:underline">
            Movies
          </div>
        </Link>

        {/* Login / logout section, pushed to the right */}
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
