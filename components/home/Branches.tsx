import Reveal from "@/components/ui/Reveal";

const BRANCHES = [
  {
    titel: "Corporate & Branding",
    tekst: "Relatiegeschenken, merkproducten en exclusieve zakelijke collecties.",
  },
  {
    titel: "Lifestyle & Interior",
    tekst: "Designobjecten, interieuraccessoires en lifestyleproducten.",
  },
  {
    titel: "Industrial & Technical",
    tekst: "Machineonderdelen, gereedschappen en technische productbehuizingen.",
  },
  {
    titel: "Events & Experiences",
    tekst: "Limited editions, productlanceringen en opvallende merkactivaties.",
  },
  {
    titel: "Automotive",
    tekst: "Exclusieve details, interieuronderdelen en gepersonaliseerde accessoires.",
  },
  {
    titel: "Exclusive Projects",
    tekst: "Bijzondere concepten waarvoor nog geen standaardoplossing bestaat.",
  },
];

export default function Branches() {
  return (
    <section id="branches" className="scroll-mt-20 bg-pearl px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow">Branches</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight text-onyx md:text-5xl">
            Different industries. <span className="italic text-bronze">Endless possibilities.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {BRANCHES.map((b, i) => (
          <Reveal key={b.titel} delay={i * 60}>
            <div className="h-full border border-onyx/10 bg-white p-6">
              <h3 className="font-display text-lg text-onyx">{b.titel}</h3>
              <p className="mt-2 text-sm text-onyx/60">{b.tekst}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
