"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <header id="hero" className="relative min-h-screen flex items-center pt-24 px-8 md:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 w-full items-center">
        {/* Left column */}
        <motion.div
          className="md:col-span-6 z-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6 font-body not-italic">
            The Season Premiere
          </span>

          <h1 className="text-7xl md:text-8xl lg:text-9xl text-primary leading-[0.9] mb-8">
            Trust the <br />
            <span className="italic font-light">Palates</span> <br />
            You Know
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant max-w-lg mb-12 leading-relaxed font-body not-italic">
            Moving beyond anonymous reviews. A social culinary journal designed
            for those who value intimacy, lineage, and the shared joy of a
            trusted recipe.
          </p>

          {status === "success" ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-base font-medium text-primary font-body not-italic"
            >
              You&apos;re on the list. We&apos;ll be in touch.
            </motion.p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-md"
            >
              <input
                type="email"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-6 py-4 rounded-xl bg-surface-container border-none focus:outline-none focus:ring-2 focus:ring-tertiary transition-all font-body text-on-surface placeholder:text-outline"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold font-body hover:bg-primary-container transition-colors shadow-lg disabled:opacity-70"
              >
                {status === "loading" ? "Joining…" : "Join Season"}
              </button>
            </form>
          )}

          <p className="mt-4 text-xs text-outline font-medium font-body not-italic">
            Join other curators waiting for the first vintage.
          </p>
        </motion.div>

        {/* Right column — image cards */}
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

          {/* Floating recipe card */}
          <div className="absolute top-1/2 left-[-10%] w-64 h-80 bg-surface-container-lowest p-4 rounded-xl shadow-2xl transform -rotate-6 hidden lg:block">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqzLwPiu9RB7j7xUYoZSm-b7vPqhbfD7U3GNCQbvRGOf2MytZn1Int2y_IrN9Ct2bPjwlqtcI8ysmxxeVffW7UOyYDMsp8k9rlRJns9dhx73KJrnjXSaQ7TfyFw0PpvvKGBn09r6NEFCJhdyHW2iG5vcSjnIqRoSmkPG3Jp1jNKaq9GowfhobTyTy0kx1rlZ-tgt5fJkT2xm-8FOWFUUYk2TrN_UKJ6tqea4vlS4XYNJN5KqQ1-No7bzW14gL6kzDHWGGavlrimXk"
              alt="Close-up of a handwritten recipe card with splatters of olive oil and elegant cursive handwriting"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="mt-4 text-center">
              <p className="font-headline italic text-primary text-sm">Nonna&apos;s Sunday Sauce</p>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
