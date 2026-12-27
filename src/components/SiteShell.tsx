// // "use client";

// // import { useState, useEffect, createContext, useContext } from "react";
// // import Link from "next/link";
// // import { motion, useScroll, useSpring } from "framer-motion";
// // import { Navbar } from "@/components/Navbar";
// // import { PostPropertyModal } from "@/components/ValuesAndContact";
// // import { COMPANY_INFO } from "@/data/siteData";
// // import { MapPin, Phone, Mail, ArrowUpRight, Sun, Moon } from "lucide-react";

// // type ThemeMode = "light" | "dark";

// // interface ShellContextType {
// //   openPostModal: () => void;
// //   theme: ThemeMode;
// //   toggleTheme: () => void;
// // }

// // const ShellContext = createContext<ShellContextType>({
// //   openPostModal: () => {},
// //   theme: "light",
// //   toggleTheme: () => {},
// // });

// // export function useSiteShell() {
// //   return useContext(ShellContext);
// // }

// // export function SiteShell({ children }: { children: React.ReactNode }) {
// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [theme, setTheme] = useState<ThemeMode>("light");
// //   const { scrollYProgress } = useScroll();
// //   const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

// //   useEffect(() => {
// //     const saved = window.localStorage.getItem("raeesroyal-theme");
// //     const initial: ThemeMode = saved === "dark" ? "dark" : "light";
// //     setTheme(initial);
// //     document.documentElement.classList.toggle("dark", initial === "dark");
// //   }, []);

// //   const toggleTheme = () => {
// //     setTheme((prev) => {
// //       const next: ThemeMode = prev === "light" ? "dark" : "light";
// //       window.localStorage.setItem("raeesroyal-theme", next);
// //       document.documentElement.classList.toggle("dark", next === "dark");
// //       return next;
// //     });
// //   };

// //   return (
// //     <ShellContext.Provider
// //       value={{
// //         openPostModal: () => setModalOpen(true),
// //         theme,
// //         toggleTheme,
// //       }}
// //     >
// //       <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241714] dark:bg-[#FAF7F2] dark:text-[#FAF7F2] bg-architectural-grid">
// //         {/* Top Scroll Progress Effect */}
// //         <motion.div
// //           style={{ scaleX }}
// //           className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#731A15] via-[#9B7B34] to-[#C8A45D]"
// //         />

// //         <Navbar
// //           onOpenPostModal={() => setModalOpen(true)}
// //           theme={theme}
// //           onToggleTheme={toggleTheme}
// //         />

// //         <main className="flex-1">{children}</main>

// //         <footer className="bg-white/90 dark:bg-[#FFFFFF]/95 border-t border-[#731A15]/15 dark:border-amber-600/15 mt-16 backdrop-blur-md">
// //           <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-12 gap-10">
// //             <div className="md:col-span-5 space-y-3">
// //               <h3 className="font-serif text-2xl font-bold text-[#731A15] dark:text-teal-300">
// //                 {COMPANY_INFO.name}
// //               </h3>
// //               <p className="text-sm text-[#4B5E5A] dark:text-teal-100/70 leading-relaxed">
// //                 {COMPANY_INFO.tagline}
// //               </p>
// //               <div className="flex items-start gap-2.5 text-sm text-[#32423F] dark:text-teal-100/80 pt-1">
// //                 <MapPin className="w-4 h-4 text-[#9B7B34] shrink-0 mt-1" />
// //                 <span>{COMPANY_INFO.address}</span>
// //               </div>
// //             </div>

// //             <div className="md:col-span-3 space-y-2.5 text-sm">
// //               <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
// //                 Explore Pages
// //               </p>
// //               <div className="flex flex-col gap-2">
// //                 {[
// //                   ["/about", "About Us"],
// //                   ["/team", "Team Management"],
// //                   ["/services", "Services"],
// //                   ["/properties", "Properties"],
// //                   ["/post-property", "Post Property"],
// //                   ["/contact", "Contact Us"],
// //                 ].map(([href, label]) => (
// //                   <Link
// //                     key={href}
// //                     href={href}
// //                     className="hover:text-[#731A15] dark:hover:text-teal-300 inline-flex items-center gap-1"
// //                   >
// //                     {label} <ArrowUpRight className="w-3.5 h-3.5" />
// //                   </Link>
// //                 ))}
// //               </div>
// //             </div>

// //             <div className="md:col-span-4 space-y-3 text-sm text-[#32423F] dark:text-teal-100/80">
// //               <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
// //                 Direct Desk & Mode
// //               </p>
// //               <div className="flex items-center gap-2">
// //                 <Phone className="w-4 h-4 text-[#9B7B34]" />
// //                 <span>
// //                   {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
// //                 </span>
// //               </div>
// //               <div className="flex items-start gap-2">
// //                 <Mail className="w-4 h-4 text-[#9B7B34] shrink-0 mt-0.5" />
// //                 <span>{COMPANY_INFO.emails.join(" • ")}</span>
// //               </div>
// //               <button
// //                 type="button"
// //                 onClick={toggleTheme}
// //                 className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#731A15]/25 dark:border-amber-600/30 text-xs font-semibold hover:bg-[#731A15]/5 dark:hover:bg-amber-600/10 transition"
// //               >
// //                 {theme === "light" ? (
// //                   <>
// //                     <Moon className="w-3.5 h-3.5 text-[#731A15]" /> Switch to Dark Mode
// //                   </>
// //                 ) : (
// //                   <>
// //                     <Sun className="w-3.5 h-3.5 text-amber-300" /> Switch to Light Mode
// //                   </>
// //                 )}
// //               </button>
// //             </div>
// //           </div>

