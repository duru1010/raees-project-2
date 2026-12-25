// import Link from "next/link";
// import { COMPANY_INFO, VALUES } from "@/data/siteData";
// import { CheckCircle2, ArrowRight } from "lucide-react";

// export default function AboutPage() {
//   return (
//     <div className="max-w-7xl mx-auto px-5 py-16 space-y-14">
//       <div className="max-w-3xl space-y-4">
//         <p className="text-xs font-semibold uppercase tracking-widest text-[#9B7B34]">
//           About RaeesRoyal
//         </p>
//         <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1916]">
//           Building Long-Term Trust Across Pune
//         </h1>
//         <p className="text-lg text-[#4A413A] leading-relaxed">
//           {COMPANY_INFO.name} combines advisory clarity, redevelopment governance,
//           and warm architectural interiors from our Kothrud desk.
//         </p>
//       </div>

//       <div className="grid md:grid-cols-3 gap-6">
//         {VALUES.map((v) => (
//           <div
//             key={v}
//             className="p-6 rounded-2xl bg-white border border-[#9B7B34]/25 flex items-start gap-3 shadow-sm"
//           >
//             <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0 mt-0.5" />
//             <span className="font-medium text-[#2C241F]">{v}</span>
//           </div>
//         ))}
//       </div>

//       <div className="flex flex-wrap gap-4">
//         <Link
//           href="/team"
//           className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#731A15] text-white font-semibold"
//         >
//           Meet Team Management <ArrowRight className="w-4 h-4" />
//         </Link>
//         <Link
//           href="/services"
//           className="px-6 py-3.5 rounded-xl border border-[#9B7B34]/40 bg-white text-[#731A15] font-semibold"
//         >
//           Explore Services
//         </Link>
//       </div>
//     </div>
//   );
// }



