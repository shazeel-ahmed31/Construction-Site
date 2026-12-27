import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SERVICE_CATEGORIES } from "./data";
import { Reveal, SectionHeading } from "./shared";

export function Services() {
  const [active, setActive] = useState<string>("all");
  const visible =
    active === "all" ? SERVICE_CATEGORIES : SERVICE_CATEGORIES.filter(s => s.id === active);

  return (
    <section id="services" className="relative bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Construction Services, <span className="text-gradient-amber">Under One Roof</span>
            </>
          }
          description="Eight specialist divisions covering residential, commercial, renovation, exterior and storm-recovery work across Florida. Filter by category, then request a free estimate for your exact scope."
        />

        {/* Filter tabs */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center"
          >
            <button
              role="tab"
              aria-selected={active === "all"}
              onClick={() => setActive("all")}
              className={cn(
                "font-display shrink-0 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-all duration-300",
                active === "all"
                  ? "bg-navy text-white shadow-lg shadow-navy/25"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy"
              )}
            >
              All Services
            </button>
            {SERVICE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={cn(
                  "font-display shrink-0 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-all duration-300",
                  active === cat.id
                    ? "bg-navy text-white shadow-lg shadow-navy/25"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Cards */}
        <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map(cat => (
              <motion.article
                layout
                key={cat.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-200/70 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/20 hover:ring-amber-400/60"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                  <span className="bg-brand-gradient font-display absolute top-4 left-4 rounded-full px-3 py-1 text-[0.65rem] font-extrabold tracking-widest text-navy uppercase shadow-md">
                    {cat.label}
                  </span>
                  <span className="absolute right-4 bottom-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-amber-500 text-navy opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl leading-snug font-extrabold text-navy">{cat.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {cat.items.map(item => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[0.72rem] font-semibold text-slate-700"
                      >
                        <Check className="h-3 w-3 text-orange-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`#estimate?type=${encodeURIComponent(cat.projectType)}`}
                    className="font-display group/link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold tracking-wide text-orange-600 uppercase transition-colors hover:text-navy"
                    aria-label={`Explore ${cat.label} — request a free estimate`}
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </a>
                </div>
                <span className="bg-brand-gradient absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
            Don't see your project listed? Most scopes blend several divisions — tell us what you're
            planning and we'll map the right crew to it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
