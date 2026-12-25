export const COMPANY_INFO = {
  name: "RaeesRoyal Pvt. Ltd.",
  tagline: "Real Estate • Re-Development • Interior Design • Property Management",
  phonePrimary: "+91 93592 85479",
  phoneSecondary: "+91 87567 89029",
  emails: ["care@raeesroyal.com", "ethics@raeesroyal.com", "info@raeesroyal.com"],
  address:
    "16th Vasantika Apartment, Opp. Yena Bungalow, Jijau Masaheb Marg, near Abhyudaya Bank, Kothrud, Pune, Maharashtra 411038",
};

export const STATS = [
  { label: "Years in Pune", value: "12+" },
  { label: "Curated Listings", value: "480+" },
  { label: "Turnkey Interiors", value: "135+" },
  { label: "Client Satisfaction", value: "99.2%" },
];

export const PUNE_LOCALITIES = [
  { name: "Kothrud", avgRate: "₹14,500 / sq.ft", demand: "High Family Demand" },
  { name: "Bavdhan", avgRate: "₹9,800 / sq.ft", demand: "Green Ridge Growth" },
  { name: "Baner & Balewadi", avgRate: "₹11,900 / sq.ft", demand: "IT & Commercial Hub" },
  { name: "Prabhat Road", avgRate: "₹19,200 / sq.ft", demand: "Heritage Luxury" },
];

export const TESTIMONIALS = [
  {
    name: "Siddharth Kulkarni",
    role: "Homeowner • Kothrud",
    quote:
      "Clear title checks, calm negotiations, and zero hidden charges. Our courtyard villa handover finished ahead of schedule.",
  },
  {
    name: "Meera Deshmukh",
    role: "NRI Landlord • Baner",
    quote:
      "Their property management desk handles tenant onboarding, annual agreements, and maintenance reports effortlessly.",
  },
  {
    name: "Farhan Shaikh",
    role: "Founder • Hospitality Fitout",
    quote:
      "The interior team turned a raw Pune commercial space into a warm, acoustic-ready lounge with great lighting.",
  },
];

export const FAQS = [
  {
    q: "Do you verify RERA and title documents before listing?",
    a: "Yes. Every new project, plot, and resale listing goes through preliminary documentation and locality vetting.",
  },
  {
    q: "Can I hire RaeesRoyal only for Interior Design or Property Management?",
    a: "Yes. Each vertical operates as a standalone desk, or you can bundle advisory, interiors, and leasing.",
  },
  {
    q: "How do society redevelopment consultations work?",
    a: "We assist managing committees with feasibility alignment, vendor shortlisting, and transparent milestone tracking.",
  },
];

export interface ServiceItem {
  slug: string;
  title: string;
  desc: string;
  tag: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "new-projects",
    title: "New Projects",
    desc: "Curated residential & commercial launches across Pune with clear titles and transparent guidance.",
    tag: "Buy & Invest",
    highlights: ["RERA-verified launches", "Direct developer negotiations", "Flexible payment plans"],
  },
  {
    slug: "plots-for-sale",
    title: "Plots for Sale",
    desc: "High-potential land and retail investment opportunities vetted for long-term appreciation.",
    tag: "Land & Retail",
    highlights: ["Title & zoning verification", "Growth-corridor mapping", "End-to-end registration support"],
  },
  {
    slug: "luxury-villas",
    title: "Luxury Villas",
    desc: "Spacious residences, managed rentals, family apartments, and executive stays.",
    tag: "Signature Living",
    highlights: ["Private courtyards & terraces", "Concierge maintenance", "High-yield leasing options"],
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    desc: "Residential, office, commercial, and hospitality interiors tailored to your brand or lifestyle.",
    tag: "Turnkey Spaces",
    highlights: ["3D concept & lighting plans", "Custom millwork & finishes", "On-schedule site supervision"],
  },
  {
    slug: "re-development",
    title: "Re-Development",
    desc: "End-to-end construction and redevelopment execution with ethical project governance.",
    tag: "Execution",
    highlights: ["Society advisory & DPR", "Structural quality audits", "Transparent milestone billing"],
  },
  {
    slug: "property-management",
    title: "Property Management",
    desc: "Hassle-free tenant/landlord coordination, maintenance, documentation, and leasing.",
    tag: "Managed Rental",
    highlights: ["Verified tenant screening", "Rent & agreement tracking", "24/7 facility care"],
  },
];

export const VALUES = [
  "Transparency in dealings",
  "Respecting every individual",
  "Commitment towards work",
  "Quick response to customer complaints",
  "Flexibility in addressing customer needs",
  "Open to constructive criticism",
];

export const TEAM_PILLARS = [
  {
    role: "Advisory & Sales Desk",
    focus: "Residential buying, NRI consultations, and transparent pricing guidance.",
  },
  {
    role: "Project & Redevelopment Cell",
    focus: "Society feasibility, legal vetting, and construction milestone tracking.",
  },
  {
    role: "Interior & Space Studio",
    focus: "Warm architectural interiors, daylight planning, and turnkey handovers.",
  },
  {
    role: "Property Care & Leasing",
    focus: "Tenant onboarding, preventive maintenance, and landlord reporting.",
  },
];

export interface PropertyItem {
  id: string;
  title: string;
  location: string;
  category: string;
  price: string;
  specs: string;
  description: string;
  image: string;
}

export const SAMPLE_PROPERTIES: PropertyItem[] = [
  {
    id: "kothrud-villa",
    title: "Kothrud Courtyard Residence",
    location: "Kothrud, Pune",
    category: "Luxury Villa",
    price: "₹3.40 Cr",
    specs: "4 BHK • 3,200 sq.ft • Managed",
    description:
      "Sunlit courtyard villa near Jijau Masaheb Marg with landscaped sit-outs, cross-ventilation, and dedicated parking.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "bavdhan-skyline",
    title: "Bavdhan Ridge Apartment",
    location: "Bavdhan, Pune",
    category: "New Project",
    price: "₹1.65 Cr",
    specs: "3 BHK • 1,850 sq.ft • Ready to Move",
    description:
      "Elevated hillside apartment overlooking green ridges with clubhouse amenities, EV-ready bays, and clear title.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hospitality-lounge",
    title: "Bespoke Hospitality & Office Fitout",
    location: "Pune Metro",
    category: "Interior Design",
    price: "Custom Quote",
    specs: "Turnkey Architecture • Lighting • Acoustic",
    description:
      "Warm teal-and-amber commercial & lounge interiors crafted for acoustics, guest comfort, and brand recall.",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "baner-greens-plot",
    title: "Baner Highway Commercial Plot",
    location: "Baner, Pune",
    category: "New Project",
    price: "₹4.85 Cr",
    specs: "6,400 sq.ft • NA Approved • Corner",
    description:
      "High-visibility corner parcel suited for showroom retail, clinic headquarters, or boutique studio development.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  },
];
