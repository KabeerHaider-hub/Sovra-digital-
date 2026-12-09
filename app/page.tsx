import Hero from "@/components/sections/Hero";
import { Marquee, Problem, Services, AIAction, Commitments } from "@/components/sections/Core";
import { AuditTeaser, RoyalReceptionist } from "@/components/sections/Products";
import { Industries, Work, Process, GrowthOS, Pricing, Roadmap, About, Testimonials, FAQ } from "@/components/sections/Business";
import { Contact, FinalCTA } from "@/components/sections/Contact";
import BuildHud from "@/components/ui/BuildHud";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Problem />
      <Services />
      <AIAction />
      <Commitments />
      <AuditTeaser />
      <RoyalReceptionist />
      <Industries />
      <Work />
      <Process />
      <GrowthOS />
      <Pricing />
      <Roadmap />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <FinalCTA />
      <BuildHud />
    </>
  );
}
