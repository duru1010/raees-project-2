import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const themeInitScript = `
  (function () {
    try {
      var saved = window.localStorage.getItem("raeesroyal-theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var isDark = saved === "dark" || (saved !== "light" && prefersDark);
      var root = document.documentElement;
      root.classList.toggle("dark", isDark);
      root.style.colorScheme = isDark ? "dark" : "light";
    } catch (e) {}
  })();
`;

export const metadata: Metadata = {
  title: "RaeesRoyal Pvt. Ltd. | Real Estate & Interiors in Pune",
  description:
    "Bright, transparent real estate consultancy, re-development, interior design, and property management in Pune.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${plusJakarta.className} font-sans bg-[#FAF7F2] text-[#1E1916] dark:bg-[#120E0D] dark:text-[#F5EFE6] antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}