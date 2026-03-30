"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const bullets = [
  {
    icon: "do_not_disturb_on",
    title: "Zero algorithmic noise",
    desc: "No engagement-farming feed. You see what the people you follow are actually cooking — nothing more.",
  },
  {
    icon: "lock",
    title: "Privacy by design",
    desc: "Your recipes and journals are yours. Share what you choose, keep the rest as a private heirloom.",
  },
  {
    icon: "history_edu",
    title: "High-fidelity recipe preservation",
    desc: "Ingredients, ratios, technique notes, and the story behind the dish — captured in full, never truncated.",
  },
];

export default function QuietConnection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="quiet-connection"
      className="py-32 px-8 md:px-12"
      ref={ref}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        {/* Left column */}
        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-6xl text-primary leading-tight mb-8">
            A Kitchen Designed for{" "}
            <span className="italic">Quiet Connection.</span>
          </h2>
          <p className="text-on-surface-variant font-body not-italic text-lg leading-relaxed mb-12">
            Season isn&apos;t built to keep you scrolling. It&apos;s built to help you
            cook better, remember more, and share the table with people you
            actually know.
          </p>
          <ul className="space-y-10">
            {bullets.map((b, i) => (
              <motion.li
                key={b.title}
                className="flex items-start gap-5"
                initial={{ opacity: 0, x: -16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: "easeOut" }}
              >
                <span className="material-symbols-outlined text-tertiary mt-1 text-2xl shrink-0">
                  {b.icon}
                </span>
                <div>
                  <h4 className="font-bold text-lg text-primary mb-1 font-body not-italic">
                    {b.title}
                  </h4>
                  <p className="text-on-surface-variant font-body not-italic leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right column — 2×2 mosaic */}
        <motion.div
          className="md:col-span-7 grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          {/* Top-left: square food image */}
          <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-low">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS_PpBa0BXT1adr-kzgd0-BEw-MNtO03cN-a3RLHSr5vQ2dqSlWvQK59wtc-kBSSZpJGezlC1EmhNymg4CkbXsSvbbmBtP1ljUyfJ_ArWJGrxtDrxqLt9XBiO4sN5a4PYkTQ9hpKNJFh56BwXgs8G-qvIknjL2QH7maK-7g3V-1eei70FfkTgP_XkMmGZN4EiKY_dfo5Fsc6gIuLUwl8wH0H77cutpIMbJEkM_uczC9FoajVI6H_TdLhf_h8Nj2RvWyP_o6KJwf50"
              alt="Top-down flat lay of raw ingredients on marble"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top-right: Ingredient Integrity card */}
          <div className="aspect-square rounded-2xl bg-surface-container-low p-8 flex flex-col justify-between">
            <span className="material-symbols-outlined text-tertiary text-3xl">
              science
            </span>
            <div>
              <h3 className="font-headline italic text-primary text-2xl mb-3">
                Ingredient Integrity
              </h3>
              <p className="text-on-surface-variant font-body not-italic text-sm leading-relaxed">
                Every import strips ads, life stories, and tracking pixels.
                Pure recipe data, nothing else.
              </p>
            </div>
          </div>

          {/* Bottom-left: The Shared Table dark card */}
          <div className="aspect-square rounded-2xl bg-primary p-8 flex flex-col justify-between">
            <span className="material-symbols-outlined text-on-primary/60 text-3xl">
              table_restaurant
            </span>
            <div>
              <h3 className="font-headline italic text-on-primary text-2xl mb-3">
                The Shared Table
              </h3>
              <p className="text-on-primary/70 font-body not-italic text-sm leading-relaxed">
                Cook the same dish as a friend across the country. Leave
                notes. Build a shared version together.
              </p>
            </div>
          </div>

          {/* Bottom-right: tall food spread image */}
          <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-low">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5UADkxFbKX1UkeWrd3v7m_WCtzJ-tppLUoBAdSpXjjvuNFYPA5UZU-hDz9cxWcRZsaPS4dyOs1W005BM1gKfUrkiiM820VG4_b0goQD_wRiV_jn1n9Rd-3LWosyanWQOJdYLbogOjSXcf4dHH6Lo9Bg5hoR2kyh3zf4XdFrjFQ3rKgq9rrgUR1BXFxvMsFivSB4wyecWctxEvTJnCPX6eMtfC9Xx46-BG6O6uxoJf-7yEesWHEJoDr6XJDQISmswWLfMkXe9FnLA"
              alt="Friends dining together around a table with Mediterranean food"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
