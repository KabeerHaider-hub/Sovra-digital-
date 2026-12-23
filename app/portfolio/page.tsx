import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/sections/ServiceBlocks";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "ThronZ Digital portfolio and case studies. Our first projects are being prepared for publication.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" line1="Our work is" line2="coming soon." sub="We only publish projects that are real, live and approved by the client. Our first ThronZ Digital case studies are being prepared now.">
        <Link href="/contact" className="btn-primary">Start your project <ArrowUpRight size={16} /></Link>
        <Link href="/services" className="btn-ghost">Explore services</Link>
      </PageHero>
      <section className="section !pt-0">
        <div className="container-x">
          <div className="rounded-[1.75rem] border border-dashed border-ice/20 bg-void/50 p-10 text-center backdrop-blur-md md:p-16">
            <p className="font-display text-3xl md:text-4xl">Want to be one of our first featured projects?</p>
            <p className="mx-auto mt-4 max-w-xl text-silver">Early clients get our full attention and launch pricing. Tell us what you want to build and we&apos;ll send a plan within one business day.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
