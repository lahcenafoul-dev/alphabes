"use client";

import { useState } from "react";
import { applyChildSetting } from "@/lib/no-sound";

// "No sound needed" on a child's page (English only, like the mode itself:
// lib/no-sound.ts). Saved on the child's profile. On also turns this device
// on; off turns this device off only when this child is the one currently
// picked here as player or reader. The games and stories turn the mode on
// whenever this child is picked, on any device.
export default function NoSoundSwitch({ childId, firstName, initial }: { childId: string; firstName: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  async function toggle() {
    const next = !on;
    setSaving(true);
    setError(false);
    try {
      const res = await fetch(`/api/children/${childId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noSound: next }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setOn(next);
      applyChildSetting(childId, next);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-labelledby="no-sound-heading" className="mt-6 max-w-xl rounded-block border border-chalkboard/10 bg-white p-5 shadow-block">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 id="no-sound-heading" className="text-lg font-bold">
            No sound needed
          </h2>
          <p className="mt-1 text-sm text-chalkboard/70">
            For Deaf and hard of hearing or non-speaking children: no audio anywhere, “Look &amp; Point” instead of
            “Listen &amp; Repeat”, stories marked word by word, and {firstName} is never asked to say anything out loud.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby="no-sound-heading"
          disabled={saving}
          onClick={toggle}
          data-no-sound-switch
          className={`relative h-9 w-16 flex-none rounded-full transition-colors disabled:opacity-60 ${on ? "bg-owl-purple" : "bg-chalkboard/25"}`}
        >
          <span className={`absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-[left] ${on ? "left-8" : "left-1"}`} />
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-crayon-red">That didn&apos;t save. Please try again.</p>}
    </section>
  );
}
