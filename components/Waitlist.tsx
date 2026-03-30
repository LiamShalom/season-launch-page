"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="py-32 px-8 md:px-12">
      <div className="max-w-[1000px] mx-auto bg-surface-container-lowest rounded-[3rem] p-16 md:p-32 text-center relative overflow-hidden border border-primary/5">
        {/* Subtle texture overlay */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANclFbTyAk93N8HtTVu4a52LFCRZn3YjkIYRd1J0r4SDe8fCO_20nvRwEwED8AXgu7f49XWuVnnNshcgwz1qKraoLiKYBl55Z--41T8P7bXshjr9f-IOA4HdJy9mefzoSNHWhktAZJ-q53nWddSnT8Hn7qh2Gq6p3M9WxC0u06KtA6HGTQHj-q23Qv-zlX7qwIy8MahEzfv25c585ISvHqJ4G8lK4cYa0HtgM2Fhgx7MkGC1gdZtYDcdj9tYcEZ7BFNjVnAXzrkiA"
            alt="Subtle linen texture"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-5xl md:text-7xl text-primary mb-8 relative z-10">
          Cook with people <br />
          <span className="italic">you actually trust</span>
        </h2>

        <p className="text-xl text-on-surface-variant max-w-xl mx-auto mb-12 font-body not-italic relative z-10">
          Join the waitlist for Season — the social recipe network where every
          recommendation comes from someone whose taste you already know.
          Opening kitchen by kitchen.
        </p>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.p
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg font-medium text-primary font-body not-italic relative z-10"
            >
              You&apos;re on the list. We&apos;ll be in touch.
            </motion.p>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative z-10"
            >
              <input
                type="email"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-8 py-5 rounded-full bg-surface-container border-none focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-inner font-body text-on-surface placeholder:text-outline"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-primary text-on-primary px-10 py-5 rounded-full font-bold font-body hover:scale-105 transition-transform shadow-xl shadow-primary/20 disabled:opacity-70"
              >
                {status === "loading" ? "Joining…" : "Join the Network"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {status === "error" && (
          <p className="mt-3 text-xs text-error font-body not-italic relative z-10">{errorMsg}</p>
        )}

        <div className="mt-16 flex justify-center gap-12 opacity-60 grayscale brightness-75 relative z-10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-on-surface text-base">star</span>
            <span className="font-bold text-sm tracking-tighter font-body not-italic text-on-surface">
              SEASON EST. 2026
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-on-surface text-base">group</span>
            <span className="font-bold text-sm tracking-tighter font-body not-italic text-on-surface">
              TRUST-FIRST
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-on-surface text-base">eco</span>
            <span className="font-bold text-sm tracking-tighter font-body not-italic text-on-surface">
              NO ADS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
