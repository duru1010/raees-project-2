// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { SAMPLE_PROPERTIES } from "@/data/siteData";

// const FILTERS = ["All", "Luxury Villa", "New Project", "Interior Design"];

// export function PropertyShowcase({ onInquire }: { onInquire?: (title: string) => void }) {
//   const [active, setActive] = useState("All");

//   const items =
//     active === "All"
//       ? SAMPLE_PROPERTIES
//       : SAMPLE_PROPERTIES.filter((p) => p.category === active);

//   return (
//     <section id="properties" className="py-20 bg-white dark:bg-[#FFFFFF] border-y border-[#9B7B34]/20">
//       <div className="max-w-7xl mx-auto px-5">
//         <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
//           <div>
//             <p className="text-[#9B7B34] text-xs font-semibold uppercase tracking-widest mb-2">
//               Featured Portfolio
//             </p>
//             <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#241714]">
//               Spaces Curated for Pune
//             </h2>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {FILTERS.map((filter) => (
//               <button
//                 type="button"
//                 key={filter}
//                 onClick={() => setActive(filter)}
//                 className={`px-4 py-2 rounded-xl text-sm transition ${
//                   active === filter
//                     ? "bg-[#731A15] text-white font-semibold shadow-soft"
//                     : "bg-[#FAF7F2] text-[#32423F] border border-[#9B7B34]/25 hover:border-[#731A15]/40"
//                 }`}
//               >
//                 {filter}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="grid md:grid-cols-3 gap-7">
//           {items.map((item) => (
//             <motion.article
//               layout
//               key={item.id}
//               initial={{ opacity: 0, scale: 0.97 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.35 }}
//               className="rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#9B7B34]/25 shadow-sm hover:shadow-soft transition-shadow flex flex-col"
//             >
//               <Link href={`/properties/${item.id}`} className="h-56 overflow-hidden block">
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//                 />
//               </Link>
//               <div className="p-6 flex-1 flex flex-col justify-between bg-white dark:bg-[#FFFFFF]">
//                 <div>
//                   <div className="flex items-center justify-between text-xs font-semibold text-[#9B7B34] mb-2">
//                     <span>{item.category}</span>
//                     <span>{item.location}</span>
//                   </div>
//                   <Link href={`/properties/${item.id}`}>
//                     <h3 className="font-serif text-xl font-bold text-[#241714] hover:text-[#731A15] transition-colors">
//                       {item.title}
//                     </h3>
//                   </Link>
//                   <p className="text-sm text-[#4B5E5A] mt-1">{item.specs}</p>
//                 </div>
//                 <div className="mt-6 pt-4 border-t border-[#9B7B34]/15 flex items-center justify-between gap-2">
//                   <span className="font-bold text-lg text-[#731A15]">
//                     {item.price}
//                   </span>
//                   <div className="flex items-center gap-2">
//                     <Link
//                       href={`/properties/${item.id}`}
//                       className="text-xs px-3 py-2 rounded-lg border border-[#9B7B34]/35 text-[#32423F] hover:border-[#731A15] hover:text-[#731A15] font-medium"
//                     >
//                       Details
//                     </Link>
//                     <Link
//                       href={`/contact?inquiry=${encodeURIComponent(item.title)}`}
//                       onClick={() => onInquire?.(item.title)}
//                       className="text-xs px-3.5 py-2 rounded-lg bg-[#731A15] text-white hover:bg-[#52110E] transition font-semibold"
//                     >
//                       Enquire
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Phone, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { COMPANY_INFO, SAMPLE_PROPERTIES, type PropertyItem } from "@/data/siteData";

const FILTERS = ["All", "Luxury Villa", "New Project", "Interior Design"];

