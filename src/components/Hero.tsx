"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { STATS } from "@/data/siteData";

export function Hero({ onBookVisit }: { onBookVisit: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[82vh] flex items-center overflow-hidden"
    >
      {/* Ambient Glow Effects */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-600/20 dark:bg-teal-500/15 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-amber-400/20 dark:bg-amber-500/10 blur-3xl" />

      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80"
          alt="Pune Architecture"
          className="w-full h-full object-cover opacity-15 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/95 via-[#FAF7F2]/75 to-white/60 dark:from-[#FAF7F2]/95 dark:via-[#FAF7F2]/80 dark:to-[#FFFFFF]/70" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-5 py-16 space-y-12 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#731A15]/10 dark:bg-amber-600/15 border border-[#9B7B34]/40 text-[#731A15] dark:text-amber-300 text-xs font-semibold tracking-wider uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9B7B34]" />
              Ethical Real Estate & Interiors • Pune
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-serif text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08]"
            >
              Modern Living With{" "}
              <span className="bg-gradient-to-r from-[#731A15] via-[#14B8A6] to-[#9B7B34] bg-clip-text text-transparent">
                Emerald Trust
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-[#4B5E5A] dark:text-teal-100/75 text-lg max-w-2xl leading-relaxed"
            >
              RaeesRoyal Pvt. Ltd. delivers customer delight across residential &
              commercial real estate, re-development, bespoke interior design, and
              managed property rentals in Kothrud and across Pune.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#731A15] to-[#8F241E] text-white font-semibold hover:brightness-110 transition shadow-soft"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                onClick={onBookVisit}
                className="px-6 py-3.5 rounded-xl border border-[#9B7B34]/50 bg-white dark:bg-[#FFFFFF] text-[#731A15] dark:text-amber-300 hover:bg-[#731A15]/5 transition font-semibold"
              >
                Book Consultation
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 rounded-3xl p-7 bg-white/90 dark:bg-[#FFFFFF]/90 border border-[#731A15]/20 dark:border-amber-600/20 shadow-glow backdrop-blur-xl space-y-5"
          >
            <div className="flex items-center gap-3 text-[#731A15] dark:text-teal-300">
              <div className="p-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#FAF7F2] border border-[#9B7B34]/30">
                <ShieldCheck className="w-6 h-6 text-[#9B7B34]" />
              </div>
              <span className="font-semibold text-base">Why Clients Choose Us</span>
            </div>
            <p className="text-sm text-[#4B5E5A] dark:text-teal-100/75 leading-relaxed">
              Clear documentation, transparent negotiations, managed rentals for
              professionals, and end-to-end interior execution without compromise
              on ethics.
            </p>
            <Link
              href="/about"
              className="block text-center text-sm font-semibold text-[#731A15] dark:text-amber-300 hover:underline"
            >
              Read Our Story, Localities & Reviews →
            </Link>
          </motion.div>
        </div>

        {/* Live Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="p-5 rounded-2xl bg-white/85 dark:bg-[#FFFFFF]/85 border border-[#731A15]/15 dark:border-amber-600/15 backdrop-blur-md"
            >
              <div className="text-2xl sm:text-3xl font-bold text-[#731A15] dark:text-teal-300">
                {s.value}
              </div>
              <div className="text-xs text-[#4B5E5A] dark:text-teal-100/65 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
