"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isDashboard = pathname === "/" || pathname === "/dashboard";
  const isForecasts = pathname.startsWith("/forecasts");

  return (
    <aside className="w-56 border-r border-gray-200 dark:border-zinc-800 p-4 min-h-screen">
      <nav className="flex flex-col gap-1 text-sm font-medium">
        {/* Dashboard */}
        <Link
          href="/"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg ${
            isDashboard
              ? "bg-gray-100 dark:bg-zinc-800 font-bold"
              : "hover:bg-gray-50 dark:hover:bg-zinc-900"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <span>Dashboard</span>
        </Link>

        {/* Forecasts */}
        <Link
          href="/forecasts"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg ${
            isForecasts
              ? "bg-gray-100 dark:bg-zinc-800 font-bold"
              : "hover:bg-gray-50 dark:hover:bg-zinc-900"
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
          <span>Forecasts</span>
        </Link>
      </nav>
    </aside>
  );
}
