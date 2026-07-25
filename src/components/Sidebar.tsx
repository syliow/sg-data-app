"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isDashboard = pathname === "/" || pathname === "/dashboard";
  const isForecasts = pathname.startsWith("/forecasts");

  return (
    <aside className="w-56 border-r border-gray-200 dark:border-zinc-800 p-6 md:py-8 md:px-4 min-h-screen">
      <nav className="flex flex-col gap-1 text-sm font-medium">
        {/* Dashboard */}
        <Link
          href="/"
          className={`flex items-center gap-3 px-3.5 py-2 rounded-lg ${
            isDashboard
              ? "bg-gray-100 dark:bg-zinc-800 font-bold"
              : "hover:bg-gray-50 dark:hover:bg-zinc-900"
          }`}
        >
          <span>Dashboard</span>
        </Link>

        {/* Forecasts */}
        <Link
          href="/forecasts"
          className={`flex items-center gap-3 px-3.5 py-2 rounded-lg ${
            isForecasts
              ? "bg-gray-100 dark:bg-zinc-800 font-bold"
              : "hover:bg-gray-50 dark:hover:bg-zinc-900"
          }`}
        >
          <span>Forecasts</span>
        </Link>
      </nav>
    </aside>
  );
}
