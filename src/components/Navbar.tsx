// // "use client";

// // import { useState } from "react";
// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { Building2, Menu, X, Phone, Sparkles, Sun, Moon } from "lucide-react";
// // import { COMPANY_INFO } from "@/data/siteData";

// // const NAV_LINKS = [
// //   { label: "Home", href: "/" },
// //   { label: "About Us", href: "/about" },
// //   { label: "Team Management", href: "/team" },
// //   { label: "Services", href: "/services" },
// //   { label: "Properties", href: "/properties" },
// //   { label: "Contact", href: "/contact" },
// //   { label: "Admin", href: "/admin" },
// // ];

// // export function Navbar({
// //   onOpenPostModal,
// //   theme,
// //   onToggleTheme,
// // }: {
// //   onOpenPostModal: () => void;
// //   theme: "light" | "dark";
// //   onToggleTheme: () => void;
// // }) {
// //   const [open, setOpen] = useState(false);
// //   const pathname = usePathname();

// //   return (
// //     <motion.header
// //       initial={{ y: -14, opacity: 0 }}
// //       animate={{ y: 0, opacity: 1 }}
// //       transition={{ duration: 0.4, ease: "easeOut" }}
// //       className="sticky top-0 z-40 w-full"
// //     >
// //       {/* Top Emerald Utility Bar */}
// //       <div className="bg-[#731A15] dark:bg-[#4A0F0C] text-[#FAF7F2] text-xs">
// //         <div className="max-w-7xl mx-auto px-5 py-2 flex flex-wrap items-center justify-between gap-2">
// //           <div className="flex items-center gap-2">
// //             <Sparkles className="w-3.5 h-3.5 text-amber-300" />
// //             <span>{COMPANY_INFO.tagline}</span>
// //           </div>
// //           <a
// //             href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
// //             className="inline-flex items-center gap-1.5 font-medium hover:text-amber-300 transition-colors"
// //           >
// //             <Phone className="w-3.5 h-3.5" />
// //             {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
// //           </a>
// //         </div>
// //       </div>

// //       {/* Main Nav Bar */}
// //       <div className="backdrop-blur-xl bg-white/90 dark:bg-[#FFFFFF]/90 border-b border-[#731A15]/15 dark:border-amber-600/15 shadow-sm">
// //         <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-3">
// //           <Link href="/" className="flex items-center gap-3 group shrink-0">
// //             <img src="/raeesroyal-logo.png" alt="RaeesRoyal Pvt. Ltd." className="h-12 w-auto object-contain group-hover:scale-105 transition-transform" />
// //             <div>
// //               <span className="font-serif text-lg font-bold tracking-tight text-[#731A15] dark:text-teal-300 block leading-tight">
// //                 RaeesRoyal
// //               </span>
// //               <span className="text-[11px] text-[#9B7B34] font-semibold tracking-widest uppercase">
// //                 Pune Real Estate
// //               </span>
// //             </div>
// //           </Link>

// //           <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
// //             {NAV_LINKS.map((link) => {
// //               const active =
// //                 link.href === "/"
// //                   ? pathname === "/"
// //                   : pathname === link.href || pathname.startsWith(`${link.href}/`);
// //               return (
// //                 <Link
// //                   key={link.href}
// //                   href={link.href}
// //                   className={`py-1.5 transition-colors relative ${
// //                     active
// //                       ? "text-[#731A15] dark:text-teal-300 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#9B7B34]"
// //                       : "text-[#32423F] dark:text-teal-100/75 hover:text-[#731A15] dark:hover:text-teal-300"
// //                   }`}
// //                 >
// //                   {link.label}
// //                 </Link>
// //               );
// //             })}
// //           </nav>

