"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { isOpenAt } from "@/lib/hours";

export function BusinessHours({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenAt(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={className}>
      <p>
        {site.hoursDays}: {site.hoursTime}
      </p>
      <p>
        {site.closedDays}: {site.closedTime}
      </p>
      <p className="mt-2 text-sm">Angaben in Ortszeit von Hagen.</p>
      <p className="mt-2 min-h-6 font-semibold" aria-live="polite">
        {open === null ? "" : open ? "Gerade geöffnet." : "Gerade geschlossen."}
      </p>
    </div>
  );
}
