import { useEffect, useRef, useState } from "react";

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const rect = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = rect.width * dpr; c.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement);
    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, css.getPropertyValue("--gold-soft"));
    g.addColorStop(0.5, css.getPropertyValue("--gold"));
    g.addColorStop(1, css.getPropertyValue("--gold-soft"));
    ctx.fillStyle = g; ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = css.getPropertyValue("--primary");
    ctx.textAlign = "center";
    ctx.font = `34px "Great Vibes", cursive`;
    ctx.fillText("A Special Surprise", rect.width / 2, rect.height / 2 - 8);
    ctx.font = `34px "Great Vibes", cursive`;
    ctx.fillText("Awaits You", rect.width / 2, rect.height / 2 + 30);
    ctx.font = `11px "Cormorant Garamond", serif`;
    ctx.fillText("S C R A T C H   H E R E", rect.width / 2, rect.height - 22);
    ctx.globalCompositeOperation = "destination-out";
  }, []);

  const scratch = (e: React.PointerEvent) => {
    if (!drawing.current || revealed) return;
    const c = canvasRef.current; const ctx = c?.getContext("2d"); if (!c || !ctx) return;
    const r = c.getBoundingClientRect();
    ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2); ctx.fill();
  };
  const check = () => {
    drawing.current = false;
    const c = canvasRef.current; const ctx = c?.getContext("2d"); if (!c || !ctx) return;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
    if (clear / total > 0.45) setRevealed(true);
  };

  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-md border border-gold/60 paper-texture shadow-card">
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div>
          <p className="font-serif text-xs uppercase tracking-[0.35em] text-muted-foreground">Save the date</p>
          <p className="mt-2 font-display text-3xl text-primary">18 · 03 · 2027</p>
          <p className="mt-1 font-script text-3xl text-gold">Thursday Evening</p>
          <p className="mt-3 font-serif text-base italic text-foreground/80">We would be honoured by your presence as two families unite in nikah.</p>
        </div>
        {revealed && [10, 30, 55, 75, 88].map((l, i) => (
          <span key={i} className="absolute h-2 w-2 rotate-45 bg-gold animate-sparkle" style={{ left: `${l}%`, top: `${15 + (i * 17) % 70}%`, animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>
      <canvas ref={canvasRef}
        className={`absolute inset-0 h-full w-full cursor-pointer touch-none transition-opacity duration-700 ${revealed ? "pointer-events-none opacity-0" : ""}`}
        onPointerDown={(e) => { drawing.current = true; (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId); scratch(e); }}
        onPointerMove={scratch} onPointerUp={check} onPointerCancel={check} />
    </div>
  );
}