// //           <div className="hidden md:flex items-center gap-2.5 shrink-0">
// //             <button
// //               type="button"
// //               onClick={onToggleTheme}
// //               aria-label="Toggle Light and Dark Mode"
// //               className="p-2.5 rounded-xl border border-[#731A15]/20 dark:border-amber-600/25 bg-[#FAF7F2] dark:bg-[#FAF7F2] text-[#731A15] dark:text-amber-300 hover:scale-105 transition"
// //             >
// //               {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
// //             </button>
// //             <Link
// //               href="/post-property"
// //               className="px-3.5 py-2.5 rounded-xl text-sm font-medium border border-[#9B7B34]/45 text-[#731A15] dark:text-amber-300 hover:bg-[#FAF7F2] dark:hover:bg-amber-600/10 transition"
// //             >
// //               Listing Page
// //             </Link>
// //             <button
// //               type="button"
// //               onClick={onOpenPostModal}
// //               className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#731A15] to-[#9B7B34] text-white hover:brightness-110 transition shadow-soft"
// //             >
// //               Post Property
// //             </button>
// //           </div>

// //           <div className="flex md:hidden items-center gap-2">
// //             <button
// //               type="button"
// //               onClick={onToggleTheme}
// //               aria-label="Toggle Theme"
// //               className="p-2 rounded-lg border border-[#731A15]/20 text-[#731A15] dark:text-amber-300"
// //             >
// //               {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
// //             </button>
// //             <button
// //               type="button"
// //               onClick={() => setOpen((v) => !v)}
// //               className="p-2 rounded-lg text-[#731A15] dark:text-teal-300"
// //               aria-label="Toggle Menu"
// //             >
// //               {open ? <X /> : <Menu />}
// //             </button>
// //           </div>
// //         </div>

// //         <AnimatePresence>
// //           {open && (
// //             <motion.div
// //               initial={{ height: 0, opacity: 0 }}
// //               animate={{ height: "auto", opacity: 1 }}
// //               exit={{ height: 0, opacity: 0 }}
// //               className="lg:hidden bg-white dark:bg-[#FFFFFF] border-t border-[#731A15]/15 overflow-hidden"
// //             >
// //               <div className="px-5 py-4 flex flex-col gap-2">
// //                 {NAV_LINKS.map((link) => (
// //                   <Link
// //                     key={link.href}
// //                     href={link.href}
// //                     onClick={() => setOpen(false)}
// //                     className="py-2.5 px-3 rounded-lg hover:bg-[#FAF7F2] dark:hover:bg-amber-600/10 font-medium"
// //                   >
// //                     {link.label}
// //                   </Link>
// //                 ))}
// //                 <Link
// //                   href="/post-property"
// //                   onClick={() => setOpen(false)}
// //                   className="py-2.5 px-3 rounded-lg border border-[#9B7B34]/40 text-center font-medium mt-1"
// //                 >
// //                   Open Post Property Page
// //                 </Link>
// //                 <button
// //                   type="button"
// //                   onClick={() => {
// //                     setOpen(false);
// //                     onOpenPostModal();
// //                   }}
// //                   className="mt-1 py-2.5 rounded-xl bg-[#731A15] text-white font-semibold"
// //                 >
// //                   Quick Post Modal
// //                 </button>
// //               </div>
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </div>
// //     </motion.header>
// //   );
// // }


// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, Phone, Sparkles, Sun, Moon, ChevronDown } from "lucide-react";
// import { COMPANY_INFO } from "@/data/siteData";

// const NAV_LINKS = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "Team Management", href: "/team" },
//   { label: "Services", href: "/services" },
//   { label: "Properties", href: "/properties" },
//   { label: "Contact", href: "/contact" },
  
// ];

// const SERVICE_DROPDOWN_ITEMS = [
//   { label: "Real Estate", href: "/services/real-estate" },
//   { label: "Re - Development", href: "/services/re-development" },
//   { label: "Interior Designer", href: "/services/interior-design" },
//   { label: "Property Management", href: "/services/property-management" },
// ];

// export function Navbar({
//   onOpenPostModal,
//   theme,
//   onToggleTheme,
// }: {
//   onOpenPostModal: () => void;
//   theme: "light" | "dark";
//   onToggleTheme: () => void;
// }) {
//   const [open, setOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const servicesRef = useRef<HTMLDivElement>(null);
//   const pathname = usePathname();

