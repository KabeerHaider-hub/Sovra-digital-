"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { groups, services, priceLabel } from "@/lib/services";
import { serviceIcons } from "@/components/sections/ServiceBlocks";
import { Logo } from "./Logo";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drop, setDrop] = useState(false);
  const [mobileSvc, setMobileSvc] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setDrop(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        aria-label="Main"
        className={`container-x flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-6 ${scrolled ? "glass-strong shadow-[0_10px_40px_-20px_rgba(0,217,255,0.5)]" : "border border-transparent"}`}
      >
        <Link href="/" aria-label="ThronZ Digital home" className="shrink-0">
          <Logo size={28} animated />
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) =>
            l.label === "Services" ? (
              <li key={l.href} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <button
                  type="button"
                  aria-expanded={drop}
                  aria-haspopup="true"
                  onClick={() => setDrop((d) => !d)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.82rem] transition-colors hover:bg-white/5 hover:text-snow ${drop ? "bg-white/5 text-snow" : "text-silver"}`}
                >
                  Services <ChevronDown size={14} className={`transition-transform duration-300 ${drop ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {drop && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[min(940px,92vw)] -translate-x-1/2 pt-4"
                    >
                      <div className="rounded-[1.75rem] border border-ice/15 bg-[#070d18]/[0.97] p-6 shadow-[0_30px_80px_-30px_rgba(0,217,255,0.45)] backdrop-blur-xl">
                        <div className="grid grid-cols-4 gap-6">
                          {groups.map((g) => (
                            <div key={g.id}>
                              <p className="font-serif text-xs tracking-[0.3em] text-champagne">{g.title.toUpperCase()}</p>
                              <ul className="mt-3 space-y-1">
                                {services.filter((s) => s.group === g.id).map((s) => {
                                  const Icon = serviceIcons[s.icon];
                                  return (
                                    <li key={s.slug}>
                                      <Link href={`/services/${s.slug}`} onClick={() => setDrop(false)} className="group flex gap-3 rounded-xl p-2 transition-colors hover:bg-white/5">
                                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-ice/15 bg-void/50 text-cyan"><Icon size={15} /></span>
                                        <span>
                                          <span className="block text-[0.84rem] leading-snug text-snow group-hover:text-cyan">{s.title}</span>
                                          <span className="block font-mono text-[0.6rem] uppercase tracking-[0.15em] text-silver/70">{priceLabel(s)}</span>
                                        </span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-ice/10 pt-4">
                          <p className="text-sm text-silver">Not sure what you need? We&apos;ll recommend the right package.</p>
                          <Link href="/services" onClick={() => setDrop(false)} className="inline-flex items-center gap-1.5 text-sm text-snow hover:text-cyan">All services <ArrowUpRight size={14} /></Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-3.5 py-2 text-[0.82rem] text-silver transition-colors hover:bg-white/5 hover:text-snow">
                  {l.label}
                </a>
              </li>
            )
          )}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/audit" className="btn-primary hidden !px-4 !py-2.5 !text-[0.7rem] sm:inline-flex">
            Free AI Audit <ArrowUpRight size={14} />
          </Link>
          <button onClick={() => setOpen(true)} className="rounded-full border border-ice/20 p-2.5 text-snow lg:hidden" aria-label="Open menu">
            <Menu size={18} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-void/95 px-6 pb-10 pt-5 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo size={28} />
              <button onClick={() => setOpen(false)} className="rounded-full border border-ice/20 p-2.5" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <ul className="mt-8 flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="border-b border-ice/10">
                  {l.label === "Services" ? (
                    <>
                      <button type="button" aria-expanded={mobileSvc} onClick={() => setMobileSvc((v) => !v)} className="flex w-full items-center justify-between py-3.5 font-display text-2xl text-snow">
                        Services <ChevronDown size={22} className={`text-cyan transition-transform duration-300 ${mobileSvc ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileSvc && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="space-y-4 pb-4">
                              {groups.map((g) => (
                                <div key={g.id}>
                                  <p className="font-serif text-[0.68rem] tracking-[0.3em] text-champagne">{g.title.toUpperCase()}</p>
                                  <ul className="mt-1.5">
                                    {services.filter((s) => s.group === g.id).map((s) => (
                                      <li key={s.slug}>
                                        <Link href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex items-center justify-between gap-3 py-1.5 text-[0.95rem] text-silver hover:text-snow">
                                          <span>{s.title}</span>
                                          <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-silver/60">{priceLabel(s)}</span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                              <Link href="/services" onClick={() => setOpen(false)} className="inline-flex items-center gap-1.5 text-sm text-cyan">All services <ArrowUpRight size={14} /></Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a href={l.href} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl text-snow">
                      {l.label}
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>
            <Link href="/audit" onClick={() => setOpen(false)} className="btn-primary mt-8 shrink-0 justify-center">
              Get your free AI audit <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
