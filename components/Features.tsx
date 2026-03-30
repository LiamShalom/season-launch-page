"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="py-32 px-8 md:px-12" ref={ref}>
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-6xl text-primary mb-6 leading-tight">
              Your <span className="italic">Season Kitchen</span>
            </h2>
          </div>
          <p className="text-on-surface-variant text-lg font-medium font-body not-italic">
            Tools that feel like ingredients.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[900px]">
          {/* Digital Heirloom */}
          <motion.div
            className="md:col-span-7 bg-surface-container rounded-[2rem] p-12 flex flex-col justify-between group overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div>
              <span className="material-symbols-outlined text-tertiary text-5xl mb-6 block">
                history_edu
              </span>
              <h3 className="text-4xl text-primary mb-4">Season&apos;s Digital Heirloom</h3>
              <p className="text-lg text-on-surface-variant max-w-md font-body not-italic">
                Every recipe is a story. Tag by family member, occasion, or season. Never lose your
                mother&apos;s secret spice blend again.
              </p>
            </div>
            <div className="mt-12 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFR2Si7vNdgI8IC2XTPLg2S0e6MWm1N78FfNivaAiJ2p6xMI-vS2zrJddYXBY2ypcXRONP7CeYctRQsezC7f34grv5vas5yMeyjQOt-PQihe-4AZcSw68Sw27EwsU2aFeMpbr0Pg-yQ3RoECjJHft5JPHXMa7q-0_I8OYS89Ak7nrH6jEaktWneQMpMHr9PlgYEZR3icPFdSUZJr5vnB6t1Pf_tmd4BtjC2hHWMFOtC56V_4RoRKcvxUl3i5I-hmx8I6vym-MlJiU"
                alt="Artistic arrangement of vintage cooking tools and a stack of weathered cookbooks on a dark wood table"
                className="w-full h-80 object-cover rounded-t-[2rem]"
              />
            </div>
          </motion.div>

          {/* The Season Journal */}
          <motion.div
            className="md:col-span-5 bg-primary text-on-primary rounded-[2rem] p-12 flex flex-col justify-between relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary-fixed-dim text-5xl mb-6 block">
                menu_book
              </span>
              <h3 className="text-4xl mb-4 text-on-primary-container">The Season Journal</h3>
              <p className="text-lg opacity-80 font-body not-italic">
                Chronicle your culinary journey. Notes on what worked, what didn&apos;t, and what
                changed the second time around.
              </p>
            </div>

            <div className="bg-surface-container-lowest/10 backdrop-blur-md p-6 rounded-2xl mt-8 relative z-10">
              <p className="italic font-headline text-xl mb-4">
                &ldquo;Added an extra pinch of saffron — perfect with the grilled seabass.&rdquo;
              </p>
              <p className="text-xs uppercase tracking-widest font-bold font-body not-italic opacity-70">
                Entry #42 · Oct 12
              </p>
            </div>

            <div className="absolute bottom-0 right-0 opacity-10 scale-150 translate-x-1/4 translate-y-1/4 pointer-events-none">
              <span className="material-symbols-outlined text-[20rem]">edit_note</span>
            </div>
          </motion.div>

          {/* Smart Scraper */}
          <motion.div
            className="md:col-span-12 bg-secondary-container text-on-secondary-container rounded-[2rem] p-12 flex flex-col md:flex-row items-center gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <div className="md:w-1/2">
              <span className="material-symbols-outlined text-4xl mb-6 block">
                content_paste_search
              </span>
              <h3 className="text-4xl text-primary mb-4">Season Smart Scraper</h3>
              <p className="text-lg leading-relaxed font-body not-italic">
                Paste any URL. We strip the ads, the life stories, and the fluff, leaving you with
                only the ingredients and instructions you need. Pure, curated utility.
              </p>
            </div>
            <div className="md:w-1/2 flex gap-4 overflow-hidden">
              <div className="w-1/3 h-48 bg-surface rounded-xl flex items-center justify-center opacity-40 transform -rotate-6">
                <span className="material-symbols-outlined text-4xl">ad_off</span>
              </div>
              <div className="w-1/3 h-48 bg-surface rounded-xl flex items-center justify-center shadow-xl">
                <span className="material-symbols-outlined text-4xl text-primary">description</span>
              </div>
              <div className="w-1/3 h-48 bg-surface rounded-xl flex items-center justify-center opacity-40 transform rotate-6">
                <span className="material-symbols-outlined text-4xl">layers_clear</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
