import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { COMPANY, NAV_LINKS } from "./data";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "bg-navy/95 shadow-[0_10px_40px_rgba(10,31,51,0.35)] backdrop-blur-md"
          : "bg-gradient-to-b from-navy/70 to-transparent"
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" aria-label="Apex Construction Group — home" onClick={() => setOpen(false)}>
          <Logo variant="light" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[0.92rem] font-semibold text-white/90 transition-colors hover:text-white"
            >
              {link.label}
              <span className="bg-brand-gradient absolute -bottom-0.5 left-0 h-[2.5px] w-0 rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-amber-400 xl:flex"
          >
            <Phone className="h-4 w-4 text-amber-400" />
            {COMPANY.phoneDisplay}
          </a>
          <a
            href="#estimate"
            className="bg-brand-gradient group hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-navy shadow-lg shadow-orange-500/25 transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display block rounded-xl px-4 py-3 text-base font-bold text-white transition-colors hover:bg-white/10 hover:text-amber-400"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#estimate"
                onClick={() => setOpen(false)}
                className="bg-brand-gradient mt-3 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-base font-bold text-navy"
              >
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-amber-400" /> Call {COMPANY.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
