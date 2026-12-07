import Reveal from "@/components/ui/Reveal";

const PIJLERS = [
  {
    titel: "Branded series",
    tekst: "Eén patroon of huisstijl, consistent toegepast over een hele productlijn.",
  },
  {
    titel: "Logo-integratie",
    tekst: "Jouw logo of merknaam verwerkt in het patroon zelf, niet als sticker erbovenop.",
  },
  {
    titel: "Limited editions",
    tekst: "Kleine oplages voor events, campagnes of relatiegeschenken die opvallen.",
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
            Jouw product. Jouw merk. Anything but standard.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-5 max-w-xl text-onyx/65">
            Wij helpen bedrijven om bestaande producten visueel onderdeel van hun merk te maken,
            met branded productseries, custom patterns, logo-integratie, limited editions en
            prototypes. Van kleine oplages tot grotere series.
          </p>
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

      <div className="mt-12 flex justify-center">
        <a href="#offerte" className="btn-primary">
          Bespreek jouw product
        </a>
      </div>
    </section>
  );
}
