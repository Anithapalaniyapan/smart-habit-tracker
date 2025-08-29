"use client";

import { useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type Accent = "violet" | "cyan" | "pink" | "emerald" | "amber";

const NAME_KEY = "sht::name";
const THEME_KEY = "sht::theme";
const ACCENT_KEY = "sht::accent";
const RM_KEY = "sht::reducedMotion";

export function useProfile() {
  const [name, setName] = useState<string>("");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [accent, setAccent] = useState<Accent>("violet");
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedName = localStorage.getItem(NAME_KEY);
    const storedTheme = (localStorage.getItem(THEME_KEY) as ThemeMode | null) || null;
    const storedAccent = (localStorage.getItem(ACCENT_KEY) as Accent | null) || null;
    if (storedName) setName(storedName);
    if (storedTheme) setTheme(storedTheme);
    if (storedAccent) setAccent(storedAccent);
    const rm = localStorage.getItem(RM_KEY);
    if (rm === "1") setReducedMotion(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(NAME_KEY, name || "");
  }, [name]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", theme);
    if (typeof window !== "undefined") {
      localStorage.setItem(THEME_KEY, theme);
    }
  }, [theme]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const map: Record<Accent, string> = {
      violet: "#7c3aed",
      cyan: "#22d3ee",
      pink: "#ec4899",
      emerald: "#10b981",
      amber: "#f59e0b",
    };
    root.style.setProperty("--accent", map[accent]);
    if (typeof window !== "undefined") {
      localStorage.setItem(ACCENT_KEY, accent);
    }
  }, [accent]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(RM_KEY, reducedMotion ? "1" : "0");
    }
  }, [reducedMotion]);

  return { name, setName, theme, setTheme, accent, setAccent, reducedMotion, setReducedMotion } as const;
}


