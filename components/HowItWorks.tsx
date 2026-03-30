"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    icon: "add_a_photo",
    title: "Post a meal",
    description:
      "Log what you cooked with photos, your honest rating, and notes — what worked, what you'd change, how long it actually took.",
  },
  {
    number: "02",
    icon: "group",
    title: "Follow people you trust",
    description:
      "Connect with friends, family, and taste-similar cooks. Your feed fills with what they're actually making and loving — not what an algorithm thinks you want to see.",
  },
  {
    number: "03",
    icon: "hub",
    title: "Discover through trust",
    description:
      "Every recipe you see carries a name you know. A 4★ from your best friend is worth more than a 4.9★ from ten thousand strangers.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-24 px-8 md:px-12 bg-primary" ref={ref}>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl text-on-primary max-w-sm">
            How Season works
          </h2>
          <p className="text-on-primary/60 text-base font-body not-italic mt-4 md:mt-0">
            Three steps. One social loop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-on-primary/10 rounded-[2rem] overflow-hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="bg-primary-container p-10 md:p-12 flex flex-col gap-6 first:rounded-tl-[2rem] first:rounded-bl-[2rem] last:rounded-tr-[2rem] last:rounded-br-[2rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-5xl font-headline italic text-on-primary-container/20 leading-none">
                  {step.number}
                </span>
                <span className="material-symbols-outlined text-on-primary-container/60 text-3xl">
                  {step.icon}
                </span>
              </div>
              <div>
                <h3 className="text-2xl text-on-primary-container mb-3">{step.title}</h3>
                <p className="text-on-primary-container/70 font-body not-italic leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
