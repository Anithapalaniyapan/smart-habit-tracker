"use client";

type Props = {
  onSave: (name: string) => void;
};

export function Onboarding({ onSave }: Props) {
  return (
    <div className="max-w-4xl w-full mx-auto relative text-center">
      <div className="bg-blob blob1" />
      <div className="bg-blob blob2" />
      <div className="bg-blob blob3" />
      <div className="card glass p-8">
        <div className="mx-auto mb-4 text-4xl">🧠</div>
        <h1 className="text-3xl font-semibold mb-1">Smart Habit Tracker</h1>
        <p className="text-sm opacity-80 mb-6">Build habits with fun emoji, streaks, and reminders. Your personal growth dashboard.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const data = new FormData(form);
            const name = String(data.get("name") || "").trim();
            if (!name) return;
            onSave(name);
          }}
          className="flex gap-2 justify-center"
        >
          <input name="name" placeholder="Your name" className="flex-1 input" style={{ maxWidth: 420 }} />
          <button type="submit" className="btn btn-primary">Save</button>
        </form>
        <div className="mt-4 text-xs opacity-70">You can change this later in Settings.</div>
      </div>
    </div>
  );
}


