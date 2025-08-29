"use client";

import { useState } from "react";
import { Habit } from "../types/habit";

type Props = {
  onAdd: (habit: Omit<Habit, "id" | "streak" | "lastCompleted">) => void;
};

const defaultEmojiOptions = ["💧", "📖", "🧘‍♀️", "🏃", "💻", "🧠", "🍎", "🛏️"];
const defaultCategories = ["Health", "Mind", "Work", "Study", "Fitness", "Sleep"];
const suggestions = [
  { label: "Drink water 💧", name: "Drink water", emoji: "💧", category: "Health" },
  { label: "Read 📖", name: "Read", emoji: "📖", category: "Mind" },
  { label: "Meditate 🧘‍♀️", name: "Meditate", emoji: "🧘‍♀️", category: "Mind" },
  { label: "Code 💻", name: "Code", emoji: "💻", category: "Work" },
  { label: "Run 🏃", name: "Run", emoji: "🏃", category: "Fitness" },
  { label: "Sleep early 🛏️", name: "Sleep early", emoji: "🛏️", category: "Sleep" },
];

export function HabitForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("💧");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [category, setCategory] = useState<string>("Health");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [hour, setHour] = useState<number>(8);
  const [minute, setMinute] = useState<number>(0);
  const [ampm, setAmpm] = useState<'AM' | 'PM'>("AM");
  const [reminderEnabled, setReminderEnabled] = useState<boolean>(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      emoji,
      frequency,
      category,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      reminder: reminderEnabled
        ? { hour, minute, ampm, enabled: true }
        : { hour, minute, ampm, enabled: false },
    });
    setName("");
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 w-full max-w-2xl card glass">
      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a habit (e.g., Drink water)"
          className="flex-1 input"
        />
        <datalist id="habit-suggestions">
          {suggestions.map((s) => (
            <option key={s.label} value={s.label} />
          ))}
        </datalist>
        <select
          value={emoji}
          onChange={(e) => setEmoji(e.target.value)}
          className="select"
        >
          {defaultEmojiOptions.map((em) => (
            <option key={em} value={em}>
              {em}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <label className="text-sm">Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as ("daily" | "weekly"))}
            className="select"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
          <label className="text-sm">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select"
          >
            {defaultCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col">
          <label className="text-xs opacity-70">Start</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input" />
        </div>
        <div className="flex flex-col">
          <label className="text-xs opacity-70">End</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs opacity-70">Reminder</label>
          <input type="checkbox" checked={reminderEnabled} onChange={(e) => setReminderEnabled(e.target.checked)} />
          <input type="number" min={1} max={12} value={hour} onChange={(e) => setHour(Number(e.target.value))} className="input" style={{ width: 70 }} />
          <span>:</span>
          <input type="number" min={0} max={59} value={minute} onChange={(e) => setMinute(Number(e.target.value))} className="input" style={{ width: 80 }} />
          <select value={ampm} onChange={(e) => setAmpm(e.target.value as ("AM" | "PM"))} className="select">
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>
      </div>
    </form>
  );
}


