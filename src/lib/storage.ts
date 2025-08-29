import { Habit } from "../types/habit";

const STORAGE_KEY = "smart-habit-tracker::habits";

const safeParse = <T>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const loadHabits = (): Habit[] => {
  if (typeof window === "undefined") return [];
  return safeParse<Habit[]>(localStorage.getItem(STORAGE_KEY), []);
};

export const saveHabits = (habits: Habit[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
};


