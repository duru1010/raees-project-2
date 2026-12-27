import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Phone, Users } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

const SPECIALITIES = [
  {
    code: "bg4",
    title: "Commercial Property Resale",
    description:
      "It will be very straightforward for you to give your business property sped up rent in case it is on a prime territory in Pune. Any operator will scan for a shop which is successfully accessible. You can benefit a higher proportion of advance from the bank in perspective on the higher business bargain worth and it will have insignificant chances of capital adversity.",
  },
  {
    code: "bg5",
    title: "Rental Properties",
    description:
      "Rental property refers to homes that are purchased by an investor and inhabited by tenants on a lease or rental agreement. Residential property is property zoned for living or dwelling, as opposed to commercial property, which is zoned for business and profit generation. We will give single-family homes, condo units, condos, townhouses, duplexes, etc.",
  },
  {
    code: "bg6",
    title: "Residential Rental Services",
    description:
      "The rental real estate investment from commercial properties where the tenant will generally be a corporate entity rather than a person or family, as well as hotels and motels where motels where an occupant doesn't live in the property long haul.",
  },
  {
    code: "bgd",
    title: "Commercial Rental Services",
    description:
      "Commercial property ordinarily alludes to structures that house organizations, yet it can likewise allude to land that is planned to create a benefit, just as bigger private investment properties",
  },
  {
    code: "bgd1",
    title: "New Residential Property",
    description:
      "Specialists buy land, cash land courses of action, build or have producers amass adventures, make, imagine, control, and organize the strategy of progress from the most punctual beginning stage to end. Designers generally speaking face the best test in the creation or redesign of land and get the best rewards.",
  },
  {
    code: "bgd2",
    title: "New Commercial Property",
    description:
      "Land contributing incorporates the purchase, ownership, the administrators, rental and furthermore offer of land for advantage. Improvement of realty property as a part of a land hypothesis framework is normally seen as a sub-quality of land contributing called land headway.",
  },
  {
    code: "bgd3",
    title: "Residential Property Resale",
    description:
      "the fundamental unit of assessment isn't the individual, for what it's worth in standard inadequate parity models. Or on the other hand possibly, it is families, which solicitation dwelling organizations: ordinarily one nuclear family for each house. The size and portion association of families is variable and less exogenous.",
  },
  {
    code: "bgd5",
    title: "Plots and Land Resale",
    description:
      "The piece of the limit of the part by a road or street is the facade. Designers attempt to give in any event one side of facade for each part, so proprietors can have transportation access to their parcels. As the name suggests, road facing figures out which side of the part is the front, with the contrary side being the back",
  },
];

const TEAM_ITEMS = [
  { name: "Team Member 2", label: "bgd7 • house" },
  { name: "Team Member 3", label: "Real Estate Desk" },
  { name: "Team Member 4", label: "Real Estate Desk" },
];

export default function RealEstatePage() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-14 space-y-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A413A]">
        <Link href="/" className="hover:text-[#731A15]">
          Home
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#731A15]">
          Services
        </Link>
        <span>/</span>
        <span className="text-[#731A15] font-semibold">Real Estate</span>
      </div>

      {/* Hero / Intro Section (bg2) */}
      <section className="rounded-3xl bg-white border border-[#9B7B34]/25 p-8 sm:p-10 shadow-sm space-y-5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#FAF7F2] text-[#9B7B34] border border-[#9B7B34]/30">
          bg2 • Real Estate
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#1E1916]">
          Our Wide Range of Real Estate Services
        </h1>
        <p className="text-lg text-[#4A413A] max-w-3xl leading-relaxed">
          Invest in real estate today and turns the benefits tomorrow. We have huge connectivity to let you choose and buy.
        </p>
        <p className="text-[#4A413A] max-w-3xl leading-relaxed">
          Raees Royal is wide range of services which include Commercial Real Estate Service and Real Estate Marketing Services.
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

      {/* OUR SPECIALITIES */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Building2 className="w-6 h-6 text-[#9B7B34]" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1916]">
            OUR SPECIALITIES
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SPECIALITIES.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm hover:border-[#731A15] transition space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-[#731A15]">
                  {item.title}
                </h3>
                <span className="text-xs font-semibold uppercase px-2.5 py-1 rounded-full bg-[#FAF7F2] text-[#9B7B34] border border-[#9B7B34]/30 shrink-0">
                  {item.code}
                </span>
              </div>
              <p className="text-[#4A413A] leading-relaxed text-sm sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Callout Banner */}
      <section className="rounded-3xl bg-[#731A15] text-white p-8 sm:p-10 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F4E6C8]">
          &quot;WE WILL SHOW YOU PROPERTIES THAT WILL MATCH YOUR NEEDS&quot;
        </h2>
        <p className="text-white/90 max-w-4xl leading-relaxed">
          We built up an away from of the necessities of occupants and guests in Pune and creatively reacts to their land venture and way of life needs. We as a Property Dealers concentrated on discovering homes not houses! Natural fair and profoundly proficient our authority expert develop a detail comprehension of customers prerequisites, before drawing our broad information on private and business properties, so why hold up begin filling the subtleties.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9B7B34] text-white font-semibold hover:bg-[#826629] transition"
          >
            Start Filling the Details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Team Section (bgd7 / house) */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Users className="w-6 h-6 text-[#9B7B34]" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1916]">
            Team
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {TEAM_ITEMS.map((member) => (
            <div
              key={member.name}
              className="p-6 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm flex flex-col items-start gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-[#731A15]" />
              <h3 className="text-lg font-bold text-[#731A15]">{member.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B7B34]">
                {member.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#9B7B34]/20">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#731A15] hover:text-[#9B7B34]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Services
        </Link>
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#9B7B34]/40 bg-white text-[#731A15] text-sm font-semibold"
        >
          Explore Properties <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}