import Link from "next/link";
import { COMPANY_INFO, VALUES } from "@/data/siteData";
import { CheckCircle2, ArrowRight, Phone, Building2, Eye, Target, Compass } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-16 space-y-14">
      {/* Existing Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B7B34]">
          About RaeesRoyal
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1916]">
          Building Long-Term Trust Across Pune
        </h1>
        <p className="text-lg text-[#4A413A] leading-relaxed">
          {COMPANY_INFO.name} combines advisory clarity, redevelopment governance,
          and warm architectural interiors from our Kothrud desk.
        </p>
      </div>

      {/* Existing Values */}
      <div className="grid md:grid-cols-3 gap-6">
        {VALUES.map((v) => (
          <div
            key={v}
            className="p-6 rounded-2xl bg-white border border-[#9B7B34]/25 flex items-start gap-3 shadow-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0 mt-0.5" />
            <span className="font-medium text-[#2C241F]">{v}</span>
          </div>
        ))}
      </div>

      {/* RaeesRoyal Pvt. Ltd Overview */}
      <section className="p-8 sm:p-10 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#9B7B34]/20 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#731A15]">
              RaeesRoyal Pvt. Ltd
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#731A15] text-white text-sm font-semibold hover:bg-[#52110E] transition"
          >
            Book Appointment now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-[#4A413A] leading-relaxed">
          Synonymous with Real Estate Consulting and Real Estate Solutions across verticals, RaeesRoyal has set up its name as a pioneer right now. Since 2014 Raees Royal brand has been related with unwavering quality, uprightness and unparalleled quality alongside uncommon customer care, an attribute that is displayed in each progression we take. RaeesRoyal is occupied with purchasing and selling of Residential just as Commercial properties. RaeesRoyal has been effectively obliging the necessities and requests of its customers and is additionally known for its great confidence in giving properties to the deny and penniless individuals in Pune city and its fringe.
        </p>

        <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20 space-y-3">
          <h3 className="text-xl font-bold text-[#1E1916]">
            We at RaeesRoyal believe in the power of “Understanding”
          </h3>
          <ul className="space-y-2 text-[#4A413A]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#9B7B34] shrink-0 mt-0.5" />
              <span>We believe in understanding our clients and their needs.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#9B7B34] shrink-0 mt-0.5" />
              <span>We believe in analysing the markets and future prospects before providing any solutions.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#9B7B34] shrink-0 mt-0.5" />
              <span>We believe in enabling transactions which bring value to our clients.</span>
            </li>
          </ul>
        </div>

        <p className="text-[#4A413A] leading-relaxed">
          RaeesRoyal Pvt. Ltd is center business in the &quot;Administration Sector&quot; and &quot; Client Focus&quot; drives its way of life. We generally put stock in consistently giving our clients that little additional which qualifies as client enchant - no trade offs there. Moral practices are the foundation of all exercises to win client steadfastness and there will never be an eye on benefits at the expense of morals. RaeesRoyal Pvt. Ltd, as the name proposes, gives adaptable leasing arrangements in the private area. Our point is to overcome any issues between the landowner and inhabitant by giving them complete Managed Rental. Our plan of action depends on broad statistical surveying, organizing with the top corporate and facilitating a bunch of contributions to the end clients.
        </p>
      </section>

      {/* Where Dreams Come Home & Accommodations */}
      <section className="grid lg:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-[#731A15]">
            Where Dreams Come Home
          </h2>
          <p className="text-[#4A413A] leading-relaxed">
            RaeesRoyal Pvt. Ltd, as the name proposes, gives adaptable leasing arrangements in the private space. Our point is to conquer any hindrance between the landowner and occupant by giving them complete Managed Rental. Our plan of action depends on broad statistical surveying, organizing with the top corporate and facilitating a bunch of contributions to the end clients.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-6 h-6 text-[#9B7B34]" />
            <h2 className="text-2xl font-bold text-[#1E1916]">
              Accommodations we Offer
            </h2>
          </div>
          <ul className="space-y-3 text-[#4A413A]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>Long Stay Villas and PG</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>Long Stay Flats/ Apartments</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>Long Stay Family Apartments</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>Commercial Renting.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#731A15] shrink-0" />
              <span>Residential Renting.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Vision, Mission & Philosophy */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Eye className="w-5 h-5 text-[#731A15]" />
            <h2 className="text-xl font-bold text-[#1E1916]">Our Vision</h2>
          </div>
          <ul className="space-y-2 text-[#4A413A] text-sm leading-relaxed">
            <li>- To create world class platforms that makeover lives.</li>
            <li>- To be the leader in the real estate industry.</li>
            <li>- To make a positive difference in the real estate industry.</li>
            <li>- To build long term relationships with the clients.</li>
            <li>- To be innovative and technologically driven.</li>
          </ul>
        </div>

        <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 text-[#731A15]" />
            <h2 className="text-xl font-bold text-[#1E1916]">Our Mission</h2>
          </div>
          <p className="text-[#4A413A] text-sm leading-relaxed">
            Mission is to provide you best commercial as well as residential space with all facilities and luxurious
            where you get all the opportunities for the development of your personal as well as professional.
          </p>
          <p className="font-semibold text-[#731A15] text-sm">
            We Never Stop Working For You.
          </p>
        </div>

        <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-[#731A15]" />
            <h2 className="text-xl font-bold text-[#1E1916]">Our Philosophy</h2>
          </div>
          <p className="text-[#4A413A] text-sm leading-relaxed">
            RaeesRoyal Real Estate Consultants was established in the year 2014 with an objective to provide professional property consultancy services to its clients in and around Pune. In Pune and around we are widely regarded as the market leader for high quality commercial and residential property services. We’re passionate about property.
          </p>
          <p className="text-[#4A413A] text-sm leading-relaxed">
            We aim to be progressive in our thinking. And above all, we are professional in everything we do, which is why we are known as trusted property agency and consultancy in Pune.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US? */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-[#1E1916]">WHY CHOOSE US?</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#731A15]">
              1. Integrity, Transparency, Competency.
            </h3>
            <p className="text-[#4A413A] leading-relaxed">
              These principles guide our actions so that each client is treated with utmost care and respect. Buyers and Sellers are kept abreast of all aspects of the transaction through the transparent negotiation process in which all parties have full disclosure. We are not afraid to turn business down and strive to only work with clients who understand our values, ethics and competence.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#731A15]">
              2.The Challenge.
            </h3>
            <p className="text-[#4A413A] leading-relaxed">
              For any young professional getting an apartment from the landlord is a task and even if you find one arranging housemates, furnishings the apartment to the taste and arranging facilities is another challenge.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#731A15]">
              3.The Idea.
            </h3>
            <p className="text-[#4A413A] leading-relaxed">
              To reduce the effort of finding a house negations with landowners, finding flatmates or pay entire rent from the pocket, furnishing the apartments with a handsome investment or pay heavy rental for furniture, arranging facilities with lots of paperwork and id proofs like a landline, DTH, Wi-Fi, gas etc.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-[#9B7B34]/25 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#731A15]">
              4. The Solutions.
            </h3>
            <p className="text-[#4A413A] leading-relaxed">
              We provide fully furnished ready to move apartments with all basic facilities and features – furniture, LCD, fridge, gas, microwave, Wi-Fi, DTH, landline etc. on a nominal monthly rent.Providing real estate solutions with expertise in Buying/Selling and Rentals of Residential &amp; Commercial properties, Investment in Land and Retail.Which help you in finding best your place.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="p-8 sm:p-10 rounded-3xl bg-[#731A15] text-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Home a Tradition of Trust..
          </h2>
          <a
            href="tel:+919359285479"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9B7B34] text-white font-semibold hover:bg-[#826629] transition"
          >
            <Phone className="w-4 h-4" /> Call Us:+91 9359285479
          </a>
        </div>
        <h3 className="text-xl font-semibold text-[#F4E6C8]">
          &apos; We Are Life Changers &apos;
        </h3>
        <p className="text-white/90 max-w-3xl leading-relaxed">
          Buying a home is a life-changing experience, so shouldn&apos;t your real estate agent be a life changer? This simple slogan packs a powerful punch.
        </p>
      </section>

      {/* Existing Footer Links */}
      <div className="flex flex-wrap gap-4">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#731A15] text-white font-semibold"
        >
          Meet Team Management <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/services"
          className="px-6 py-3.5 rounded-xl border border-[#9B7B34]/40 bg-white text-[#731A15] font-semibold"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}