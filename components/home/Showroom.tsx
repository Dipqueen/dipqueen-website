"use client";

import Reveal from "@/components/ui/Reveal";

type Categorie = {
  nummer: string;
  naam: string;
  finish: string;
  beschrijving: string;
  afbeelding: string;
};

// Zelfde vier vaste categorieën als op de rest van de site (sfeerbeelden,
// geen clientcases) — nu in een rustiger, overzichtelijker grid.
const CATEGORIEEN: Categorie[] = [
  {
    nummer: "01",
    naam: "Lifestyle",
    finish: "Marble Pearl",
    beschrijving: "Interieurobjecten en consumentenproducten met een verfijnde, natuurlijke uitstraling.",
    afbeelding: "/finish-marble-pearl.jpg",
  },
  {
    nummer: "02",
    naam: "Branded Product",
    finish: "Custom Identity",
    beschrijving: "Logo, kleur en patroon volledig geïntegreerd in het oppervlak van het product zelf.",
    afbeelding: "/finish-bordeaux-wave.jpg",
  },
  {
    nummer: "03",
    naam: "Gereedschap",
    finish: "Carbon Tactical",
    beschrijving: "Functionele afwerkingen voor gereedschap en technische producten, slijtvast en herkenbaar.",
    afbeelding: "/finish-carbon.jpg",
  },
  {
    nummer: "04",
    naam: "Sportartikel",
    finish: "Graphic Camo",
    beschrijving: "Gedurfde patronen voor sport- en lifestylemerken die willen opvallen.",
    afbeelding: "/finish-basketball.jpg",
  },
];

export default function Showroom() {
  return (
    <section id="showroom" className="scroll-mt-20 bg-white px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="eyebrow">More is possible</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
            Elke categorie, <span className="italic text-bronze">een andere finish.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
        {CATEGORIEEN.map((c, i) => (
          <Reveal key={c.naam} delay={i * 70}>
            <a href="#offerte" className="group block">
              <div className="relative h-64 w-full overflow-hidden md:h-72">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${c.afbeelding}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx/60 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 font-display text-5xl text-pearl/25">{c.nummer}</span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-xs uppercase tracking-[0.18em] text-pearl/70">{c.finish}</span>
                  <h3 className="font-display text-2xl text-pearl">{c.naam}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm text-onyx/60">{c.beschrijving}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
