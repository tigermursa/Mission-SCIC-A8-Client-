"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Menu,
  X,
  ArrowRight,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { authClient } from "../lib/auth-client";

const Navbar = () => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Better Auth Session
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Public nav (home page sections)
  const publicLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/features" },
    { name: "Groups", href: "/groups" },
    { name: "How it works", href: "/how" },
    { name: "New", href: "/add-new-group" },
  ];

  // Auth-only nav (logged-in users)
  const authLinks = [
    { name: "My Groups", href: "/my-groups" },
    { name: "Manage Groups", href: "/manage-groups" },
    { name: "Add Group", href: "/add-group" },
    { name: "Explore", href: "/groups" },
  ];

  // Logout
  const handleLogout = async () => {
    setLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setProfileOpen(false);
            router.replace("/login");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* ============ LOGO ============ */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Study<span className="text-indigo-600">Circle</span>
          </span>
        </Link>

        {/* ============ DESKTOP NAV LINKS ============ */}
        <ul className="hidden items-center gap-8 md:flex">
          {publicLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                {link.name}
              </a>
            </li>
          ))}

          {!isPending &&
            user &&
            authLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
                >
                  {link.name}
                </Link>
              </li>
            ))}
        </ul>

        {/* ============ DESKTOP RIGHT SIDE ============ */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Pending state — skeleton */}
          {isPending && (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-200" />
          )}

          {/* Logged in — profile dropdown */}
          {!isPending && user && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 transition hover:border-indigo-300 hover:shadow-sm"
                aria-expanded={profileOpen}
              >
                <span className="grid h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                  {user.image && !imageError ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.name?.charAt(0).toUpperCase() ||
                    user.email?.charAt(0).toUpperCase() ||
                    "U"
                  )}
                </span>
                <span className="hidden max-w-[100px] truncate text-sm font-medium text-slate-700 lg:block">
                  {user.name?.split(" ")[0] || "User"}
                </span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30">
                  <div className="border-b border-slate-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user.name || "User"}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                  <div className="p-1.5">
                    <button
                      onClick={handleLogout}
                      disabled={loading}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                    >
                      <LogOut className="h-4 w-4" />
                      {loading ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Logged out — Login / Sign Up */}
          {!isPending && !user && (
            <>
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="group inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40"
              >
                Sign Up
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </>
          )}
        </div>

        {/* ============ MOBILE TOGGLE ============ */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* ============ MOBILE MENU ============ */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {/* Public links */}
            {publicLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.name}
              </a>
            ))}

            {/* Auth-only links */}
            {!isPending && user && (
              <>
                <div className="my-2 border-t border-slate-100" />
                {authLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {link.name}
                  </Link>
                ))}
              </>
            )}

            {/* Auth buttons */}
            <div className="pt-2">
              {!isPending && !user && (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-700"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {!isPending && user && (
                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full rounded-lg bg-rose-50 px-3 py-2.5 text-center text-sm font-semibold text-rose-600 disabled:opacity-50"
                >
                  {loading ? "Logging out..." : "Logout"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
