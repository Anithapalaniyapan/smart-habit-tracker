"use client";

import { Habit } from "../types/habit";
import { useMemo, useState } from "react";

type Props = {
  habits: Habit[];
};

const toISO = (d: Date) => d.toISOString().slice(0, 10);

function monthMatrix(year: number, monthIndex: number) {
  const first = new Date(year, monthIndex, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weeks: (string | null)[][] = [];
  let week: (string | null)[] = new Array(startDay).fill(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day);
    week.push(toISO(date));
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}

export function Calendar({ habits }: Props) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const weeks = useMemo(() => monthMatrix(year, month), [year, month]);
  const history = useMemo(() => new Set(habits.flatMap((h) => h.history || [])), [habits]);
  const label = new Date(year, month, 1).toLocaleString(undefined, { month: "long", year: "numeric" });

  return (
    <div className="card glass">
      <div className="flex items-center justify-between mb-3">
        <button className="btn" onClick={() => setMonth((m) => (m === 0 ? (setYear((y) => y - 1), 11) : m - 1))}>←</button>
        <div className="font-semibold">{label}</div>
        <button className="btn" onClick={() => setMonth((m) => (m === 11 ? (setYear((y) => y + 1), 0) : m + 1))}>→</button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-xs">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => (
          <div key={d} className="opacity-70 text-center">{d}</div>
        ))}
        {weeks.flatMap((w, i) =>
          w.map((iso, j) => (
            <div key={`${i}-${j}`} className="h-14 rounded-md border flex items-center justify-center">
              {iso && (
                <div className="flex flex-col items-center gap-1">
                  <span>{new Date(iso).getDate()}</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${history.has(iso) ? 'bg-green-500' : 'bg-transparent border'}`}></span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}


