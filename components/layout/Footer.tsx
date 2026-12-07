export default function Footer() {
  return (
    <footer className="bg-onyx">
      <div className="flex flex-col items-center justify-between gap-8 px-6 py-14 md:flex-row md:px-12">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <img
            src="/dipqueen-logo-mark.png"
            alt="DipQueen"
            className="h-10 w-auto brightness-0 invert"
          />
          <span className="text-[11px] tracking-[0.1em] text-pearl/45">
            PREMIUM FINISHES. MULTI DIPPED.
          </span>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 text-sm text-pearl/70 md:gap-8">
          <a href="#wat-we-doen" className="hover:text-pearl">
            Wat we doen
          </a>
          <a href="#proces" className="hover:text-pearl">
            Het proces
          </a>
          <a href="#showroom" className="hover:text-pearl">
            Showroom
          </a>
          <a href="#offerte" className="hover:text-pearl">
            Contact
          </a>
        </nav>
        <div className="flex gap-5 text-xs text-pearl/40">
          <a href="/privacy" className="hover:text-pearl/70">
            Privacy
          </a>
          <a href="/voorwaarden" className="hover:text-pearl/70">
            Voorwaarden
          </a>
        </div>
      </div>
    </footer>
  );
}
