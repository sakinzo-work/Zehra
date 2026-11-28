import { useEffect, useState } from "react";

// 18 March 2027, 8:30 PM India time
export const WEDDING_TIME = new Date("2027-03-18T20:30:00+05:30").getTime();

export function getRemaining(now: number) {
  const diff = Math.max(0, WEDDING_TIME - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [r, setR] = useState<ReturnType<typeof getRemaining> | null>(null);
  useEffect(() => {
    setR(getRemaining(Date.now()));
    const id = setInterval(() => setR(getRemaining(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);
  const items = [["Days", r?.days], ["Hours", r?.hours], ["Minutes", r?.minutes], ["Seconds", r?.seconds]] as const;
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-6">
      {items.map(([label, v]) => (
        <div key={label} className="text-center">
          <div className="h-14 overflow-hidden sm:h-20">
            <span key={v ?? "x"} className="block font-display text-4xl text-primary animate-tick sm:text-6xl">
              {v === undefined ? "--" : String(v).padStart(2, "0")}
            </span>
          </div>
          <div className="mx-auto my-2 h-px w-8 bg-gold" />
          <span className="font-serif text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
