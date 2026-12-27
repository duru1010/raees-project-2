"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Phone, Mail, X } from "lucide-react";
import { COMPANY_INFO, VALUES } from "@/data/siteData";

export function ValuesSection() {
  return (
    <section id="values" className="py-20 max-w-7xl mx-auto px-5">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-[#9B7B34] text-xs font-semibold uppercase tracking-widest">
            Core Values
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241714]">
            Ethics First, Customer Delight Always
          </h2>
          <p className="text-[#4B5E5A] leading-relaxed">
            Whether you are a landlord, tenant, investor, or business owner, our
            culture is built on clarity and accountability.
          </p>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {VALUES.map((val, i) => (
            <motion.div
              key={val}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/20 shadow-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-[#1A2E2B]">{val}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#FFFFFF] border-t border-[#9B7B34]/20">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-[#9B7B34] text-xs font-semibold uppercase tracking-widest">
            Contact Us
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241714]">
            Visit Our Kothrud Office
          </h2>
          <div className="space-y-4 text-sm text-[#32423F]">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            {/* <div className="flex gap-3">
              <Phone className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>
                {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
              </span>
            </div> */}
            <div className="flex gap-3">
              <Mail className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>{COMPANY_INFO.emails.join(" • ")}</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border border-[#9B7B34]/25 space-y-4 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/30 focus:border-[#731A15] outline-none text-[#241714]"
            />
            <input
              required
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/30 focus:border-[#731A15] outline-none text-[#241714]"
            />
          </div>
          <input
            defaultValue={defaultSubject}
            placeholder="Requirement (Buy, Rent, Interior, Re-Development)"
            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/30 focus:border-[#731A15] outline-none text-[#241714]"
          />
          <textarea
            rows={4}
            placeholder="Tell us your budget, preferred Pune locality, or timeline..."
            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/30 focus:border-[#731A15] outline-none text-[#241714]"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition shadow-soft"
          >
            {sent ? "Inquiry Recorded ✓" : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}

export function PostPropertyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#241714]/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#FFFFFF] border border-[#9B7B34]/35 p-6 sm:p-7 relative shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4B5E5A] hover:text-[#731A15]"
          aria-label="Close modal"
        >
          <X />
        </button>
        <h3 className="font-serif text-2xl font-bold text-[#731A15] mb-1">
          Post Your Property
        </h3>
        <p className="text-sm text-[#4B5E5A] mb-5">
          List a flat, villa, commercial unit, or land for sale/rent with RaeesRoyal.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Owner / Landlord Name"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9B7B34]/30 outline-none focus:border-[#731A15]"
          />
          <input
            required
            placeholder="Locality (e.g., Kothrud, Baner, Bavdhan)"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9B7B34]/30 outline-none focus:border-[#731A15]"
          />
          <input
            required
            placeholder="Expected Price or Monthly Rent"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9B7B34]/30 outline-none focus:border-[#731A15]"
          />
          <button className="w-full py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition">
            {submitted ? "Submitted for Review ✓" : "Submit Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}
