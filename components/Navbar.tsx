"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-lg">
      <div className="flex justify-between items-center px-8 md:px-12 py-6 max-w-[1440px] mx-auto w-full">
        <div className="flex items-center gap-3">
          <span
            className="material-symbols-outlined text-primary text-4xl"
            style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
          >
            restaurant_menu
          </span>
          <div className="text-3xl font-headline not-italic font-extrabold tracking-widest uppercase text-primary">
            SEASON
          </div>
        </div>

        <div className="hidden md:flex gap-10 items-center">
          <a
            href="#hero"
            className="text-primary border-b border-primary pb-1 font-medium font-headline italic text-lg tracking-tight"
          >
            Our Story
          </a>
          <a
            href="#comparison"
            className="text-on-surface-variant hover:text-primary transition-colors font-headline italic text-lg tracking-tight"
          >
            The Journal
          </a>
          <a
            href="#features"
            className="text-on-surface-variant hover:text-primary transition-colors font-headline italic text-lg tracking-tight"
          >
            Shop
          </a>
          <a
            href="#waitlist"
            className="text-on-surface-variant hover:text-primary transition-colors font-headline italic text-lg tracking-tight"
          >
            Archives
          </a>
        </div>

        <a
          href="#waitlist"
          className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 md:px-8 py-3 rounded-full font-label font-semibold text-sm hover:opacity-90 transition-all active:scale-95"
        >
          Join Waitlist
        </a>
      </div>
    </nav>
  );
}
