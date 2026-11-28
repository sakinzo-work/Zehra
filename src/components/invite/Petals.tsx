import { useEffect, useState } from "react";

type P = { left: number; delay: number; dur: number; size: number; drift: number; hue: number };

export function Petals({ count = 14 }: { count?: number }) {
  const [petals, setPetals] = useState<P[]>([]);
  useEffect(() => {
    setPetals(Array.from({ length: count }, () => ({
      left: Math.random() * 100, delay: Math.random() * -14, dur: 10 + Math.random() * 8,
      size: 8 + Math.random() * 10, drift: -60 + Math.random() * 120, hue: Math.random(),
    })));
  }, [count]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span key={i} className={`absolute top-0 block animate-petal ${p.hue > 0.5 ? "bg-blush" : "bg-card"}`}
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.8, borderRadius: "80% 0 80% 0",
            animationDelay: `${p.delay}s`, ["--dur" as string]: `${p.dur}s`, ["--drift" as string]: `${p.drift}px`, opacity: 0.85 }} />
      ))}
    </div>
  );
}
