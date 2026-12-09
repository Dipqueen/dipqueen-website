"use client";

import Reveal from "@/components/ui/Reveal";

const STAPPEN = [
  {
    nr: "01",
    titel: "Create",
    tekst: "Samen vertalen we jouw idee naar een passend design en een unieke finish.",
  },
  {
    nr: "02",
    titel: "Prepare",
    tekst: "We bereiden het product zorgvuldig voor op de gewenste afwerking.",
  },
  {
    nr: "03",
    titel: "Base",
    tekst: "De basiskleur vormt het fundament van het uiteindelijke design.",
  },
  {
    nr: "04",
    titel: "Dip",
    tekst: "Het patroon wordt met watertransfertechniek op het product aangebracht.",
  },
  {
    nr: "05",
    titel: "Finish",
    tekst: "Een passende beschermende laklaag zorgt voor de gewenste uitstraling en bescherming.",
  },
  {
    nr: "06",
    titel: "Quality",
    tekst: "Ieder product wordt gecontroleerd voordat het onze productie verlaat.",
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
              From imagination to realization.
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
