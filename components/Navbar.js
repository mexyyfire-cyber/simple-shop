"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { totalCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Simple<span className="text-brand">Shop</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-brand-light">
            Shop
          </Link>
          <Link href="/cart" className="relative hover:text-brand-light">
            Cart
            {totalCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-500">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={logout}
                className="hover:text-brand-light underline underline-offset-2"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-brand-light">
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-light"
              >
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
