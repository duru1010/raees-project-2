import Link from "next/link";
import { TEAM_PILLARS } from "@/data/siteData";
import { Users, ArrowRight } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-16 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B7B34]">
          Team Management
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1916]">
          Specialized Desks for Every Stage
        </h1>
        <p className="text-[#5C534C] text-lg">
          Dedicated specialists oversee transactions, legal verification, turnkey
          interiors, and post-handover management.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {TEAM_PILLARS.map((pillar) => (
          <div
            key={pillar.role}
            className="p-7 rounded-2xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#9B7B34]/30 flex items-center justify-center text-[#731A15]">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1E1916]">
              {pillar.role}
            </h2>
            <p className="text-[#5C534C] leading-relaxed">{pillar.focus}</p>
          </div>
        ))}
      </div>

      <Link
        href="/contact"
        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#731A15] text-white font-semibold"
      >
        Connect With Our Desk <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
