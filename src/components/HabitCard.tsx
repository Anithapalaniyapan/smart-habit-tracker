"use client";

import { Habit, todayKey, isSameDay, getLastNDays } from "../types/habit";
import { useEffect, useRef } from "react";
import { celebrateAt } from "../lib/celebrate";

type Props = {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function HabitCard({ habit, onToggle, onDelete }: Props) {
  const today = todayKey();
  const doneToday = isSameDay(habit.lastCompleted || null, today);
  const days = getLastNDays(7);
  const historySet = new Set(habit.history || []);
  const prevStreakRef = useRef(habit.streak);
  const justIncreased = habit.streak > prevStreakRef.current;
  useEffect(() => {
    prevStreakRef.current = habit.streak;
  }, [habit.streak]);
  return (
    <div className="card glass flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-2xl" aria-hidden>
          {habit.emoji}
        </span>
        <div>
          <div className="flex items-center gap-2">
            <div className="font-medium">{habit.name}</div>
            {habit.category && (
              <span
                className="badge"
                style={{
                  background:
                    {
                      Health: "#16a34a22",
                      Mind: "#3b82f622",
                      Work: "#f59e0b22",
                      Study: "#8b5cf622",
                      Fitness: "#ef444422",
                      Sleep: "#0ea5e922",
                    }[habit.category] || "transparent",
                }}
              >
                {habit.category}
              </span>
            )}
          </div>
          <div className={`text-xs opacity-70 ${justIncreased ? "animate-pulse" : ""}`}>
            Streak: {habit.streak} 🔥
          </div>
          <div className="flex gap-1 mt-1">
            {days.map((d) => (
              <span
                key={d}
                title={d}
                className={`inline-block h-2.5 w-2.5 rounded-sm border ${
                  historySet.has(d) ? "bg-green-600 border-green-600" : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            onToggle(habit.id);
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            if (!(window as any).SHT_REDUCED_MOTION) {
              celebrateAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
          }}
          className={`btn ${doneToday ? "btn-primary" : "btn-ghost"}`}
        >
          {doneToday ? "Done" : "Mark"}
        </button>
        <button
          onClick={() => onDelete(habit.id)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}