//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
//         setServicesOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     setServicesOpen(false);
//     setMobileServicesOpen(false);
//     setOpen(false);
//   }, [pathname]);

//   return (
//     <motion.header
//       initial={{ y: -14, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.4, ease: "easeOut" }}
//       className="sticky top-0 z-40 w-full"
//     >
//       {/* Top Utility Bar */}
//       <div className="bg-[#731A15] dark:bg-[#4A0F0C] text-[#FAF7F2] text-xs">
//         <div className="max-w-7xl mx-auto px-5 py-2 flex flex-wrap items-center justify-between gap-2">
//           <div className="flex items-center gap-2">
//             <Sparkles className="w-3.5 h-3.5 text-amber-300" />
//             <span>{COMPANY_INFO.tagline}</span>
//           </div>
//           <a
//             href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
//             className="inline-flex items-center gap-1.5 font-medium hover:text-amber-300 transition-colors"
//           >
//             <Phone className="w-3.5 h-3.5" />
//             {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
//           </a>
//         </div>
//       </div>

//       {/* Main Nav Bar */}
//       <div className="backdrop-blur-xl bg-white/90 dark:bg-[#FFFFFF]/90 border-b border-[#731A15]/15 dark:border-amber-600/15 shadow-sm">
//         <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-3">
//           <Link href="/" className="flex items-center gap-3 group shrink-0">
//             <img
//               src="/raeesroyal-logo.png"
//               alt="RaeesRoyal Pvt. Ltd."
//               className="h-12 w-auto object-contain group-hover:scale-105 transition-transform"
//             />
           
//           </Link>

//           <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
//             {NAV_LINKS.map((link) => {
//               const active =
//                 link.href === "/"
//                   ? pathname === "/"
//                   : pathname === link.href || pathname.startsWith(`${link.href}/`);

//               if (link.label === "Services") {
//                 return (
//                   <div
//                     key={link.href}
//                     ref={servicesRef}
//                     className="relative"
//                     onMouseEnter={() => setServicesOpen(true)}
//                     onMouseLeave={() => setServicesOpen(false)}
//                   >
//                     <div className="flex items-center gap-1">
//                       <Link
//                         href={link.href}
//                         className={`py-1.5 transition-colors relative ${
//                           active
//                             ? "text-[#731A15] dark:text-teal-300 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#9B7B34]"
//                             : "text-[#32423F] dark:text-teal-100/75 hover:text-[#731A15] dark:hover:text-teal-300"
//                         }`}
//                       >
//                         {link.label}
//                       </Link>
//                       <button
//                         type="button"
//                         aria-expanded={servicesOpen}
//                         aria-label="Toggle services dropdown"
//                         onClick={() => setServicesOpen((prev) => !prev)}
//                         className="p-0.5 text-[#32423F] hover:text-[#731A15] transition-colors"
//                       >
//                         <ChevronDown
//                           className={`w-4 h-4 transition-transform duration-200 ${
//                             servicesOpen ? "rotate-180" : ""
//                           }`}
//                         />
//                       </button>
//                     </div>

//                     <AnimatePresence>
//                       {servicesOpen && (
//                         <motion.div
//                           initial={{ opacity: 0, y: 6 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           exit={{ opacity: 0, y: 6 }}
//                           transition={{ duration: 0.16 }}
//                           role="menu"
//                           className="absolute left-0 top-full pt-2 z-50 w-52"
//                         >
//                           <div className="bg-white border border-[#9B7B34]/25 shadow-xl rounded-md overflow-hidden py-1">
//                             {SERVICE_DROPDOWN_ITEMS.map((item) => {
//                               const itemActive = pathname === item.href;
//                               return (
//                                 <Link
//                                   key={item.label}
//                                   href={item.href}
//                                   role="menuitem"
//                                   onClick={() => setServicesOpen(false)}
//                                   className={`block px-5 py-3 text-sm transition-colors ${
//                                     itemActive
//                                       ? "bg-[#FAF7F2] text-[#731A15] font-semibold"
//                                       : "text-[#2C241F] hover:bg-[#FAF7F2] hover:text-[#731A15]"
//                                   }`}
//                                 >
//                                   {item.label}
//                                 </Link>
//                               );
//                             })}
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 );
//               }

