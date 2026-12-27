import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, Palette } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

const service = SERVICES.find((s) => s.slug === "interior-design")!;
const otherServices = SERVICES.filter((s) => s.slug !== "interior-design");

const INTERIOR_OFFERINGS = [
  {
    title: "Residential Interiors",
    description:
      "Warm, daylight-focused living rooms, modular kitchens, custom wardrobes, and lighting layouts tailored to your family's lifestyle.",
  },
  {
    title: "Office & Commercial Fit-Outs",
    description:
      "Ergonomic workspaces, acoustic planning, reception areas, and brand-aligned commercial finishes built on schedule.",
  },
  {
    title: "Hospitality & Retail Spaces",
    description:
      "Inviting guest experiences with durable materials, ambient lighting, and cohesive architectural detailing.",
  },
  {
    title: "Rental-Ready Furnishing",
    description:
      "Practical, ready-to-move furnishing packages designed for quick tenant onboarding and low long-term maintenance.",
  },
];

export default function InteriorDesignPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-14 space-y-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A413A]">
        <Link href="/" className="hover:text-[#731A15]">Home</Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#731A15]">Services</Link>
        <span>/</span>
        <span className="text-[#731A15] font-semibold">{service.title}</span>
      </div>

      {/* Hero */}
      <section className="rounded-3xl bg-white border border-[#9B7B34]/25 p-8 sm:p-10 shadow-sm space-y-5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#FAF7F2] text-[#9B7B34] border border-[#9B7B34]/30">
          {service.tag}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#1E1916]">
          {service.title}
        </h1>
        <p className="text-lg text-[#4A413A] max-w-3xl leading-relaxed">
          {service.desc}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
          {/* <a
            href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#9B7B34]/40 bg-[#FAF7F2] text-[#731A15] font-semibold"
          >
            <Phone className="w-4 h-4" /> {COMPANY_INFO.phonePrimary}
          </a> */}
        </div>
      </section>

      {/* Highlights */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1916]">
          Key Highlights
        </h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {service.highlights.map((item) => (
            <div
              key={item}
              className="p-6 rounded-2xl bg-white border border-[#9B7B34]/25 flex items-start gap-3 shadow-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0 mt-0.5" />
              <span className="text-[#2C241F] font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Offerings */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Palette className="w-6 h-6 text-[#9B7B34]" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1916]">
            Interior Design Specialities
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {INTERIOR_OFFERINGS.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-2.5"
            >
              <h3 className="text-xl font-bold text-[#731A15]">{item.title}</h3>
              <p className="text-[#4A413A] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Services */}
      <section className="rounded-3xl bg-[#FAF7F2] border border-[#9B7B34]/25 p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h3 className="text-lg font-bold text-[#1E1916]">Explore Other Services</h3>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#731A15]"
          >
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="px-4 py-2 rounded-xl bg-white border border-[#9B7B34]/30 text-sm font-medium text-[#2C241F] hover:border-[#731A15] hover:text-[#731A15] transition"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}