export function PropertyShowcase({ onInquire }: { onInquire?: (title: string) => void }) {
  const [active, setActive] = useState("All");
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);

  const items =
    active === "All"
      ? SAMPLE_PROPERTIES
      : SAMPLE_PROPERTIES.filter((p) => p.category === active);

  const specs = selectedProperty
    ? selectedProperty.specs.split("•").map((s) => s.trim())
    : [];

  return (
    <section id="properties" className="py-20 bg-white dark:bg-[#FFFFFF] border-y border-[#9B7B34]/20">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[#9B7B34] text-xs font-semibold uppercase tracking-widest mb-2">
              Featured Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#241714]">
              Spaces Curated for Pune
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                type="button"
                key={filter}
                onClick={() => setActive(filter)}
                className={`px-4 py-2 rounded-xl text-sm transition ${
                  active === filter
                    ? "bg-[#731A15] text-white font-semibold shadow-soft"
                    : "bg-[#FAF7F2] text-[#32423F] border border-[#9B7B34]/25 hover:border-[#731A15]/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {items.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#9B7B34]/25 shadow-sm hover:shadow-soft transition-shadow flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedProperty(item)}
                className="h-56 overflow-hidden block w-full text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </button>
              <div className="p-6 flex-1 flex flex-col justify-between bg-white dark:bg-[#FFFFFF]">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9B7B34] mb-2">
                    <span>{item.category}</span>
                    <span>{item.location}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProperty(item)}
                    className="text-left"
                  >
                    <h3 className="font-serif text-xl font-bold text-[#241714] hover:text-[#731A15] transition-colors">
                      {item.title}
                    </h3>
                  </button>
                  <p className="text-sm text-[#4B5E5A] mt-1">{item.specs}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#9B7B34]/15 flex items-center justify-between gap-2">
                  <span className="font-bold text-lg text-[#731A15]">
                    {item.price}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProperty(item)}
                      className="text-xs px-3 py-2 rounded-lg border border-[#9B7B34]/35 text-[#32423F] hover:border-[#731A15] hover:text-[#731A15] font-medium"
                    >
                      Details
                    </button>
                    <Link
                      href={`/contact?inquiry=${encodeURIComponent(item.title)}`}
                      onClick={() => onInquire?.(item.title)}
                      className="text-xs px-3.5 py-2 rounded-lg bg-[#731A15] text-white hover:bg-[#52110E] transition font-semibold"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Property Details Modal (no extra routes/folders needed) */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProperty(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#9B7B34]/30 shadow-2xl"
            >
              <div className="relative h-64 sm:h-72 w-full">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProperty(null)}
                  aria-label="Close property details"
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-[#1E1916] hover:bg-white shadow"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FAF7F2] text-[#9B7B34] border border-[#9B7B34]/30">
                    {selectedProperty.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-[#4A413A]">
                    <MapPin className="w-4 h-4 text-[#731A15]" />
                    {selectedProperty.location}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1E1916]">
                    {selectedProperty.title}
                  </h3>
                  <span className="text-2xl font-bold text-[#731A15]">
                    {selectedProperty.price}
                  </span>
                </div>

                <p className="text-[#4A413A] leading-relaxed">
                  {selectedProperty.description}
                </p>

                <div className="grid sm:grid-cols-3 gap-3">
                  {specs.map((spec) => (
                    <div
                      key={spec}
                      className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#731A15] shrink-0" />
                      <span className="text-sm font-medium text-[#2C241F]">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#9B7B34]/20 space-y-2 text-sm text-[#4A413A]">
                  <p className="font-semibold text-[#1E1916]">{COMPANY_INFO.name}</p>
                  <p>{COMPANY_INFO.address}</p>
                  <div className="flex flex-wrap gap-4 pt-1">
                    {/* <a
                      href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 text-[#731A15] font-medium"
                    >
                      <Phone className="w-4 h-4" /> {COMPANY_INFO.phonePrimary}
                    </a> */}
                    <a
                      href={`mailto:${COMPANY_INFO.emails[0]}`}
                      className="inline-flex items-center gap-1.5 text-[#731A15] font-medium"
                    >
                      <Mail className="w-4 h-4" /> {COMPANY_INFO.emails[0]}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProperty(null)}
                    className="px-5 py-2.5 rounded-xl border border-[#9B7B34]/35 text-[#32423F] font-medium"
                  >
                    Close
                  </button>
                  <Link
                    href={`/contact?inquiry=${encodeURIComponent(selectedProperty.title)}`}
                    onClick={() => {
                      onInquire?.(selectedProperty.title);
                      setSelectedProperty(null);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#731A15] text-white font-semibold hover:bg-[#52110E] transition"
                  >
                    Enquire Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}