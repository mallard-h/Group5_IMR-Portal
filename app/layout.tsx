/*
 * File: app/layout.tsx
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This file sets up the main layout that is shared across the application.
 * It includes the navigation bar at the top and the footer at the bottom.
 * It also wraps the application in AuthProvider so that authentication
 * information is available throughout the different pages.
 */

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <header>
            <Navbar />
          </header>
          {children}
          <footer>
            <Footer />
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
