import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, ServicesGrid, Steps, CtaBand } from "@/components/sections/ServiceBlocks";
import { companyProcess } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services: Web, Apps, E-Commerce, SEO, Ads & AI",
  description: "Eleven digital services under one roof: websites, mobile apps, software, AI automation, e-commerce stores, marketplace management, SEO, PPC, social media, branding and ebook publishing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" line1="Everything you need to" line2="build, sell and grow." sub="Eleven specialist services and one accountable team. Choose a single service, or let ThronZ Digital run your whole digital growth engine.">
        <Link href="/contact" className="btn-primary">Get a free growth plan <ArrowUpRight size={16} /></Link>
        <Link href="/#pricing" className="btn-ghost">See pricing</Link>
      </PageHero>
      <ServicesGrid heading={false} />
      <Steps title={<>Simple process. <span className="text-cyan-grad">Serious results.</span></>} steps={companyProcess} />
      <CtaBand />
    </>
  );
}
