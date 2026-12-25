"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/siteData";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 max-w-7xl mx-auto px-5">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div className="max-w-2xl">
          <p className="text-[#9B7B34] text-xs font-semibold uppercase tracking-widest mb-2">
            Our Services
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#241714]">
            Complete Real Estate & Design Solutions
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#731A15] hover:text-[#9B7B34]"
        >
          View All Services <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            whileHover={{ y: -5 }}
          >
            <Link
              href={`/services/${service.slug}`}
              className="group block h-full p-6 rounded-2xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/20 hover:border-[#731A15]/45 shadow-sm hover:shadow-soft transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#9B7B34]/25 text-[#731A15]">
                  {service.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9B7B34] group-hover:text-[#731A15] transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#241714] group-hover:text-[#731A15] transition-colors">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-[#4B5E5A] leading-relaxed">
                {service.desc}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
