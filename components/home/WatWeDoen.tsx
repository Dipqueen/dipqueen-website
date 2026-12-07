import Reveal from "@/components/ui/Reveal";

const DIENSTEN = [
  {
    titel: "Hydro Dipping",
    tekst:
      "De techniek zelf: via water brengen we een patroon of print aan op vrijwel elk vormgegeven oppervlak, niet via een spuitbus of sticker.",
  },
  {
    titel: "Custom Finishes",
    tekst:
      "Van marmer en carbon tot een volledig eigen patroon in jouw huisstijlkleuren, speciaal ontwikkeld voor jouw product.",
  },
  {
    titel: "B2B Solutions",
    tekst:
      "Branded series, logo-integratie in het patroon zelf en limited editions voor bedrijven die willen opvallen.",
  },
  {
    titel: "Corporate Gifts, Lifestyle, Industrial & Events",
    tekst:
      "Relatiegeschenken, lifestyle-producten, technische/industriële onderdelen en opvallend materiaal voor events.",
  },
];

export default function WatWeDoen() {
  return (
    <section id="wat-we-doen" className="scroll-mt-20 bg-white px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="eyebrow">Wat we doen</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
            Hydro dipping, van idee tot afgewerkt product.
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {DIENSTEN.map((d, i) => (
          <Reveal key={d.titel} delay={i * 70}>
            <div className="h-full border border-onyx/10 bg-pearl/60 p-7 md:p-9">
              <span className="font-display text-3xl text-bronze">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl text-onyx md:text-2xl">{d.titel}</h3>
              <p className="mt-3 text-onyx/65">{d.tekst}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