//               return (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={`py-1.5 transition-colors relative ${
//                     active
//                       ? "text-[#731A15] dark:text-teal-300 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#9B7B34]"
//                       : "text-[#32423F] dark:text-teal-100/75 hover:text-[#731A15] dark:hover:text-teal-300"
//                   }`}
//                 >
//                   {link.label}
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="hidden md:flex items-center gap-2.5 shrink-0">
//             <button
//               type="button"
//               onClick={onToggleTheme}
//               aria-label="Toggle Light and Dark Mode"
//               className="p-2.5 rounded-xl border border-[#731A15]/20 dark:border-amber-600/25 bg-[#FAF7F2] dark:bg-[#FAF7F2] text-[#731A15] dark:text-amber-300 hover:scale-105 transition"
//             >
//               {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
//             </button>
//             <Link
//               href="/post-property"
//               className="px-3.5 py-2.5 rounded-xl text-sm font-medium border border-[#9B7B34]/45 text-[#731A15] dark:text-amber-300 hover:bg-[#FAF7F2] dark:hover:bg-amber-600/10 transition"
//             >
//               Listing Page
//             </Link>
//             <button
//               type="button"
//               onClick={onOpenPostModal}
//               className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#731A15] to-[#9B7B34] text-white hover:brightness-110 transition shadow-soft"
//             >
//               Post Property
//             </button>
//           </div>

//           <div className="flex md:hidden items-center gap-2">
//             <button
//               type="button"
//               onClick={onToggleTheme}
//               aria-label="Toggle Theme"
//               className="p-2 rounded-lg border border-[#731A15]/20 text-[#731A15] dark:text-amber-300"
//             >
//               {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
//             </button>
//             <button
//               type="button"
//               onClick={() => setOpen((v) => !v)}
//               className="p-2 rounded-lg text-[#731A15] dark:text-teal-300"
//               aria-label="Toggle Menu"
//             >
//               {open ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>

//         <AnimatePresence>
//           {open && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: "auto", opacity: 1 }}
//               exit={{ height: 0, opacity: 0 }}
//               className="lg:hidden bg-white dark:bg-[#FFFFFF] border-t border-[#731A15]/15 overflow-hidden"
//             >
//               <div className="px-5 py-4 flex flex-col gap-2">
//                 {NAV_LINKS.map((link) => {
//                   if (link.label === "Services") {
//                     return (
//                       <div key={link.href} className="flex flex-col">
//                         <div className="flex items-center justify-between rounded-lg hover:bg-[#FAF7F2]">
//                           <Link
//                             href={link.href}
//                             onClick={() => setOpen(false)}
//                             className="py-2.5 px-3 font-medium flex-1"
//                           >
//                             {link.label}
//                           </Link>
//                           <button
//                             type="button"
//                             aria-expanded={mobileServicesOpen}
//                             aria-label="Toggle mobile services menu"
//                             onClick={() => setMobileServicesOpen((v) => !v)}
//                             className="p-2.5 text-[#731A15]"
//                           >
//                             <ChevronDown
//                               className={`w-4 h-4 transition-transform duration-200 ${
//                                 mobileServicesOpen ? "rotate-180" : ""
//                               }`}
//                             />
//                           </button>
//                         </div>
//                         <AnimatePresence>
//                           {mobileServicesOpen && (
//                             <motion.div
//                               initial={{ height: 0, opacity: 0 }}
//                               animate={{ height: "auto", opacity: 1 }}
//                               exit={{ height: 0, opacity: 0 }}
//                               className="overflow-hidden pl-4 flex flex-col gap-1 border-l-2 border-[#9B7B34]/30 ml-3 mt-1"
//                             >
//                               {SERVICE_DROPDOWN_ITEMS.map((item) => (
//                                 <Link
//                                   key={item.label}
//                                   href={item.href}
//                                   onClick={() => {
//                                     setMobileServicesOpen(false);
//                                     setOpen(false);
//                                   }}
//                                   className="py-2 px-3 rounded-lg text-sm text-[#4A413A] hover:bg-[#FAF7F2] hover:text-[#731A15]"
//                                 >
//                                   {item.label}
//                                 </Link>
//                               ))}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     );
//                   }

