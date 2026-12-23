import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { FaqList } from "@/components/sections/ServiceBlocks";
import { contactFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell ThronZ Digital about your project. We reply within one business day with next steps and a quote.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
      <FaqList items={contactFaqs} eyebrow="Before you get in touch" />
    </div>
  );
}
