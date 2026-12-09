import Reveal from "@/components/ui/Reveal";

const DIENSTEN = [
  {
    titel: "Hydro Dipping",
    tekst:
      "Een innovatieve watertransfertechniek waarmee we complexe vormen voorzien van unieke prints, patronen en designs. Ook waar traditionele printtechnieken hun grenzen bereiken.",
  },
  {
    titel: "Custom Finishes",
    tekst:
      "Van tijdloze structuren tot uitgesproken designs. Wij ontwikkelen afwerkingen die aansluiten bij jouw product, merkidentiteit en creatieve visie.",
  },
  {
    titel: "Brand Customization",
    tekst:
      "Maak van jouw product een verlengstuk van je merk. Met geïntegreerde logo's, huisstijlkleuren en exclusieve patronen creëren we een herkenbare en onderscheidende uitstraling.",
  },
  {
    titel: "B2B Production",
    tekst:
      "Van conceptontwikkeling en prototypes tot complete productseries. Wij denken mee, ontwikkelen en produceren voor bedrijven die verder willen dan standaard.",
  },
];

export default function WatWeDoen() {
  return (
    <section id="wat-we-doen" className="scroll-mt-20 bg-white px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow">Wat we doen</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
            Beyond the ordinary.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <div className="mx-auto mt-5 flex flex-col gap-4 text-onyx/65">
            <p>Een product hoeft niet standaard te zijn omdat het standaard geproduceerd wordt.</p>
            <p>
              Bij DipQueen combineren we techniek, design en creativiteit om producten een
              volledig eigen identiteit te geven. Van exclusieve patronen en bijzondere finishes
              tot complete merkbelevingen.
            </p>
            <p>Wij denken verder dan kleur, vorm en materiaal. Samen creëren we iets wat nog niet bestaat.</p>
          </div>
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
