"use client";

import { ThemeMode } from "../hooks/useProfile";

type Props = {
  current: string;
  onNavigate: (view: "dashboard" | "calendar" | "settings") => void;
  name: string;
};

export function Sidebar({ current, onNavigate, name }: Props) {
  return (
    <aside className="w-full sm:w-60 sm:min-h-[70vh] card glass">
      <div className="mb-4">
        <div className="text-xs opacity-70">Welcome</div>
        <div className="font-semibold truncate text-lg">{name || "Friend"}</div>
      </div>
      <nav className="flex sm:flex-col gap-2">
        <button
          className={`btn w-full justify-start ${current === "dashboard" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => onNavigate("dashboard")}
        >
          🏠 Dashboard
        </button>
        <button
          className={`btn w-full justify-start ${current === "calendar" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => onNavigate("calendar")}
        >
          📅 Calendar
        </button>
        <button
          className={`btn w-full justify-start ${current === "settings" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => onNavigate("settings")}
        >
          ⚙️ Settings
        </button>
      </nav>
    </aside>
  );
}


