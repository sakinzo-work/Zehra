import { useEffect, useRef, useState } from "react";
import painting from "@/assets/envelope-painting.jpg";
import paper from "@/assets/handmade-paper.jpg";
import bow from "@/assets/chiffon-bow.png";
import chiffon from "@/assets/chiffon-ribbon.png";
import floral from "@/assets/floral-corner.png";
import { Button } from "@/components/ui/button";

type Stage = "closed" | "untie" | "open" | "reveal" | "lift" | "gone";

export function PaperFilters() {
  return (
    <svg className="paper-defs" aria-hidden="true" width="0" height="0">
      <filter id="torn-edge" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="14" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="chiffon-wave" x="-5%" y="-30%" width="110%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="9" />
        <feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export function Opening({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<Stage>("closed");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; timers.current.forEach(clearTimeout); };
  }, []);
  const open = () => {
    if (stage !== "closed") return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.05 : 1;
    setStage("untie");
    timers.current = [
      setTimeout(() => setStage("open"), 1100 * r),
      setTimeout(() => setStage("reveal"), 2300 * r),
      setTimeout(() => setStage("lift"), 4200 * r),
      setTimeout(() => { document.body.style.overflow = ""; setStage("gone"); onOpened(); }, 5200 * r),
    ];
  };
  if (stage === "gone") return null;

  return (
    <div className={`fs-env fs-${stage}`} style={{ ["--paper-img" as string]: `url(${paper})`, ["--chiffon-img" as string]: `url(${chiffon})` }}>
      <div className="fs-stage">
        <img src={painting} alt="" className="fs-painting" width={864} height={1536} />
        <div className="fs-card">
          <div className="fs-card-paper" />
          <div className="fs-card-copy">
            <p className="font-arabic fs-bismillah" dir="rtl">بِسْمِ ٱللَّٰهِ</p>
            <p className="fs-small">Together with their families</p>
            <p className="font-script fs-name">Zehra</p>
            <p className="font-display fs-amp">&amp;</p>
            <p className="font-script fs-name">Ali</p>
            <p className="fs-small">invite you to celebrate their nikah</p>
            <p className="font-display fs-date">18 · 03 · 2027</p>
            <p className="fs-small">Golden Celebration Lawn · Lucknow</p>
          </div>
        </div>
        <div className="fs-flap-shadow" />
        <div className="fs-flap">
          <div className="fs-flap-front"><img src={floral} alt="" className="fs-flap-floral" /></div>
          <div className="fs-flap-back" style={{ backgroundImage: `url(${painting})` }} />
        </div>
        <div className="fs-ribbon"><i /></div>
        <img src={bow} alt="" className="fs-bow" width={1024} height={1024} draggable={false} />
      </div>
      <p className="fs-hint">Tap to open invitation</p>
      <Button variant="ghost" onClick={open} disabled={stage !== "closed"} aria-label="Tap to open invitation" className="fs-trigger" />
    </div>
  );
}
