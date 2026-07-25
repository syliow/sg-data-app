"use client";

import { ForecastNavTab } from "@/types/weather";

interface ForecastNavBarProps {
  activeTab: ForecastNavTab;
  onTabChange: (tab: ForecastNavTab) => void;
}

export default function ForecastNavBar({ activeTab, onTabChange }: ForecastNavBarProps) {
  const tabs: { key: ForecastNavTab; label: string }[] = [
    { key: "Today", label: "Today" },
    { key: "2 Hour", label: "2 Hour" },
    { key: "4 Day", label: "4 Day" },
  ];

  return (
    <div className="bg-gray-100/70 dark:bg-zinc-900/80 p-1.5 rounded-full inline-flex items-center gap-1 shadow-2xs border border-gray-200/50 dark:border-zinc-800">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`px-5 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
            activeTab === tab.key
              ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-2xs"
              : "text-gray-800 dark:text-gray-200 hover:text-gray-900 hover:bg-gray-200/50 dark:hover:bg-zinc-800/50"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
