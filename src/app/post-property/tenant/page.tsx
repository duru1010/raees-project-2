"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2, Home, Layers, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

const HOUSE_TYPES = [
  "Apartment / Flat",
  "Villa / Bungalow",
  "Independent House",
  "Service Apartment",
  "PG / Co-Living",
];

const PROPERTY_TYPES = [
  "Furnished",
  "Semi-Furnished",
  "Unfurnished",
  "Corporate / Managed Rental",
];

const BEDROOM_TYPES = [
  "1 RK",
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4+ BHK",
];

export default function PostPropertyTenantPage() {
  const [step, setStep] = useState<"form" | "summary">("form");
  const [houseType, setHouseType] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [bedroomType, setBedroomType] = useState("");
  const [lookingHouse, setLookingHouse] = useState("");
  const [error, setError] = useState("");

  function handleNext(e: FormEvent) {
    e.preventDefault();
    if (!houseType || !propertyType || !bedroomType) {
      setError(
        "Please select House Type, Property Type, and Bedroom Type before clicking Next."
      );
      return;
    }
    setError("");
    setStep("summary");
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-14 space-y-12">
      {/* Header / Intro */}
      <section className="rounded-3xl bg-white border border-[#9B7B34]/25 p-8 sm:p-10 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#FAF7F2] text-[#9B7B34] border border-[#9B7B34]/30">
            Property Tenant • Properties
          </span>
          <Link
            href="/post-property?role=landlord"
            className="text-sm font-semibold text-[#731A15] hover:text-[#9B7B34] transition"
          >
            Switch to Landlord →
          </Link>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#1E1916]">
          Property Tenant
        </h1>

        <p className="text-lg text-[#4A413A] max-w-4xl leading-relaxed">
          RaessRoyal is bringing technology based solution for house owners for listing their flats for rent in Pune. We have corporate tie ups for renting the service apartments in Pune. House owners can rent their furnished apartments for rent in Pune without worries. We do tenants verification and screening as importunate. You can relax and keep trace of invoices and other minutiae.
        </p>
      </section>

      {/* Rent Out Space + Interactive Form */}
      <section className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="rounded-3xl bg-[#731A15] text-white p-8 space-y-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F4E6C8]">
            Tenant
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Rent Out Space
          </h2>
          <p className="text-white/90 leading-relaxed">
            RaessRoyal lets you make money renting out your place
          </p>
          <ul className="space-y-2.5 pt-2 text-sm text-white/90">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F4E6C8] shrink-0 mt-0.5" />
              <span>Corporate tie-ups &amp; service apartments in Pune</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F4E6C8] shrink-0 mt-0.5" />
              <span>Tenant verification and screening</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#F4E6C8] shrink-0 mt-0.5" />
              <span>Invoice &amp; rental record tracking</span>
            </li>
          </ul>
          <div className="pt-3">
            {/* <a
              href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4E6C8] hover:underline"
            >
              <Phone className="w-4 h-4" /> {COMPANY_INFO.phonePrimary}
            </a> */}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-3xl bg-white border border-[#9B7B34]/25 p-8 shadow-sm">
          {step === "form" ? (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-5">
                {/* House Type */}
                <div className="space-y-2">
                  <label
                    htmlFor="house-type"
                    className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]"
                  >
                    <Home className="w-4 h-4 text-[#731A15]" />
                    House Type
                  </label>
                  <select
                    id="house-type"
                    value={houseType}
                    onChange={(e) => setHouseType(e.target.value)}
                    className="w-full rounded-xl border border-[#9B7B34]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#731A15]"
                  >
                    <option value="">Select House Type</option>
                    {HOUSE_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Property Type */}
                <div className="space-y-2">
                  <label
                    htmlFor="property-type"
                    className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]"
                  >
                    <Building2 className="w-4 h-4 text-[#731A15]" />
                    Property Type
                  </label>
                  <select
                    id="property-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full rounded-xl border border-[#9B7B34]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#731A15]"
                  >
                    <option value="">Select Property Type</option>
                    {PROPERTY_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bedroom Type */}
                <div className="space-y-2">
                  <label
                    htmlFor="bedroom-type"
                    className="flex items-center gap-2 text-sm font-semibold text-[#1E1916]"
                  >
                    <Layers className="w-4 h-4 text-[#731A15]" />
                    Bedroom Type
                  </label>
                  <select
                    id="bedroom-type"
                    value={bedroomType}
                    onChange={(e) => setBedroomType(e.target.value)}
                    className="w-full rounded-xl border border-[#9B7B34]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#731A15]"
                  >
                    <option value="">Select Bedroom Type</option>
                    {BEDROOM_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Looking House */}
              <div className="space-y-2">
                <label
                  htmlFor="looking-house"
                  className="block text-sm font-semibold text-[#1E1916]"
                >
                  Looking House
                </label>
                <input
                  id="looking-house"
                  type="text"
                  value={lookingHouse}
                  onChange={(e) => setLookingHouse(e.target.value)}
                  placeholder="Preferred Pune locality, budget, or move-in details"
                  className="w-full rounded-xl border border-[#9B7B34]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1E1916] focus:outline-none focus:border-[#731A15]"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-[#731A15]">{error}</p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9B7B34]">
                  Tenant Preferences Saved
                </p>
                <h3 className="text-2xl font-bold text-[#1E1916]">
                  Review Your Selection
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20">
                  <span className="text-[#4A413A] block">House Type</span>
                  <span className="font-semibold text-[#1E1916]">{houseType}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20">
                  <span className="text-[#4A413A] block">Property Type</span>
                  <span className="font-semibold text-[#1E1916]">{propertyType}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20">
                  <span className="text-[#4A413A] block">Bedroom Type</span>
                  <span className="font-semibold text-[#1E1916]">{bedroomType}</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20">
                  <span className="text-[#4A413A] block">Looking House</span>
                  <span className="font-semibold text-[#1E1916]">
                    {lookingHouse || "Not specified"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="px-5 py-2.5 rounded-xl border border-[#9B7B34]/40 text-[#731A15] font-semibold"
                >
                  Edit Details
                </button>
                <Link
                  href={`/contact?inquiry=${encodeURIComponent(
                    `Tenant - ${houseType} (${bedroomType}, ${propertyType})${
                      lookingHouse ? ` - ${lookingHouse}` : ""
                    }`
                  )}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition"
                >
                  Continue to Enquiry <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}