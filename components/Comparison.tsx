export default function Comparison() {
  return (
    <section id="comparison" className="py-32 px-8 md:px-12 bg-surface-container-low relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-headline italic text-primary/5 select-none pointer-events-none whitespace-nowrap">
        Season Journal
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl text-primary mb-6">The Season Way</h2>
          <div className="w-24 h-1 bg-tertiary mx-auto opacity-20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/30 rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5">
          {/* Before Season */}
          <div className="bg-surface p-16 md:p-24">
            <div className="flex items-center gap-4 mb-8 text-outline">
              <span className="material-symbols-outlined text-4xl">block</span>
              <h3 className="text-2xl font-body font-bold uppercase tracking-widest italic opacity-50">
                Before Season
              </h3>
            </div>
            <ul className="space-y-8">
              {[
                {
                  title: "Anonymous Noise",
                  desc: 'Sorting through thousands of 1-star reviews because someone "didn\'t have eggs."',
                },
                {
                  title: "Digital Clutter",
                  desc: "Endless ads and life stories before you ever get to the actual ingredients.",
                },
                {
                  title: "Lost Connections",
                  desc: "Recipes scattered across bookmarks, screenshots, and stained scraps of paper.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-error mt-1">close</span>
                  <div>
                    <h4 className="font-bold text-lg mb-2 not-italic font-body">{item.title}</h4>
                    <p className="text-on-surface-variant font-body not-italic">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* A Season Life */}
          <div className="bg-surface-container-lowest p-16 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 pointer-events-none">
              <span className="material-symbols-outlined text-primary/10 text-[12rem] rotate-12 block">
                restaurant_menu
              </span>
            </div>
            <div className="flex items-center gap-4 mb-8 text-primary">
              <span className="material-symbols-outlined text-4xl">verified</span>
              <h3 className="text-2xl font-body font-bold uppercase tracking-widest italic">
                A Season Life
              </h3>
            </div>
            <ul className="space-y-8 relative z-10">
              {[
                {
                  title: "Trusted Palates",
                  desc: "Follow the cooks you actually know. If your best friend says it's good, it is.",
                },
                {
                  title: "Pure Intent",
                  desc: "Minimalist design that prioritizes the food and the process. No ads, no fluff.",
                },
                {
                  title: "Seasoned Heirlooms",
                  desc: "Build a digital library that grows with you and can be passed down to others.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary-container mt-1">
                    check_circle
                  </span>
                  <div>
                    <h4 className="font-bold text-lg mb-2 not-italic font-body">{item.title}</h4>
                    <p className="text-on-surface-variant font-body not-italic">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
