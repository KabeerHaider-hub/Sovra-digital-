import Link from "next/link";
import { Logo } from "./Logo";
import { brand } from "@/lib/content";
import { services } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ice/10 bg-gradient-to-b from-transparent via-void/40 to-void/80 px-5 pb-10 pt-14 md:px-10 md:pt-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-12">
          <div className="col-span-2 md:col-span-3">
            <Logo size={34} />
            <p className="mt-6 max-w-xs text-silver">{brand.statement}</p>
            <p className="mt-3 font-serif text-sm tracking-[0.2em] text-champagne">{brand.tagline}</p>
          </div>
          <FooterCol title="Build & Sell" items={services.slice(0, 6).map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} />
          <FooterCol title="Grow & Create" items={[...services.slice(6).map((s) => ({ label: s.title, href: `/services/${s.slug}` })), { label: "About", href: "/about" }, { label: "Portfolio", href: "/portfolio" }, { label: "Contact", href: "/contact" }]} />
          <div className="col-span-2 md:col-span-3">
            <h3 className="eyebrow">Contact</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-silver">
              <li><span className="text-snow/50">Email · </span>{brand.email}</li>
              <li><span className="text-snow/50">Phone · </span>{brand.phone}</li>
              <li>{brand.location}</li>
              <li className="pt-2 text-xs text-silver/60">Contact details are placeholders until launch.</li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {brand.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="btn-ghost !px-3 !py-1.5 !text-[0.65rem]">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t md:mt-16 border-ice/10 pt-8 text-xs text-silver/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ThronZ Digital. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/audit" className="hover:text-snow">Free AI Audit</Link>
            <Link href="/privacy" className="hover:text-snow">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-snow">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="md:col-span-3">
      <h3 className="eyebrow">{title}</h3>
      <ul className="mt-4 space-y-2 text-[0.82rem] md:mt-5 md:space-y-2.5 md:text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-silver transition-colors hover:text-snow">{i.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
