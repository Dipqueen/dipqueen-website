import Reveal from "@/components/ui/Reveal";

export default function OverDipQueen() {
  return (
    <section id="over-dipqueen" className="scroll-mt-20 bg-onyx px-6 py-24 text-pearl md:px-16 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <span className="eyebrow text-bronze">Over DipQueen</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
            We see things <span className="italic text-bronze">differently.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <div className="mx-auto mt-6 flex flex-col gap-4 text-pearl/70">
            <p>
              DipQueen is ontstaan vanuit een fascinatie voor creativiteit, techniek en de
              eindeloze mogelijkheden van productpersonalisatie.
            </p>
            <p>
              Wij geloven dat vrijwel ieder geschikt product méér kan zijn dan waarvoor het
              oorspronkelijk ontworpen is. Dat een afwerking niet alleen mooi moet zijn, maar ook
              een verhaal mag vertellen.
            </p>
            <p>
              Vanuit onze eigen productielocatie in Soest brengen wij design en techniek samen.
              Met ambitie, oog voor detail en de nieuwsgierigheid om voortdurend nieuwe
              mogelijkheden te ontdekken.
            </p>
            <p className="italic text-bronze">
              We volgen niet alleen trends. We willen nieuwe mogelijkheden creëren.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
