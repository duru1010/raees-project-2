"use client";

import { useState } from "react";
import { PUNE_LOCALITIES, TESTIMONIALS, FAQS } from "@/data/siteData";
import { MapPin, Quote, ChevronDown } from "lucide-react";

export function MarketInsightsSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-20 max-w-7xl mx-auto px-5 space-y-16">
      {/* Pune Localities */}
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9B7B34]">
            Micro-Market Data
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Pune Locality Snapshots
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PUNE_LOCALITIES.map((loc) => (
            <div
              key={loc.name}
              className="p-6 rounded-2xl bg-white dark:bg-[#FFFFFF] border border-[#731A15]/15 dark:border-amber-600/15 shadow-sm hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center gap-2 text-[#731A15] dark:text-teal-300 font-semibold">
                <MapPin className="w-4 h-4 text-[#9B7B34]" />
                <span>{loc.name}</span>
              </div>
              <div className="text-xl font-bold mt-3 text-[#9B7B34]">
                {loc.avgRate}
              </div>
              <div className="text-xs text-[#4B5E5A] dark:text-teal-100/70 mt-1">
                {loc.demand}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials + FAQ */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold">
            Client Stories
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-2xl bg-white dark:bg-[#FFFFFF] border border-[#731A15]/15 dark:border-amber-600/15 space-y-3"
              >
                <Quote className="w-5 h-5 text-[#9B7B34]" />
                <p className="text-sm text-[#4B5E5A] dark:text-teal-100/80 leading-relaxed">
                  “{t.quote}”
                </p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-[#731A15] dark:text-teal-300">
                    {t.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold">
            Quick FAQs
          </h3>
          <div className="space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white dark:bg-[#FFFFFF] border border-[#731A15]/15 dark:border-amber-600/15 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#9B7B34] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#4B5E5A] dark:text-teal-100/75 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