//                   return (
//                     <Link
//                       key={link.href}
//                       href={link.href}
//                       onClick={() => setOpen(false)}
//                       className="py-2.5 px-3 rounded-lg hover:bg-[#FAF7F2] dark:hover:bg-amber-600/10 font-medium"
//                     >
//                       {link.label}
//                     </Link>
//                   );
//                 })}
//                 <Link
//                   href="/post-property"
//                   onClick={() => setOpen(false)}
//                   className="py-2.5 px-3 rounded-lg border border-[#9B7B34]/40 text-center font-medium mt-1"
//                 >
//                   Open Post Property Page
//                 </Link>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setOpen(false);
//                     onOpenPostModal();
//                   }}
//                   className="mt-1 py-2.5 rounded-xl bg-[#731A15] text-white font-semibold"
//                 >
//                   Quick Post Modal
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </motion.header>
//   );
// }

"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sparkles, Sun, Moon, ChevronDown } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

type NavLinkItem = {
  label: string;
  href: string;
  dropdownKey?: "post-property" | "services";
};

const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Team Management", href: "/team" },

  { label: "Services", href: "/services", dropdownKey: "services" },
  { label: "Properties", href: "/properties" },
  { label: "Contact", href: "/contact" },
];

const POST_PROPERTY_DROPDOWN_ITEMS = [
  { label: "Tenant", href: "/post-property/tenant" },
  { label: "Landlord", href: "/post-property/landlord" },
];

const SERVICE_DROPDOWN_ITEMS = [
  { label: "Real Estate", href: "/services/real-estate" },
  { label: "Re - Development", href: "/services/re-development" },
  { label: "Interior Designer", href: "/services/interior-design" },
  { label: "Property Management", href: "/services/property-management" },
];

