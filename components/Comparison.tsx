export default function Comparison() {
  return (
    <section id="comparison" className="py-32 px-8 md:px-12 bg-surface-container-low relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-headline italic text-primary/5 select-none pointer-events-none whitespace-nowrap">
        Season Journal
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl text-primary mb-6">A Different Approach</h2>
          <p className="text-on-surface-variant font-body not-italic text-lg max-w-xl mx-auto">
            Most recipe and social cooking apps were built around content. Season is built around people —
            specifically, the ones whose taste you already trust.
          </p>
          <div className="w-24 h-1 bg-tertiary mx-auto opacity-20 mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/30 rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5">
          {/* Pepper */}
          <div className="bg-surface p-8 md:p-16 lg:p-24">
            <div className="flex items-center gap-4 mb-8 text-outline">
              <span className="material-symbols-outlined text-4xl">apps</span>
              <h3 className="text-2xl font-body font-bold uppercase tracking-widest italic opacity-50">
                Current Apps
              </h3>
            </div>
            <ul className="space-y-8">
              {[
                {
                  title: "Content-first discovery",
                  desc: "Most apps surface recipes based on trending posts and follower counts. What goes viral has little to do with what you'll actually enjoy cooking.",
                },
                {
                  title: "Anonymous ratings",
                  desc: "Aggregate star ratings collapse thousands of different palates, budgets, and skill levels into a single number — useful for no one in particular.",
                },
                {
                  title: "Collections, not a cookbook",
                  desc: "Saving recipes is easy. Building a living record of what you've actually cooked, rated, and refined over time is something most apps don't support.",
                },
                {
                  title: "No sense of personal taste",
                  desc: "Apps don't learn what you love or connect you with people who cook like you. Every recommendation feels generic because it is.",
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

          {/* Season */}
          <div className="bg-surface-container-lowest p-8 md:p-16 lg:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 pointer-events-none">
              <span className="material-symbols-outlined text-primary/10 text-[12rem] rotate-12 block">
                restaurant_menu
              </span>
            </div>
            <div className="flex items-center gap-4 mb-8 text-primary">
              <span className="material-symbols-outlined text-4xl">verified</span>
              <h3 className="text-2xl font-body font-bold uppercase tracking-widest italic">
                Season
              </h3>
            </div>
            <ul className="space-y-8 relative z-10">
              {[
                {
                  title: "Trust-ranked feed",
                  desc: "Your feed is sorted by relationship strength and taste similarity — not engagement metrics. Friends first, then cooks who share your palate.",
                },
                {
                  title: "Log-first personal cookbook",
                  desc: "Every meal you cook becomes a rated, tagged, searchable entry in your cookbook — complete with photos, notes, and an honest self-rating.",
                },
                {
                  title: "Ratings from your people",
                  desc: "When your best friend gives a recipe 4 stars, that means something. Season anchors every rating to a real person whose taste you know.",
                },
                {
                  title: "Taste profile matching",
                  desc: "Season learns what you love and connects you with cooks who share your preferences — the same mechanism that makes Beli's restaurant feed feel personal.",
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
