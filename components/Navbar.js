"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react"; // make sure lucide-react is installed

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  // Check login state on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/auth/login");
    setMenuOpen(false);
  };

  return (
    <nav className="bg-green-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          NIWA
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/search">Search</Link>
          {user && (
            <>
              <Link href="/tracker">Tracker</Link>
              <Link href="/recipes">Recipes</Link>
              <Link href="/favorites">Favorites</Link>
            </>
          )}
          {!user ? (
            <>
              <Link href="/auth/login">Login</Link>
              <Link href="/auth/register">Register</Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col space-y-4 px-6 pb-4">
          <Link href="/search" onClick={() => setMenuOpen(false)}>
            Search
          </Link>
          {user && (
            <>
              <Link href="/tracker" onClick={() => setMenuOpen(false)}>
                Tracker
              </Link>
              <Link href="/recipes" onClick={() => setMenuOpen(false)}>
                Recipes
              </Link>
              <Link href="/favorites" onClick={() => setMenuOpen(false)}>
                Favorites
              </Link>
            </>
          )}
          {!user ? (
            <>
              <Link href="/auth/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link href="/auth/register" onClick={() => setMenuOpen(false)}>
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-left"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
