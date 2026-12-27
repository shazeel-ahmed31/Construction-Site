import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { PROJECT_FILTERS, PROJECTS, type Project } from "./data";
import { Reveal, SectionHeading } from "./shared";

export function Projects() {
  const [filter, setFilter] = useState<string>("All Projects");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "All Projects" ? PROJECTS : PROJECTS.filter(p => p.category === filter)),
    [filter]
  );

  const close = useCallback(() => setLightboxIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex(prev =>
        prev === null ? prev : (prev + dir + visible.length) % visible.length
      );
    },
    [visible.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, close, step]);

  const current: Project | null = lightboxIndex !== null ? visible[lightboxIndex] : null;

  return (
    <section id="projects" className="relative bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Recent Work"
          title={
            <>
              Built With Precision. <span className="text-gradient-amber">Designed to Last.</span>
            </>
          }
          description="A selection of illustrative projects showing the range of our residential, commercial, renovation, roofing and concrete work. Tap any project to view it up close."
        />

        <Reveal delay={0.1}>
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center" role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map(f => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => {
                  setFilter(f);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "font-display shrink-0 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-all duration-300",
                  filter === f
                    ? "bg-brand-gradient text-navy shadow-lg shadow-orange-500/30"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-navy hover:text-navy"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 columns-1 gap-6 sm:columns-2 xl:columns-3 [&>*]:mb-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.button
                layout
                key={project.id}
                type="button"
                onClick={() => setLightboxIndex(i)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative block w-full overflow-hidden rounded-3xl text-left shadow-md shadow-slate-200 ring-1 ring-slate-200 transition-shadow duration-500 hover:shadow-2xl hover:shadow-navy/25 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none"
                aria-label={`View project: ${project.title} in ${project.location}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className={cn(
                    "w-full object-cover transition-transform duration-700 group-hover:scale-110",
                    project.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="bg-brand-gradient font-display absolute top-4 left-4 rounded-full px-3 py-1 text-[0.65rem] font-extrabold tracking-widest text-navy uppercase shadow-md">
                  {project.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className="font-display text-xl font-extrabold text-white">{project.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-amber-300">
                    <MapPin className="h-3.5 w-3.5" /> {project.location}
                  </p>
                  <p className="mt-1.5 max-h-0 overflow-hidden text-sm text-slate-200 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">
                    {project.scope}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-500">
            Project names and locations shown are illustrative examples of the types of work we deliver.
            Ask us for full case studies relevant to your project.
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} — project photo viewer`}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close viewer"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous project"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-navy sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next project"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-navy sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.figure
              key={current.id}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-5xl"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={current.image}
                alt={current.imageAlt}
                className="max-h-[72vh] w-full rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-5 text-center">
                <p className="font-display text-xl font-extrabold text-white">{current.title}</p>
                <p className="mt-1 text-sm text-amber-300">
                  {current.category} · {current.location} · {current.scope}
                </p>
                <p className="mt-2 text-xs tracking-widest text-slate-400 uppercase">
                  {(lightboxIndex ?? 0) + 1} / {visible.length} — use arrow keys to browse
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