export function Navbar({
  onOpenPostModal,
  theme,
  onToggleTheme,
}: {
  onOpenPostModal: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"post-property" | "services" | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<"post-property" | "services" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileDropdown(null);
    setOpen(false);
  }, [pathname]);

  const getDropdownItems = (key: "post-property" | "services") =>
    key === "post-property" ? POST_PROPERTY_DROPDOWN_ITEMS : SERVICE_DROPDOWN_ITEMS;

  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full"
    >
      {/* Top Utility Bar */}
      <div className="bg-[#731A15] dark:bg-[#3A0C0A] text-[#FAF7F2] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>{COMPANY_INFO.tagline}</span>
          </div>
          <a
            href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 font-medium hover:text-amber-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
          </a>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="backdrop-blur-xl bg-white/95 dark:bg-[#1A1311]/95 border-b border-[#731A15]/15 dark:border-amber-600/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/raeesroyal-logo.png"
              alt="RaeesRoyal Pvt. Ltd."
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform"
            />
          </Link>

          <nav ref={navRef} className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              if (link.dropdownKey) {
                const key = link.dropdownKey;
                const isOpen = openDropdown === key;
                const items = getDropdownItems(key);

                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(key)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={link.href}
                        className={`py-1.5 transition-colors relative ${
                          active
                            ? "text-[#731A15] dark:text-amber-300 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#9B7B34]"
                            : "text-[#241714] dark:text-[#EAE0D5] hover:text-[#731A15] dark:hover:text-amber-300"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`Toggle ${link.label} dropdown`}
                        onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
                        className="p-0.5 text-[#241714] dark:text-[#EAE0D5] hover:text-[#731A15] dark:hover:text-amber-300 transition-colors"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          role="menu"
                          className="absolute left-0 top-full pt-2 z-50 w-56"
                        >
                          <div className="bg-white dark:bg-[#231916] border border-[#9B7B34]/25 dark:border-amber-600/25 shadow-xl rounded-md overflow-hidden py-1">
                            {items.map((item) => {
                              const itemActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  role="menuitem"
                                  onClick={() => setOpenDropdown(null)}
                                  className={`block px-5 py-3 text-sm transition-colors ${
                                    itemActive
                                      ? "bg-[#FAF7F2] dark:bg-[#2E211D] text-[#731A15] dark:text-amber-300 font-semibold"
                                      : "text-[#2C241F] dark:text-[#EAE0D5] hover:bg-[#FAF7F2] dark:hover:bg-[#2E211D] hover:text-[#731A15] dark:hover:text-amber-300"
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-1.5 transition-colors relative ${
                    active
                      ? "text-[#731A15] dark:text-amber-300 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#9B7B34]"
                      : "text-[#241714] dark:text-[#EAE0D5] hover:text-[#731A15] dark:hover:text-amber-300"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="p-2.5 rounded-xl border border-[#731A15]/20 dark:border-amber-600/30 bg-[#FAF7F2] dark:bg-[#261B18] text-[#731A15] dark:text-amber-300 hover:scale-105 transition"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <Link
              href="/post-property"
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium border border-[#9B7B34]/45 text-[#731A15] dark:text-amber-300 hover:bg-[#FAF7F2] dark:hover:bg-amber-600/10 transition"
            >
              Listing Page
            </Link>
            <button
              type="button"
              onClick={onOpenPostModal}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#731A15] to-[#9B7B34] text-white hover:brightness-110 transition shadow-soft"
            >
              Post Property
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg border border-[#731A15]/20 dark:border-amber-600/30 bg-[#FAF7F2] dark:bg-[#261B18] text-[#731A15] dark:text-amber-300"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-lg text-[#731A15] dark:text-amber-300"
              aria-label="Toggle Menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white dark:bg-[#1A1311] text-[#241714] dark:text-[#F5EFE6] border-t border-[#731A15]/15 dark:border-amber-600/20 overflow-hidden"
            >
              <div className="px-5 py-4 flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  if (link.dropdownKey) {
                    const key = link.dropdownKey;
                    const isSubOpen = mobileDropdown === key;
                    const items = getDropdownItems(key);

                    return (
                      <div key={link.href} className="flex flex-col">
                        <div className="flex items-center justify-between rounded-lg hover:bg-[#FAF7F2] dark:hover:bg-[#261B18]">
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="py-2.5 px-3 font-medium flex-1"
                          >
                            {link.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={isSubOpen}
                            aria-label={`Toggle mobile ${link.label} menu`}
                            onClick={() => setMobileDropdown((v) => (v === key ? null : key))}
                            className="p-2.5 text-[#731A15] dark:text-amber-300"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isSubOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {isSubOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-4 flex flex-col gap-1 border-l-2 border-[#9B7B34]/30 ml-3 mt-1"
                            >
                              {items.map((item) => (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={() => {
                                    setMobileDropdown(null);
                                    setOpen(false);
                                  }}
                                  className="py-2 px-3 rounded-lg text-sm text-[#4A413A] dark:text-[#D6C7B8] hover:bg-[#FAF7F2] dark:hover:bg-[#261B18] hover:text-[#731A15] dark:hover:text-amber-300"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="py-2.5 px-3 rounded-lg hover:bg-[#FAF7F2] dark:hover:bg-[#261B18] font-medium"
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/post-property"
                  onClick={() => setOpen(false)}
                  className="py-2.5 px-3 rounded-lg border border-[#9B7B34]/40 text-center font-medium mt-1"
                >
                  Open Post Property Page
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPostModal();
                  }}
                  className="mt-1 py-2.5 rounded-xl bg-[#731A15] text-white font-semibold"
                >
                  Quick Post Modal
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}