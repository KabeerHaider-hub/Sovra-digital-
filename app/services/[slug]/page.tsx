import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Included, Steps, WhyUs, Packages, FaqList, CtaBand } from "@/components/sections/ServiceBlocks";
import { services, getService, priceLabel } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: `${s.short} ${priceLabel(s)}.`, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.short,
    provider: { "@type": "Organization", name: "ThronZ Digital", url: SITE_URL },
    offers: s.packages.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "USD" })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow={s.title} line1={s.headline[0]} line2={s.headline[1]} sub={s.intro}>
        <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="btn-primary">Get a free quote <ArrowUpRight size={16} /></Link>
        <a href="#packages" className="btn-gold">View packages · {priceLabel(s)}</a>
      </PageHero>
      <Included s={s} />
      <Steps title={<>How we deliver <span className="text-cyan-grad">{s.title.toLowerCase()}.</span></>} steps={s.process.map((t) => ({ t }))} />
      <WhyUs s={s} />
      <Packages s={s} />
      <FaqList items={s.faqs} />
      <CtaBand title={`Let's talk about your project`} />
    </>
  );
}
