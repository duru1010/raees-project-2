"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ContactSection } from "@/components/ValuesAndContact";

function ContactInner() {
  const params = useSearchParams();
  const inquiry = params.get("inquiry") ?? "";
  return <ContactSection defaultSubject={inquiry ? `Inquiry: ${inquiry}` : ""} />;
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[#5C534C]">Loading...</div>}>
      <ContactInner />
    </Suspense>
  );
}
