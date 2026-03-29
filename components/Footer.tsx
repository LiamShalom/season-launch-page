export default function Footer() {
  return (
    <footer className="bg-[#f5f3ef] w-full rounded-t-[2rem] mt-20 border-t border-primary/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 md:px-12 py-16 max-w-[1440px] mx-auto w-full">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <span
              className="material-symbols-outlined text-primary text-2xl"
              style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
            >
              restaurant
            </span>
            <div className="text-2xl font-headline not-italic font-extrabold tracking-widest uppercase text-primary">
              SEASON
            </div>
          </div>
          <p className="text-sm font-body tracking-wide text-on-surface-variant leading-relaxed">
            A digital curator for the culinary world. Built for those who believe that recipes
            are more than just instructions — they are the Season of our lives.
          </p>
        </div>

        <div className="md:col-span-1">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-primary mb-6">
            Season Platform
          </h4>
          <ul className="space-y-4">
            {["Our Story", "The Journal", "The Community"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-on-surface-variant text-sm hover:text-primary underline decoration-from-font underline-offset-4 transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-primary mb-6">
            Policy
          </h4>
          <ul className="space-y-4">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-on-surface-variant text-sm hover:text-primary underline decoration-from-font underline-offset-4 transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-primary mb-6">
            Join Us
          </h4>
          <ul className="space-y-4">
            {["Instagram", "The Newsletter", "Contact Kitchen"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-on-surface-variant text-sm hover:text-primary underline decoration-from-font underline-offset-4 transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-8 md:px-12 py-8 border-t border-outline-variant/20 max-w-[1440px] mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-body tracking-wide text-on-surface-variant opacity-60">
          © 2026 THE CULINARY EDITORIAL | SEASON. All Rights Reserved.
        </p>
        <div className="flex gap-6">
          <span
            className="material-symbols-outlined text-primary/40 text-sm"
            style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
          >
            potted_plant
          </span>
          <span className="material-symbols-outlined text-primary/40 text-sm">skillet</span>
          <span className="material-symbols-outlined text-primary/40 text-sm">restaurant</span>
        </div>
      </div>
    </footer>
  );
}
