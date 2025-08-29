"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Habit, todayKey, isConsecutiveDay, isSameDay } from "../types/habit";
import { scheduleDailyOrWeekly, clearScheduled } from "../lib/notifications";
import { loadHabits, saveHabits } from "../lib/storage";

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    setHabits(loadHabits());
  }, []);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const addHabit = useCallback((habit: Omit<Habit, "id" | "streak" | "lastCompleted">) => {
    setHabits((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: habit.name.trim(),
        emoji: habit.emoji,
        frequency: habit.frequency,
        startDate: habit.startDate,
        endDate: habit.endDate,
        reminder: habit.reminder,
        streak: 0,
        lastCompleted: "",
        history: [],
      },
    ]);
  }, []);

  const toggleCompleteToday = useCallback((id: string) => {
    const today = todayKey();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const alreadyDone = isSameDay(h.lastCompleted || null, today);
        if (alreadyDone) {
          // Unmark today
          const newHistory = (h.history || []).filter((d) => d !== today);
          // Adjust streak naively: if you uncheck today, reduce by 1 if lastCompleted was today
          const newStreak = Math.max(0, h.streak - 1);
          return { ...h, lastCompleted: "", streak: newStreak, history: newHistory };
        }
        // Mark as done today
        const newStreak = isConsecutiveDay(h.lastCompleted || null, today)
          ? h.streak + 1
          : 1;
        const newHistory = Array.from(new Set([...(h.history || []), today]));
        return { ...h, lastCompleted: today, streak: newStreak, history: newHistory };
      })
    );
  }, []);

  const removeHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const value = useMemo(
    () => ({ habits, addHabit, toggleCompleteToday, removeHabit }),
    [habits, addHabit, toggleCompleteToday, removeHabit]
  );

  return value;
};


