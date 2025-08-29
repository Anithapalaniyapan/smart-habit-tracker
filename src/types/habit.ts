export type HabitFrequency = 'daily' | 'weekly';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  frequency: HabitFrequency;
  category?: string;
  streak: number;
  lastCompleted: string; // ISO date string (yyyy-mm-dd)
  history?: string[]; // ISO dates for completions
  startDate?: string; // ISO yyyy-mm-dd
  endDate?: string; // ISO yyyy-mm-dd
  reminder?: {
    hour: number; // 1-12 in AM/PM
    minute: number; // 0-59
    ampm: 'AM' | 'PM';
    enabled: boolean;
  };
}

export const todayKey = (): string => new Date().toISOString().slice(0, 10);

export const isConsecutiveDay = (prevISO: string | null, currentISO: string): boolean => {
  if (!prevISO) return false;
  const prev = new Date(prevISO + 'T00:00:00');
  const curr = new Date(currentISO + 'T00:00:00');
  const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
  return diff === 1;
};

export const isSameDay = (a: string | null, b: string): boolean => {
  if (!a) return false;
  return a === b;
};

export const getLastNDays = (n: number): string[] => {
  const out: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
};


