"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  // const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Demo authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowProfile(false);
  };

  return (
    <div className="flex w-full items-center justify-between gap-4">

      {/* Logo */}
      <Link href="/" className="group flex shrink-0 items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-lg font-bold text-white shadow-sm transition-transform group-hover:scale-105">
          AK
        </div>

        <div className="hidden sm:block">
          <h1 className="text-lg font-bold tracking-tight text-gray-900">
            AK Portfolio
          </h1>
          <p className="text-xs font-medium text-gray-500">
            Full Stack Developer
          </p>
        </div>
      </Link>


      {/* Search Bar */}
      {/* <div className="mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="m16 16 4 4" />
          </svg>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div> */}

      {/* View Projects Button */}
      <Link
        href="/view-projects"
        className="hidden items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md sm:flex"
      >
        View Projects
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-4 w-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17 17 7M7 7h10v10"
          />
        </svg>
      </Link>

      {/* Mobile Projects Link */}
      <Link
        href="/view-projects"
        className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800 sm:hidden"
      >
        Projects
      </Link>

      {/* Right Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-blue-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.25 18.75a2.25 2.25 0 0 1-4.5 0m9-2.25H5.25c1.5-1.5 2.25-3 2.25-6a4.5 4.5 0 0 1 9 0c0 3 .75 4.5 2.25 6Z"
              />
            </svg>

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 Z-[50] top-12 w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="font-semibold text-gray-900">
                  Notifications
                </h3>
                <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                  New
                </span>
              </div>

              <div className="py-4 text-center">
                <p className="text-sm font-medium text-gray-700">
                  You're all caught up!
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  No new notifications available.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="hidden h-8 border-l border-gray-200 sm:block" />

        {/* User Profile */}
        {isLoggedIn ? (
          <div className="relative">

            <button
              type="button"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              aria-label="User profile menu"
              className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-gray-100 sm:gap-3"
            >
              {/* Avatar */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 ring-2 ring-blue-50">
                AK
              </div>

              {/* User Details */}
              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Admin User
                </p>
                <p className="text-xs text-gray-500">
                  Administrator
                </p>
              </div>

              {/* Dropdown Arrow */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="hidden h-4 w-4 text-gray-500 sm:block"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>

            {/* Profile Dropdown */}
            {showProfile && (
              <div className="absolute right-0 top-12 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">

                <div className="border-b border-gray-100 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-900">
                    Admin User
                  </p>
                  <p className="text-xs text-gray-500">
                    admin@example.com
                  </p>
                </div>

                <Link
                  href="/profile"
                  className="block px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  My Profile
                </Link>

                <Link
                  href="/settings"
                  className="block px-4 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  Settings
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full border-t border-gray-100 px-4 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  Logout
                </button>

              </div>
            )}
          </div>
        ) : (
          /* Login */
          <Link
            href="/login"
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            Login
          </Link>
        )}

      </div>
    </div>
  );
}