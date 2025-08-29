"use client";

import { ThemeMode, Accent } from "../hooks/useProfile";

type Props = {
  theme: ThemeMode;
  onThemeChange: (t: ThemeMode) => void;
  accent?: Accent;
  onAccentChange?: (a: Accent) => void;
  reducedMotion?: boolean;
  onReducedMotionChange?: (v: boolean) => void;
};

export function Settings({ theme, onThemeChange, accent = "violet", onAccentChange, reducedMotion = false, onReducedMotionChange }: Props) {
  return (
    <div className="border rounded-xl p-4 bg-background/70">
      <h2 className="text-lg font-semibold mb-2">Settings</h2>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm">Theme</span>
        <select
          value={theme}
          onChange={(e) => onThemeChange(e.target.value as ThemeMode)}
          className="rounded border px-2 py-1"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm">Accent</span>
        <select
          value={accent}
          onChange={(e) => onAccentChange && onAccentChange(e.target.value as Accent)}
          className="rounded border px-2 py-1"
        >
          <option value="violet">Violet</option>
          <option value="cyan">Cyan</option>
          <option value="pink">Pink</option>
          <option value="emerald">Emerald</option>
          <option value="amber">Amber</option>
        </select>
      </div>
      <div className="flex items-center gap-3 mt-3">
        <span className="text-sm">Reduced motion</span>
        <input type="checkbox" checked={reducedMotion} onChange={(e) => onReducedMotionChange && onReducedMotionChange(e.target.checked)} />
      </div>
    </div>
  );
}


