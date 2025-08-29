"use client";

import { HabitForm } from "../components/HabitForm";
import { HabitCard } from "../components/HabitCard";
import { useHabits } from "../hooks/useHabits";
import { useEffect, useMemo, useState } from "react";
import { useProfile } from "../hooks/useProfile";
import { Sidebar } from "../components/Sidebar";
import { Onboarding } from "../components/Onboarding";
import { Settings } from "../components/Settings";
import { scheduleDailyOrWeekly } from "../lib/notifications";
import { Calendar } from "../components/Calendar";

const quotes = [
  { min: 1, textEn: "Small steps daily lead to big wins.", textTa: "தினசரி சிறு முயற்சிகள் பெரிய வெற்றிக்கு வழி." },
  { min: 3, textEn: "You're building momentum—keep going!", textTa: "நீங்கள் வேகத்தை உருவாக்குகிறீர்கள்—தொடருங்கள்!" },
  { min: 7, textEn: "A week strong—what's next?", textTa: "ஒரு வாரம் வெற்றி—அடுத்தது என்ன?" },
  { min: 14, textEn: "Consistency is your superpower.", textTa: "முற்போக்கே உங்கள் அதிசயம்." },
];

export default function Home() {
  const { habits, addHabit, toggleCompleteToday, removeHabit } = useHabits();
  const { name, setName, theme, setTheme, accent, setAccent, reducedMotion, setReducedMotion } = useProfile();
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [view, setView] = useState<"dashboard" | "calendar" | "settings">("dashboard");

  useEffect(() => {
    const storedLang = localStorage.getItem("sht::lang") as "en" | "ta" | null;
    if (storedLang) setLang(storedLang);
  }, []);

  useEffect(() => {
    localStorage.setItem("sht::lang", lang);
  }, [lang]);
  useEffect(() => {
    (window as any).SHT_REDUCED_MOTION = reducedMotion;
  }, [reducedMotion]);

  const totalStreak = useMemo(() => habits.reduce((sum, h) => sum + (h.streak || 0), 0), [habits]);
  const quote = useMemo(() => {
    let picked = quotes[0];
    for (const q of quotes) {
      if (totalStreak >= q.min) picked = q;
    }
    return lang === "ta" ? picked.textTa : picked.textEn;
  }, [totalStreak, lang]);

  

  useEffect(() => {
    habits.forEach((h) => {
      if (h.reminder && h.reminder.enabled) {
        scheduleDailyOrWeekly(
          `habit-${h.id}`,
          `${h.emoji} ${h.name}`,
          h.reminder.hour,
          h.reminder.minute,
          h.reminder.ampm,
          h.frequency
        );
      }
    });
  }, [habits]);
  if (!name) {
    return (
      <div className="onboarding-bg">
        <Onboarding onSave={(n) => setName(n)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6">
      <div className="w-full max-w-none grid lg:grid-cols-[300px_1fr] gap-6 px-2 sm:px-4 pb-20">
        <div className="sticky top-4 self-start hidden sm:block">
          <Sidebar current={view} onNavigate={setView} name={name} />
        </div>
        <main className="w-full flex flex-col gap-6">
          <header className="topbar glass card">
            <div>
              <h1 className="text-2xl font-semibold">Welcome, {name} 👋</h1>
              <p className="text-sm opacity-80">{quote}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                className="btn"
                title="Toggle theme"
              >
                {theme === "dark" ? "🌙" : "☀️"}
              </button>
              <button
                onClick={() => setLang((l) => (l === "en" ? "ta" : "en"))}
                className="btn"
                title="Toggle language"
              >
                {lang === "en" ? "EN" : "TA"}
              </button>
              <button onClick={() => setView("settings")} className="btn" title="Settings">
                ⚙️
              </button>
            </div>
          </header>
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="card glass">
              <div className="text-xs opacity-70">Habits</div>
              <div className="text-xl font-semibold">{habits.length}</div>
            </div>
            <div className="card glass">
              <div className="text-xs opacity-70">Total Streak</div>
              <div className="text-xl font-semibold">{totalStreak}</div>
            </div>
            <div className="card glass col-span-2">
              <div className="text-xs opacity-70 mb-1">Weekly Progress</div>
              <div className="progress">
                <div
                  className="value"
                  style={{ width: `${Math.min(100, Math.round((habits.filter(h => (h.history||[]).includes(new Date().toISOString().slice(0,10))).length / Math.max(1, habits.length)) * 100))}%` }}
                />
              </div>
            </div>
          </section>

          {view === "settings" ? (
            <Settings theme={theme} onThemeChange={setTheme} accent={accent} onAccentChange={setAccent} reducedMotion={reducedMotion} onReducedMotionChange={setReducedMotion} />
          ) : view === "calendar" ? (
            <Calendar habits={habits} />
          ) : (
            <>
              <HabitForm onAdd={addHabit} />
              <section className="flex flex-col gap-5">
                {habits.length === 0 ? (
                  <p className="text-sm opacity-70">No habits yet. Add your first one!</p>
                ) : (
                  habits.map((h) => (
                    <HabitCard key={h.id} habit={h} onToggle={toggleCompleteToday} onDelete={removeHabit} />
                  ))
                )}
              </section>
            </>
          )}
        </main>
      </div>
      <div className="mobile-nav">
        <button className="btn" onClick={() => setView("dashboard")}>🏠</button>
        <button className="btn" onClick={() => setView("calendar")}>📅</button>
        <button className="btn" onClick={() => setView("settings")}>⚙️</button>
      </div>
    </div>
  );
}
