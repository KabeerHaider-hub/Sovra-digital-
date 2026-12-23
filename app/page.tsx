import Hero from "@/components/sections/Hero";
import { Marquee, AIAction } from "@/components/sections/Core";
import { AuditTeaser } from "@/components/sections/Products";
import { Pillars, ServicesGrid, PricingOverview, Steps, FaqList } from "@/components/sections/ServiceBlocks";
import { Contact, FinalCTA } from "@/components/sections/Contact";
import BuildHud from "@/components/ui/BuildHud";
import { companyProcess, faqs } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Pillars />
      <ServicesGrid />
      <AIAction />
      <AuditTeaser />
      <Steps title={<>Five steps. <span className="text-cyan-grad">One plan.</span></>} steps={companyProcess} />
      <PricingOverview />
      <FaqList items={faqs} />
      <Contact />
      <FinalCTA />
      <BuildHud />
    </>
  );
}
