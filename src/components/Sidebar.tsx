"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isForecasts = pathname === "/" || pathname.startsWith("/forecasts");
  const isDashboard = pathname === "/dashboard";

  return (
    <aside className="w-56 border-r border-gray-200 dark:border-zinc-800 p-4 min-h-screen">
      <nav className="flex flex-col gap-2 sticky top-6 text-sm font-bold">
        {/* Forecasts */}
        <Link
          href="/"
          className={`flex items-center gap-3.5 px-4 py-3 rounded-full transition-colors ${isForecasts
            ? "bg-gray-100 dark:bg-zinc-800 text-blue-600 dark:text-blue-400"
            : "text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-zinc-900"
            }`}
        >
          <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
          <span>Forecasts</span>
        </Link>

        {/* Dashboard */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3.5 px-4 py-3 rounded-full transition-colors ${isDashboard
            ? "bg-gray-100 dark:bg-zinc-800 text-blue-600 dark:text-blue-400"
            : "text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-zinc-900"
            }`}
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <span>Dashboard</span>
        </Link>
      </nav>
    </aside>
  );
}
