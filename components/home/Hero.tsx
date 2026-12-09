import { whatsappLink } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section className="relative bg-pearl pt-36 md:pt-44" id="top">
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 pb-20 text-center md:px-16 md:pb-28">
        <img
          src="/dipqueen-logo-full.png"
          alt="DipQueen, Premium Finishes. Multi Dipped."
          className="w-full max-w-[17rem] md:max-w-xs"
        />
        <p className="font-display text-xl italic text-bronze md:text-2xl">
          Jouw merk. Ondergedompeld in exclusiviteit.
        </p>
        <p className="max-w-xl text-onyx/65 md:text-lg">
          Elk patroon, elke kleur, elk logo: wij brengen het met hydro dipping aan op vrijwel
          ieder product. Van een enkel proefstuk tot een complete zakelijke serie, altijd met een
          afwerking die exclusief aanvoelt.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink("Hoi DipQueen! Ik wil graag meer weten over de mogelijkheden.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Appen met DipQueen
          </a>
          <a href="#wat-we-doen" className="btn-outline-light">
            Bekijk wat we doen
          </a>
        </div>
      </div>

      {/* Golf-overgang naar de bronzen swirl-band, zelfde opbouw als de flyer */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-px text-pearl">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="h-10 w-full md:h-16"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,32L80,37.3C160,43,320,53,480,48C640,43,800,21,960,16C1120,11,1280,21,1360,26.7L1440,32L1440,100L0,100Z"
          />
        </svg>
      </div>

      <div
        className="relative flex h-[200px] w-full items-center justify-center bg-cover bg-center md:h-[260px]"
        style={{ backgroundImage: "url('/hero-swirl.webp')" }}
      >
        <div className="absolute inset-0 bg-onyx/20" aria-hidden="true" />
        <p className="relative z-10 max-w-3xl px-6 text-center text-[0.7rem] uppercase leading-relaxed tracking-[0.22em] text-pearl md:text-sm">
          Hydro Dipping · Custom Finishes · B2B Solutions
          <br />
          Corporate Gifts · Lifestyle · Industrial · Events
        </p>
      </div>
    </section>
  );
}
