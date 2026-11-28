import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import floral from "@/assets/floral-corner.png";
import venue from "@/assets/venue-garden.jpg";
import { Opening, PaperFilters } from "@/components/invite/Opening";
import painting from "@/assets/envelope-painting.jpg";
import paper from "@/assets/handmade-paper.jpg";
import { Countdown } from "@/components/invite/Countdown";
import { ScratchCard } from "@/components/invite/ScratchCard";
import { Reveal } from "@/components/invite/Reveal";
import { DuaShower } from "@/components/invite/DuaShower";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zehra & Mohd Ali Sikander — Nikah Invitation" },
      { name: "description", content: "Join us on Thursday, 18 March 2027, from 7:30 PM at Golden Celebration Lawn, Faridipur, Lucknow." },
      { property: "og:title", content: "Zehra & Mohd Ali Sikander — Nikah Invitation" },
      { property: "og:description", content: "Join us on Thursday, 18 March 2027, from 7:30 PM at Golden Celebration Lawn." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const VENUE = {
  name: "Golden Celebration Lawn",
  address: "Faridipur, Lucknow, Uttar Pradesh 226101",
  lat: 26.861773,
  lng: 80.861977,
};

const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${VENUE.name}, ${VENUE.address}`,
)}`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${VENUE.lat},${VENUE.lng}`,
)}`;

const PROGRAMME = [
  ["Arrival of Barat", "7:30 PM"],
  ["Hadees-e-Kisa", "7:45 PM"],
  ["Nikah", "8:00 PM"],
  ["Dinner", "8:30 PM"],
  ["Rukhsati", "11:30 PM"],
] as const;

function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-12 bg-gold" />
      <span className="h-2 w-2 rotate-45 border border-gold" />
      <span className="h-px w-12 bg-gold" />
    </div>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);
  return (
    <main className="paper-texture overflow-x-hidden">
      <Opening onOpened={() => setOpened(true)} />

      {/* COVER */}
      <section className={`invitation-cover relative transition-opacity duration-1000 ${opened ? "opacity-100" : "opacity-0"}`}>
        <PaperFilters />
        <img src={painting} alt="Painted coastal village with jasmine and bougainvillea" width={864} height={1536} className="invitation-cover-painting" />
        <div className="invitation-cover-copy relative mx-auto max-w-xl px-6 text-center" style={{ ["--paper-img" as string]: `url(${paper})` }}>
          <p dir="rtl" className="font-arabic text-3xl text-gold">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
          <p className="mt-2 font-serif text-sm italic text-muted-foreground">In the name of Allah, the Most Gracious, the Most Merciful</p>
          <Ornament className="my-6" />
          <p className="font-serif text-xs uppercase tracking-[0.35em] text-muted-foreground">Together with their families</p>
          <h1 className="invitation-name mt-6 font-script text-primary">Zehra</h1>
          <p className="font-display text-xl italic text-gold">&amp;</p>
          <p className="invitation-name font-script text-primary">Mohd Ali Sikander</p>
          <p className="mx-auto mt-8 max-w-md font-serif text-lg leading-relaxed text-foreground/80">
            With the blessings of Allah ﷻ, Syed Nasir Raza requests the honour of your presence at the nikah of his beloved daughter.
          </p>
          <p className="mt-6 font-display text-sm tracking-[0.3em] text-primary">18 · MARCH · 2027</p>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="relative px-6 py-20">
        <img src={floral} alt="" loading="lazy" className="pointer-events-none absolute -left-6 top-0 w-40 opacity-90 sm:w-56" />
        <img src={floral} alt="" loading="lazy" className="pointer-events-none absolute -right-6 bottom-0 w-40 rotate-180 opacity-90 sm:w-56" />
        <Reveal className="stationery-frame relative mx-auto max-w-2xl px-4 py-14 text-center">
          <h2 className="font-script text-5xl text-primary">Countdown</h2>
          <p className="mb-10 mt-2 font-serif italic text-muted-foreground">until we say qubool hai</p>
          <Countdown />
        </Reveal>
      </section>

      {/* SCRATCH */}
      <section className="px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-script text-5xl text-primary">A Little Surprise</h2>
          <p className="mb-8 mt-2 font-serif italic text-muted-foreground">Scratch the golden card to reveal</p>
          <ScratchCard />
        </Reveal>
      </section>

      {/* OUR STORY */}
      <section className="relative">
        <div className="relative h-[60svh] overflow-hidden">
          <img src={venue} alt="Painted garden with fountain at dusk" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        <Reveal className="relative mx-auto -mt-12 max-w-lg px-6 pb-20 text-center">
          <h2 className="font-script text-6xl text-primary">Our Story</h2>
          <Ornament className="my-5" />
          <p className="font-serif text-lg leading-relaxed text-foreground/85">
            By the will of Allah, two hearts and two families come together. We invite you to share in this blessed beginning — an evening of prayer, warmth and celebration among the people we hold dearest.
          </p>
          <p className="mt-6 font-arabic text-xl text-gold" dir="rtl">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
          <p className="mt-1 font-serif text-sm italic text-muted-foreground">"And We created you in pairs." — Surah An-Naba 78:8</p>
        </Reveal>
      </section>

      {/* CELEBRATION */}
      <section className="celebration-section" aria-labelledby="celebration-title">
        <Reveal className="celebration-card">
          <header className="celebration-heading">
            <p className="celebration-eyebrow">The Celebration</p>
            <h2 id="celebration-title">Nikah Ceremony</h2>
            <p className="celebration-date">18 March 2027 <span aria-hidden> / </span> Lucknow</p>
          </header>
          <div className="celebration-couple">
            <div className="celebration-person">
              <p className="celebration-relation">The bride</p>
              <h3 className="celebration-name">Zehra</h3>
              <p className="celebration-family"><span>daughter of</span>Syed Nasir Raza</p>
            </div>
            <div className="celebration-union" aria-label="with"><span /> <i>with</i> <span /></div>
            <div className="celebration-person">
              <p className="celebration-relation">The groom</p>
              <h3 className="celebration-name">Mohd Ali Sikander</h3>
              <p className="celebration-family"><span>son of</span>Mirza Mohammad Talib Ali Beg</p>
            </div>
          </div>
          <footer className="celebration-blessing">
            <p className="celebration-message">
              Your presence and duas will make this occasion complete. We warmly await you to bless the couple.
            </p>
            <DuaShower />
          </footer>
        </Reveal>
      </section>

      {/* THE WEDDING DAY */}
      <section className="wedding-day relative overflow-hidden px-6 py-24 text-center">
        <img src={floral} alt="" loading="lazy" className="day-floral day-floral-top" />
        <img src={floral} alt="" loading="lazy" className="day-floral day-floral-bottom" />
        <Reveal className="venue-layout mx-auto max-w-4xl">
          <div className="day-details relative">
          <p className="mb-3 font-serif text-xs uppercase tracking-[0.25em] text-gold">A blessed beginning</p>
          <h2 className="font-display text-4xl text-primary">The Day</h2>
          <p className="mt-2 font-serif text-xs uppercase tracking-[0.4em] text-muted-foreground">Thursday · 18 March 2027</p>
          <Ornament className="my-7" />
          <dl className="day-facts">
            {[["Bride", "Zehra"], ["Groom", "Mohd Ali Sikander"], ["Date", "18 March 2027"], ["Time", "From 7:30 PM"], ["Venue", "Golden Celebration Lawn"]].map(([k, v]) => (
              <div key={k} className={k === "Date" || k === "Time" ? "day-fact-compact" : "day-fact-wide"}>
                <dt className="font-serif text-[0.7rem] uppercase tracking-[0.4em] text-gold">{k}</dt>
                <dd className={`mt-1 text-primary ${k === "Bride" || k === "Groom" ? "font-script text-4xl" : "font-display text-xl"}`}>{v}</dd>
                {k === "Venue" && (
                  <p className="mt-1 font-serif text-sm italic text-muted-foreground">{VENUE.address}</p>
                )}
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="bg-gold-gradient font-display text-primary-foreground shadow-soft">
              <a href={DIRECTIONS} target="_blank" rel="noreferrer"><MapPin /> Get Directions <ArrowUpRight /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-display">
              <a href={MAPS} target="_blank" rel="noreferrer"><Navigation /> View on Maps <ArrowUpRight /></a>
            </Button>
          </div>
          </div>
          <figure className="mx-auto w-full max-w-md">
            <div className="venue-image"><img src={venue} alt="Garden illustration for the wedding celebration" loading="lazy" width={1024} height={1280} /></div>
            <figcaption className="mt-3 font-serif text-sm italic text-muted-foreground">{VENUE.name} · {VENUE.address}</figcaption>
          </figure>
        </Reveal>
      </section>

      {/* PROGRAMME */}
      <section className="relative px-6 pb-80 pt-10 text-center">
        <Reveal className="programme-stationery relative mx-auto max-w-md px-6 py-12">
          <img src={floral} alt="" loading="lazy" className="programme-floral" />
          <h2 className="font-script text-5xl text-primary">Programme</h2>
          <p className="mt-4 font-display text-sm uppercase tracking-[0.25em] text-primary">Insha Allah</p>
          <p className="font-display text-base uppercase tracking-[0.15em] text-primary">On Thursday, 18th March 2027</p>
          <ul className="mx-auto mt-8 max-w-sm space-y-4 text-left">
            {PROGRAMME.map(([name, time]) => (
              <li key={name} className="flex items-baseline gap-2 font-display text-sm uppercase tracking-[0.12em] text-primary sm:text-base">
                <span>{name}</span>
                <span className="flex-1 border-b border-dotted border-gold" aria-hidden />
                <span className="whitespace-nowrap">{time}</span>
              </li>
            ))}
          </ul>
          <Ornament className="my-8" />
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">Venue</p>
          <p className="mt-1 font-display text-xl text-primary">{VENUE.name}</p>
          <p className="font-serif text-sm italic text-muted-foreground">{VENUE.address}</p>
          <img src={floral} alt="" loading="lazy" className="mx-auto mt-8 w-32 -rotate-45 opacity-90" />
          <p className="mt-4 font-script text-4xl text-primary">Zehra & Ali</p>
        </Reveal>
      </section>
    </main>
  );
}
