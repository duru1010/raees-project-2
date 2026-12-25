"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  Trash2,
  CheckCircle2,
  Search,
  ShieldCheck,
  Lock,
  Mail,
  KeyRound,
  LogOut,
} from "lucide-react";
import { COMPANY_INFO, PUNE_LOCALITIES } from "@/data/siteData";

interface ManagedProperty {
  id: string;
  title: string;
  locality: string;
  price: string;
  type: "Buy" | "Rent" | "Redevelopment";
  status: "Published" | "Pending";
}

const DEFAULT_PROPERTIES: ManagedProperty[] = [
  { id: "RR-101", title: "3BHK Courtyard Villa", locality: "Kothrud", price: "₹3.40 Cr", type: "Buy", status: "Published" },
  { id: "RR-102", title: "4BHK Sky Residence", locality: "Baner & Balewadi", price: "₹2.85 Cr", type: "Buy", status: "Published" },
  { id: "RR-103", title: "Executive Penthouse", locality: "Prabhat Road", price: "₹1.35 L/mo", type: "Rent", status: "Pending" },
];

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@raeesroyal.com";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "RaeesRoyal@2026";
const AUTH_STORAGE_KEY = "raeesroyal-admin-auth";

export default function AdminPanelPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [items, setItems] = useState<ManagedProperty[]>(DEFAULT_PROPERTIES);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [locality, setLocality] = useState(PUNE_LOCALITIES[0].name);
  const [price, setPrice] = useState("");
  const [type, setType] = useState<ManagedProperty["type"]>("Buy");
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    try {
      const authed = window.sessionStorage.getItem(AUTH_STORAGE_KEY) === "true";
      setIsAuthenticated(authed);
    } catch {}
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const raw = window.localStorage.getItem("raeesroyal-admin-listings");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {}
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedEmail = loginEmail.trim().toLowerCase();
    if (normalizedEmail === ADMIN_EMAIL.toLowerCase() && loginPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError("");
      setLoginPassword("");
      try {
        window.sessionStorage.setItem(AUTH_STORAGE_KEY, "true");
      } catch {}
    } else {
      setAuthError("Invalid email ID or password.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginPassword("");
    try {
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {}
  };

  const persist = (next: ManagedProperty[]) => {
    setItems(next);
    try {
      window.localStorage.setItem("raeesroyal-admin-listings", JSON.stringify(next));
    } catch {}
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price.trim()) return;
    const next: ManagedProperty[] = [
      {
        id: `RR-${Math.floor(200 + Math.random() * 799)}`,
        title: title.trim(),
        locality,
        price: price.trim(),
        type,
        status: "Published",
      },
      ...items,
    ];
    persist(next);
    setTitle("");
    setPrice("");
    setSavedNotice("Listing saved to Admin Panel.");
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const toggleStatus = (id: string) => {
    persist(
      items.map((it) =>
        it.id === id ? { ...it, status: it.status === "Published" ? "Pending" : "Published" } : it
      )
    );
  };

  const removeItem = (id: string) => {
    persist(items.filter((it) => it.id !== id));
  };

  const filtered = items.filter(
    (it) =>
      it.title.toLowerCase().includes(search.toLowerCase()) ||
      it.locality.toLowerCase().includes(search.toLowerCase()) ||
      it.id.toLowerCase().includes(search.toLowerCase())
  );

  if (!authChecked) {
    return null;
  }

  if (!isAuthenticated) {
    return (
      <section className="max-w-md mx-auto px-5 py-20">
        <div className="bg-white border border-[#731A15]/15 rounded-3xl p-8 shadow-soft space-y-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#731A15]/10 text-[#731A15] flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B7B34]">
              {COMPANY_INFO.name}
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#731A15]">
              Admin Sign In
            </h1>
            <p className="text-xs text-[#241714]/70">
              Enter your administrator email ID and password to access listings.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-[#241714] mb-1"
              >
                Email ID
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#9B7B34] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@raeesroyal.com"
                  className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] pl-10 pr-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#241714] mb-1"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#9B7B34] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] pl-10 pr-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
                />
              </div>
            </div>

            {authError && (
              <p className="text-xs font-semibold text-[#731A15] bg-[#731A15]/10 rounded-xl px-3.5 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#731A15] hover:bg-[#52110E] text-[#FAF7F2] font-semibold py-2.5 text-sm transition-colors"
            >
              Sign In to Admin Panel
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-12 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#731A15]/15 rounded-3xl p-6 shadow-soft">
        <div className="flex items-center gap-4">
          <img src="/logo-mark.png" alt="RaeesRoyal Crest" className="h-12 w-auto object-contain" />
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9B7B34]">
              <ShieldCheck className="w-4 h-4" />
              {COMPANY_INFO.name}
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#731A15]">
              Admin Management Panel
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#9B7B34]/30 text-[#731A15] font-medium">
            Total Listings: {items.length}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#731A15] text-[#FAF7F2] font-medium">
            Published: {items.filter((i) => i.status === "Published").length}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#731A15]/25 text-[#731A15] hover:bg-[#FAF7F2] font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleAdd}
          className="bg-white border border-[#731A15]/15 rounded-3xl p-6 space-y-4 shadow-soft h-fit"
        >
          <h2 className="font-serif text-xl font-bold text-[#731A15] flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#9B7B34]" />
            Add Property Listing
          </h2>

          <div>
            <label className="block text-xs font-semibold text-[#241714] mb-1">Property Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3BHK Garden Flat"
              className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#241714] mb-1">Locality</label>
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
            >
              {PUNE_LOCALITIES.map((loc) => (
                <option key={loc.name} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#241714] mb-1">Price</label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="₹2.40 Cr"
                className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#241714] mb-1">Category</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ManagedProperty["type"])}
                className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#9B7B34]"
              >
                <option value="Buy">Buy</option>
                <option value="Rent">Rent</option>
                <option value="Redevelopment">Redevelopment</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#731A15] hover:bg-[#52110E] text-[#FAF7F2] font-semibold py-2.5 text-sm transition-colors"
          >
            Publish Listing
          </button>

          {savedNotice && (
            <p className="text-xs font-medium text-[#9B7B34] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {savedNotice}
            </p>
          )}
        </form>

        <div className="lg:col-span-2 bg-white border border-[#731A15]/15 rounded-3xl p-6 space-y-4 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#731A15] flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#9B7B34]" />
              Manage Listings
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#9B7B34] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, title, locality..."
                className="w-full rounded-xl border border-[#731A15]/20 bg-[#FAF7F2] pl-9 pr-3 py-2 text-sm outline-none focus:border-[#9B7B34]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#731A15]/15 text-[#9B7B34] text-xs uppercase">
                  <th className="py-3 pr-3">ID</th>
                  <th className="py-3 pr-3">Property</th>
                  <th className="py-3 pr-3">Locality</th>
                  <th className="py-3 pr-3">Price</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#731A15]/10">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF7F2]/70">
                    <td className="py-3 pr-3 font-mono text-xs text-[#731A15]">{item.id}</td>
                    <td className="py-3 pr-3 font-medium text-[#241714]">{item.title}</td>
                    <td className="py-3 pr-3 text-[#241714]/80">{item.locality}</td>
                    <td className="py-3 pr-3 font-semibold text-[#9B7B34]">{item.price}</td>
                    <td className="py-3 pr-3">
                      <button
                        onClick={() => toggleStatus(item.id)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Published"
                            ? "bg-[#731A15]/10 text-[#731A15]"
                            : "bg-[#9B7B34]/15 text-[#9B7B34]"
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="p-1.5 rounded-lg text-[#731A15] hover:bg-[#731A15]/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}