// //           <div className="bg-[#FAF7F2] dark:bg-[#FAF7F2] border-t border-[#731A15]/10 dark:border-amber-600/10 py-5 text-center text-xs text-[#4B5E5A] dark:text-teal-100/60">
// //             © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
// //           </div>
// //         </footer>

// //         <PostPropertyModal open={modalOpen} onClose={() => setModalOpen(false)} />
// //       </div>
// //     </ShellContext.Provider>
// //   );
// // }



// "use client";

// import { useState, useEffect, createContext, useContext, useCallback } from "react";
// import Link from "next/link";
// import { motion, useScroll, useSpring } from "framer-motion";
// import { Navbar } from "@/components/Navbar";
// import { PostPropertyModal } from "@/components/ValuesAndContact";
// import { COMPANY_INFO } from "@/data/siteData";
// import { MapPin, Phone, Mail, ArrowUpRight, Sun, Moon } from "lucide-react";

// type ThemeMode = "light" | "dark";
// const STORAGE_KEY = "raeesroyal-theme";

// interface ShellContextType {
//   openPostModal: () => void;
//   theme: ThemeMode;
//   toggleTheme: () => void;
// }

// const ShellContext = createContext<ShellContextType>({
//   openPostModal: () => {},
//   theme: "light",
//   toggleTheme: () => {},
// });

// export function useSiteShell() {
//   return useContext(ShellContext);
// }

// function applyTheme(next: ThemeMode) {
//   document.documentElement.classList.toggle("dark", next === "dark");
//   document.documentElement.style.colorScheme = next;
// }

// export function SiteShell({ children }: { children: React.ReactNode }) {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [theme, setTheme] = useState<ThemeMode>("light");
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

//   useEffect(() => {
//     const saved = window.localStorage.getItem(STORAGE_KEY);
//     const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
//     const initial: ThemeMode =
//       saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
//     setTheme(initial);
//     applyTheme(initial);
//   }, []);

//   const toggleTheme = useCallback(() => {
//     setTheme((prev) => {
//       const next: ThemeMode = prev === "light" ? "dark" : "light";
//       window.localStorage.setItem(STORAGE_KEY, next);
//       applyTheme(next);
//       return next;
//     });
//   }, []);

//   return (
//     <ShellContext.Provider
//       value={{
//         openPostModal: () => setModalOpen(true),
//         theme,
//         toggleTheme,
//       }}
//     >
//       <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241714] dark:bg-[#120E0D] dark:text-[#F5EFE6] bg-architectural-grid transition-colors">
//         <motion.div
//           style={{ scaleX }}
//           className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#731A15] via-[#9B7B34] to-[#C8A45D]"
//         />

//         <Navbar
//           onOpenPostModal={() => setModalOpen(true)}
//           theme={theme}
//           onToggleTheme={toggleTheme}
//         />

//         <main className="flex-1">{children}</main>

//         <footer className="bg-white/90 dark:bg-[#1A1311]/95 border-t border-[#731A15]/15 dark:border-amber-600/20 mt-16 backdrop-blur-md">
//           <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-12 gap-10">
//             <div className="md:col-span-5 space-y-3">
//               <h3 className="font-serif text-2xl font-bold text-[#731A15] dark:text-amber-300">
//                 {COMPANY_INFO.name}
//               </h3>
//               <p className="text-sm text-[#4B5E5A] dark:text-[#D6C7B8] leading-relaxed">
//                 {COMPANY_INFO.tagline}
//               </p>
//               <div className="flex items-start gap-2.5 text-sm text-[#32423F] dark:text-[#EAE0D5] pt-1">
//                 <MapPin className="w-4 h-4 text-[#9B7B34] shrink-0 mt-1" />
//                 <span>{COMPANY_INFO.address}</span>
//               </div>
//             </div>

