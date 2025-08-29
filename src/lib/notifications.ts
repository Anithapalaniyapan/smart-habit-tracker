export type ScheduleItem = {
  id: string;
  title: string;
  at: number; // epoch ms
};

const timers = new Map<string, number>();

export const requestPermission = async (): Promise<boolean> => {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  const res = await Notification.requestPermission();
  return res === 'granted';
};

export const scheduleNotification = async (item: ScheduleItem) => {
  const ok = await requestPermission();
  if (!ok) return;
  const delay = Math.max(0, item.at - Date.now());
  clearScheduled(item.id);
  const handle = window.setTimeout(() => {
    try {
      new Notification(item.title);
    } catch {}
  }, delay);
  timers.set(item.id, handle);
};

export const clearScheduled = (id: string) => {
  const handle = timers.get(id);
  if (handle) {
    window.clearTimeout(handle);
    timers.delete(id);
  }
};

export const scheduleDailyOrWeekly = async (
  id: string,
  title: string,
  hour: number,
  minute: number,
  ampm: 'AM' | 'PM',
  frequency: 'daily' | 'weekly'
) => {
  const next = nextOccurrence(hour, minute, ampm, frequency);
  await scheduleNotification({ id, title, at: next });
};

export const nextOccurrence = (
  hour: number,
  minute: number,
  ampm: 'AM' | 'PM',
  frequency: 'daily' | 'weekly'
): number => {
  const now = new Date();
  let h24 = hour % 12;
  if (ampm === 'PM') h24 += 12;
  const next = new Date();
  next.setSeconds(0, 0);
  next.setHours(h24, minute, 0, 0);
  if (next.getTime() <= now.getTime()) {
    next.setDate(next.getDate() + (frequency === 'daily' ? 1 : 7));
  }
  return next.getTime();
};


