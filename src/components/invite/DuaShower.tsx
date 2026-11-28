import { useRef, useState } from "react";
import { Check, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

type Burst = { id: number; x: number; y: number; r: number; d: number; s: number };

export function DuaShower() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [count, setCount] = useState(0);
  const id = useRef(0);
  const send = () => {
    setCount((c) => c + 1);
    const items = Array.from({ length: 18 }, () => ({
      id: id.current++, x: -140 + Math.random() * 280, y: -120 - Math.random() * 180,
      r: -200 + Math.random() * 400, d: Math.random() * 200, s: 8 + Math.random() * 10,
    }));
    setBursts((b) => [...b, ...items]);
    const ids = new Set(items.map((i) => i.id));
    setTimeout(() => setBursts((b) => b.filter((i) => !ids.has(i.id))), 1800);
  };
  return (
    <div className="dua-action">
      <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
        {bursts.map((p) => (
          <span key={p.id} className="dua-petal" style={{ width: p.s, height: p.s * 0.8, animationDelay: `${p.d}ms`, ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--r" as string]: `${p.r}deg` }} />
        ))}
      </div>
      <Button onClick={send} size="lg" className="dua-button" type="button">
        <span className="dua-button-icon" aria-hidden>{count > 0 ? <Check /> : <Heart />}</span>
        <span>{count > 0 ? "Send Another Dua" : "Send Your Duas"}</span>
      </Button>
      <p className="dua-status" role="status" aria-live="polite" aria-atomic="true">
        {count === 0 ? "Tap to shower blessings on the couple" : `${count} ${count === 1 ? "dua" : "duas"} sent · JazakAllah`}
      </p>
    </div>
  );
}
