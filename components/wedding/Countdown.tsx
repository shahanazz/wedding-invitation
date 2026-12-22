"use client";

import { useEffect, useState } from "react";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

export function Countdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<Remaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const difference = Math.max(0, new Date(target).getTime() - Date.now());
      setRemaining({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const units = [
    ["Days", remaining.days],
    ["Hours", remaining.hours],
    ["Minutes", remaining.minutes],
    ["Seconds", remaining.seconds],
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5">
      {units.map(([label, value]) => (
        <div key={String(label)} className="border-y border-light-lavender/35 py-3 text-center sm:py-5">
          <span className="block font-serif text-3xl text-white sm:text-4xl">
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[7px] uppercase tracking-[0.16em] text-light-lavender sm:text-[9px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
