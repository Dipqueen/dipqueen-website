import Reveal from "@/components/ui/Reveal";

const MOGELIJKHEDEN = [
  {
    titel: "Productontwikkeling",
    sub: "Concept & prototyping",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3.5c-3.6 0-6.2 2.5-6.2 5.9 0 2.2 1.1 3.6 2.1 4.8.7.8 1.1 1.4 1.2 2.3h5.8c.1-.9.5-1.5 1.2-2.3 1-1.2 2.1-2.6 2.1-4.8 0-3.4-2.6-5.9-6.2-5.9Z" />
        <path d="M11.4 19.2h5.2M12 22h4" />
      </svg>
    ),
  },
  {
    titel: "Stickers & labels",
    sub: "Volledig op maat",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5.5h10.3L24 15.2 14.7 24.5 5 14.8V5.5Z" />
        <circle cx="9" cy="10.3" r="1.6" />
      </svg>
    ),
  },
  {
    titel: "Logo-integratie",
    sub: "Jouw merkidentiteit",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="11" r="7.3" />
        <path d="M10.3 17.6 8.4 24.5l5.6-3.2 5.6 3.2-1.9-6.9" />
      </svg>
    ),
  },
  {
    titel: "Lasergravure",
    sub: "Gravures & merkplaatjes",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4.5v6M3 7.5h4" />
        <path d="M9.5 11.5 17 19" />
        <rect x="17" y="17" width="7" height="7" rx="1" transform="rotate(45 20.5 20.5)" />
      </svg>
    ),
  },
  {
    titel: "Speciale bedrukking",
    sub: "Onderscheidende details",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="10.5" width="16" height="8" rx="1.2" />
        <path d="M9 10.5V5.5h10v5M9 18.5v4h10v-4" />
        <circle cx="18" cy="13.5" r=".9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    titel: "Verpakkingsconcepten",
    sub: "Een complete merkbeleving",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 9.2 14 4.5l9.5 4.7L14 14 4.5 9.2Z" />
        <path d="M4.5 9.2v9.6L14 23.5l9.5-4.7V9.2M14 14v9.5" />
      </svg>
    ),
  },
  {
    titel: "Branded productsets",
    sub: "Alles in één stijl",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="14.5" width="8" height="9" rx="1" />
        <rect x="16.5" y="14.5" width="8" height="9" rx="1" />
        <rect x="10" y="4.5" width="8" height="9" rx="1" />
      </svg>
    ),
  },
];

export default function MeerMogelijkheden() {
  return (
    <section id="meer-mogelijkheden" className="scroll-mt-20 bg-onyx px-6 py-24 text-pearl md:px-16 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal><span className="eyebrow text-bronze">More than hydrodipping</span></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
            More is <span className="italic text-bronze">possible.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-6 max-w-xl text-pearl/65 md:text-lg">
            Soms vraagt een idee om meer dan alleen een dip. Bij DipQueen denken we verder dan de
            afwerking alleen. We combineren creativiteit, productontwikkeling en verschillende
            productietechnieken om jouw ideeën te vertalen naar een compleet en onderscheidend
            eindproduct.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
        {MOGELIJKHEDEN.map((item, i) => (
          <Reveal key={item.titel} delay={i * 60}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-bronze/40 text-bronze">
                {item.icon}
              </div>
              <div>
                <h3 className="font-display text-lg text-pearl">{item.titel}</h3>
                <p className="mt-1 text-sm text-pearl/55">{item.sub}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mx-auto mt-16 max-w-md text-center">
          <div className="mx-auto h-px w-16 bg-bronze/40" />
          <p className="mt-8 font-display text-xl italic text-bronze md:text-2xl">
            One creative partner. Endless possibilities.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