//             <div className="md:col-span-3 space-y-2.5 text-sm">
//               <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
//                 Explore Pages
//               </p>
//               <div className="flex flex-col gap-2">
//                 {[
//                   ["/about", "About Us"],
//                   ["/team", "Team Management"],
//                   ["/services", "Services"],
//                   ["/properties", "Properties"],
//                   ["/post-property", "Post Property"],
//                   ["/contact", "Contact Us"],
//                 ].map(([href, label]) => (
//                   <Link
//                     key={href}
//                     href={href}
//                     className="hover:text-[#731A15] dark:hover:text-amber-300 inline-flex items-center gap-1"
//                   >
//                     {label} <ArrowUpRight className="w-3.5 h-3.5" />
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             <div className="md:col-span-4 space-y-3 text-sm text-[#32423F] dark:text-[#EAE0D5]">
//               <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
//                 Direct Desk & Mode
//               </p>
//               <div className="flex items-center gap-2">
//                 <Phone className="w-4 h-4 text-[#9B7B34]" />
//                 <span>
//                   {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
//                 </span>
//               </div>
//               <div className="flex items-start gap-2">
//                 <Mail className="w-4 h-4 text-[#9B7B34] shrink-0 mt-0.5" />
//                 <span>{COMPANY_INFO.emails.join(" • ")}</span>
//               </div>
//               <button
//                 type="button"
//                 onClick={toggleTheme}
//                 className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#731A15]/25 dark:border-amber-600/30 text-xs font-semibold hover:bg-[#731A15]/5 dark:hover:bg-amber-600/10 transition"
//               >
//                 {theme === "light" ? (
//                   <>
//                     <Moon className="w-3.5 h-3.5 text-[#731A15]" /> Switch to Dark Mode
//                   </>
//                 ) : (
//                   <>
//                     <Sun className="w-3.5 h-3.5 text-amber-300" /> Switch to Light Mode
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>

//           <div className="bg-[#FAF7F2] dark:bg-[#120E0D] border-t border-[#731A15]/10 dark:border-amber-600/15 py-5 text-center text-xs text-[#4B5E5A] dark:text-[#B8A798]">
//             © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
//           </div>
//         </footer>

//         <PostPropertyModal open={modalOpen} onClose={() => setModalOpen(false)} />
//       </div>
//     </ShellContext.Provider>
//   );
// }



"use client";

import { useState, useEffect, createContext, useContext, useCallback } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { PostPropertyModal } from "@/components/ValuesAndContact";
import { COMPANY_INFO } from "@/data/siteData";
import { MapPin, Phone, Mail, ArrowUpRight, Sun, Moon } from "lucide-react";

type ThemeMode = "light" | "dark";
const STORAGE_KEY = "raeesroyal-theme";

interface ShellContextType {
  openPostModal: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ShellContext = createContext<ShellContextType>({
  openPostModal: () => {},
  theme: "light",
  toggleTheme: () => {},
});

export function useSiteShell() {
  return useContext(ShellContext);
}

function applyTheme(next: ThemeMode) {
  document.documentElement.classList.toggle("dark", next === "dark");
  document.documentElement.style.colorScheme = next;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: ThemeMode =
      saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      window.localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
      return next;
    });
  }, []);

  return (
    <ShellContext.Provider
      value={{
        openPostModal: () => setModalOpen(true),
        theme,
        toggleTheme,
      }}
    >
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241714] dark:bg-[#120E0D] dark:text-[#F5EFE6] bg-architectural-grid transition-colors">
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#731A15] via-[#9B7B34] to-[#C8A45D]"
        />

        <Navbar
          onOpenPostModal={() => setModalOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1">{children}</main>

        <footer className="bg-white/90 dark:bg-[#1A1311]/95 border-t border-[#731A15]/15 dark:border-amber-600/20 mt-16 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-3">
              <h3 className="font-serif text-2xl font-bold text-[#731A15] dark:text-amber-300">
                {COMPANY_INFO.name}
              </h3>
              <p className="text-sm text-[#4B5E5A] dark:text-[#D6C7B8] leading-relaxed">
                {COMPANY_INFO.tagline}
              </p>
              <div className="flex items-start gap-2.5 text-sm text-[#32423F] dark:text-[#EAE0D5] pt-1">
                <MapPin className="w-4 h-4 text-[#9B7B34] shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
                Explore Pages
              </p>
              <div className="flex flex-col gap-2">
                {[
                  ["/about", "About Us"],
                  ["/team", "Team Management"],
                  ["/services", "Services"],
                  ["/properties", "Properties"],
                  ["/post-property", "Post Property"],
                  ["/contact", "Contact Us"],
                ].map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    className="hover:text-[#731A15] dark:hover:text-amber-300 inline-flex items-center gap-1"
                  >
                    {label} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm text-[#32423F] dark:text-[#EAE0D5]">
              <p className="font-semibold text-[#731A15] dark:text-amber-300 uppercase tracking-wider text-xs">
                Direct Desk & Mode
              </p>
              {/* <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#9B7B34]" />
                <span>
                  {COMPANY_INFO.phonePrimary} / {COMPANY_INFO.phoneSecondary}
                </span>
              </div> */}
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#9B7B34] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.emails.join(" • ")}</span>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#731A15]/25 dark:border-amber-600/30 text-xs font-semibold hover:bg-[#731A15]/5 dark:hover:bg-amber-600/10 transition"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#731A15]" /> Switch to Dark Mode
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" /> Switch to Light Mode
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-[#FAF7F2] dark:bg-[#120E0D] border-t border-[#731A15]/10 dark:border-amber-600/15 py-5 text-center text-xs text-[#4B5E5A] dark:text-[#B8A798]">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </div>
        </footer>

        <PostPropertyModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </ShellContext.Provider>
  );
}