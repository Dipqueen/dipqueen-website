"use client";

import Reveal from "@/components/ui/Reveal";

const STAPPEN = [
  {
    nr: "01",
    titel: "Prep",
    tekst: "Het product wordt gereinigd, ontvet en waar nodig licht geschuurd zodat de dip-film overal goed hecht.",
  },
  {
    nr: "02",
    titel: "Base",
    tekst: "Een dekkende basislaag wordt aangebracht: de ondergrond waarop het patroon straks zichtbaar wordt.",
  },
  {
    nr: "03",
    titel: "Film",
    tekst: "Een speciale hydrografische film met het gekozen patroon wordt op het wateroppervlak gelegd en geactiveerd.",
  },
  {
    nr: "04",
    titel: "Dip",
    tekst: "Het product wordt door de film heen het water in gedompeld. De film legt zich naadloos om elke vorm.",
  },
  {
    nr: "05",
    titel: "Finish",
    tekst: "Na het spoelen en drogen krijgt het product een beschermende, UV-bestendige lak, klaar voor gebruik.",
  },
];

export default function Proces() {
  return (
    <section id="proces" className="scroll-mt-20 bg-pearl px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow">Het proces</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
              Van kaal naar gedipt.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-5 md:gap-10">
          <div className="flex flex-col gap-10 md:col-span-3">
            {STAPPEN.map((s, i) => (
              <Reveal key={s.nr} delay={i * 60}>
                <div className="flex gap-5 md:gap-7">
                  <span className="w-12 shrink-0 font-display text-2xl text-bronze">{s.nr}</span>
                  <div>
                    <h3 className="font-display text-xl text-onyx">{s.titel}</h3>
                    <p className="mt-1.5 max-w-md text-onyx/65">{s.tekst}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="md:col-span-2">
              <video
                className="w-full rounded-sm shadow-[0_30px_80px_-24px_rgba(13,13,13,0.35)]"
                src="/dip-hero-loop.mp4"
                poster="/dip-process-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={(e) => e.currentTarget.play().catch(() => {})}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
