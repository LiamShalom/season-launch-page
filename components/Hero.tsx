"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <header id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 px-8 md:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 w-full items-center">
        {/* Left column */}
        <motion.div
          className="md:col-span-6 z-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block px-5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-8 font-body not-italic">
            The Future of Food Social
          </span>

          <h1 className="not-italic font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] text-primary leading-[0.92] mb-10">
            Trust the<br />
            Palates<br />
            <span className="italic font-normal text-tertiary">You Know</span>
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant max-w-lg mb-12 leading-relaxed font-body not-italic">
            Season is a trust-first culinary network. No anonymous critics, just the recipes and
            techniques shared between friends, family, and the chefs you admire.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-bold font-body hover:bg-primary-container transition-colors shadow-lg"
            >
              Request Invite
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
            </a>
            <a
              href="#features"
              className="inline-flex items-center bg-surface-container text-on-surface px-8 py-4 rounded-full font-bold font-body hover:bg-surface-container-high transition-colors"
            >
              See the Journal
            </a>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          className="md:col-span-6 relative h-[600px] md:h-[800px] hidden md:block"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        >
          {/* Main large card */}
          <div className="absolute inset-0 bg-surface-container-low rounded-[4rem] overflow-hidden transform rotate-2">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuQpNK6UtKtYXEG3EMK1JAEqIEyx6X5jxdwiU62BYm8QqFN9Ztjl22-xSAVPzz8p3lESKha3lW8jUpNCUAEFJk-jQVkD0VZJTRZEbUv7mcOQv0V-mal7tWFCVRK7onT_hwXy9snHJU4Usd9mZXAe_qrgAOqVn04RFwVuaT4y-kPR0sNPSD5Wlz1ls_bkAoD7Ob6ElFdM6t1uoqUyRNMGMpYBBq_FmYyQMNy627awAkCBR-yPHw0KeP7L-OzoZq0Qx4uiAo_8YjdwM"
              alt="Top-down shot of a rustic kitchen table with scattered flour, wooden rolling pin, and fresh herbs in soft morning light"
              className="w-full h-full object-cover opacity-90 mix-blend-multiply"
            />
          </div>

          {/* Floating friend activity card */}
          <div className="absolute top-1/2 left-[-10%] w-72 bg-surface-container-lowest p-5 rounded-2xl shadow-2xl transform -rotate-3 hidden lg:block">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-xs font-bold text-on-secondary-container font-body">
                S
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface font-body not-italic">Sarah M.</p>
                <p className="text-xs text-outline font-body not-italic">just cooked this</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <span className="material-symbols-outlined text-tertiary text-sm">star</span>
                <span className="text-sm font-bold text-primary font-body not-italic">4.8</span>
              </div>
            </div>
            <p className="font-headline italic text-primary text-sm mb-2">Nonna&apos;s Sunday Sauce</p>
            <p className="text-xs text-outline font-body not-italic">&ldquo;Added extra basil — perfect. Will make weekly.&rdquo;</p>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
