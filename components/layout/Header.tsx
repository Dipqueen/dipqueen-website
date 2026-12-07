export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-onyx/10 bg-pearl/90 px-6 py-4 backdrop-blur-sm md:px-12">
      <a href="/" className="flex items-center">
        <img src="/dipqueen-logo-mark.png" alt="DipQueen" className="h-10 w-auto" />
      </a>
      <a
        href="#offerte"
        className="border border-onyx/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-onyx transition-colors hover:border-onyx hover:bg-onyx hover:text-pearl"
      >
        Vraag offerte aan
      </a>
    </header>
  );
}
