"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export const navLinks = [
  { href: "/#services", label: "Solutions" },
  { href: "/#ai", label: "AI" },
  { href: "/#industries", label: "Industries" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Book a Call" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-[0.82rem] text-silver transition-colors hover:bg-white/5 hover:text-snow">
                {l.label}
              </a>
            </li>
          ))}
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
            className="fixed inset-0 z-50 flex flex-col bg-void/95 px-6 pb-10 pt-5 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo size={28} />
              <button onClick={() => setOpen(false)} className="rounded-full border border-ice/20 p-2.5" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <ul className="mt-12 flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-ice/10 py-4 font-display text-3xl text-snow">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <Link href="/audit" onClick={() => setOpen(false)} className="btn-primary mt-auto justify-center">
              Get your free AI audit <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
