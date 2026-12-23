import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Steps, CtaBand } from "@/components/sections/ServiceBlocks";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { companyProcess } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "ThronZ Digital is a full-service digital agency: one team for websites, apps, software, AI, e-commerce, marketing, branding and publishing.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Mission", "Give growing businesses the technology, marketing and creative firepower of a big agency, at prices built for where they are today."],
  ["Vision", "Be the only digital partner a brand needs, from its first website to its hundredth market."],
  ["Promise", "Honest advice, fixed written scopes, transparent reporting and a team that wins only when you do."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About ThronZ Digital" line1="One team." line2="Every channel." sub="ThronZ Digital brings developers, designers, marketers, writers and marketplace specialists together as one team, so your website, apps, marketing and sales channels finally move in the same direction.">
        <Link href="/services" className="btn-primary">Our services <ArrowUpRight size={16} /></Link>
        <Link href="/contact" className="btn-ghost">Talk to us</Link>
      </PageHero>
      <section className="section">
        <div className="container-x grid gap-10 lg:gap-14 lg:grid-cols-12 [&>*]:min-w-0">
          <div className="lg:col-span-6">
            <SectionHead eyebrow="Our story" title={<>Built for businesses that <span className="font-serif italic text-champagne">want more for less.</span></>} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-silver">Most growing businesses end up managing five different freelancers and agencies, each with its own invoice, timeline and excuses. ThronZ Digital was created to replace that patchwork with one accountable team and one plan.</p>
              <p className="mt-4 text-lg leading-relaxed text-silver">Build work such as websites, apps, software and branding is quoted as a one-time project. Ongoing marketing and marketplace management run on monthly plans you can change as you grow. Every engagement has one project lead who owns the plan, the timeline and the reporting.</p>
              <p className="mt-4 text-lg leading-relaxed text-silver">The name comes from <em className="font-serif not-italic text-champagne">throne</em>, spelled for a new generation: we build the systems that put our clients on top of their market.</p>
            </Reveal>
          </div>
          <div className="grid gap-4 lg:col-span-6">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass rounded-2xl p-7">
                <p className="eyebrow">{t}</p>
                <p className="mt-3 text-lg text-snow/90">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Steps title={<>Five steps. <span className="text-cyan-grad">One plan.</span></>} steps={companyProcess} />
      <CtaBand title="Let's build what's next" />
    </>
  );
}
