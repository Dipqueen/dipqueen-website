import Reveal from "@/components/ui/Reveal";

const PIJLERS = [
  {
    titel: "Branded series",
    tekst: "Eén patroon of huisstijl, consistent toegepast over een hele productlijn.",
  },
  {
    titel: "Logo-integratie",
    tekst: "Jouw logo of merknaam volledig verwerkt in het patroon zelf, voor een naadloze merkbeleving.",
  },
  {
    titel: "Limited editions",
    tekst: "Kleine en grote oplages voor events, campagnes of relatiegeschenken die opvallen.",
  },
];

export default function VoorWie() {
  return (
    <section id="zakelijk" className="scroll-mt-20 bg-pearl px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow">Zakelijk</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
            Your brand. <span className="italic text-bronze">Our creativity.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <div className="mx-auto mt-5 flex flex-col gap-4 text-onyx/65">
            <p>Waarom kiezen voor standaard als jouw merk allesbehalve standaard is?</p>
            <p>
              DipQueen is de creatieve productiepartner voor bedrijven die hun producten naar een
              hoger niveau willen tillen. Wij combineren merkidentiteit, design en innovatieve
              productietechnieken tot onderscheidende producten.
            </p>
            <p>
              Of het nu gaat om een nieuw productconcept, een exclusieve limited edition of een
              complete branded productlijn: wij denken mee vanaf het eerste idee tot het
              eindresultaat.
            </p>
            <p>Geen standaardoplossingen, maar mogelijkheden op maat.</p>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-6 text-left md:grid-cols-3">
        {PIJLERS.map((p, i) => (
          <Reveal key={p.titel} delay={i * 70}>
            <div className="h-full border border-onyx/10 bg-white p-6">
              <h3 className="font-display text-lg text-onyx">{p.titel}</h3>
              <p className="mt-2 text-sm text-onyx/60">{p.tekst}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-5">
        <p className="font-display text-xl italic text-bronze md:text-2xl">
          Let's create something extraordinary.
        </p>
        <a href="#offerte" className="btn-primary">
          Bespreek jouw product
        </a>
      </div>
    </section>
  );
}
