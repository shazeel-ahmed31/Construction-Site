import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { PROCESS_STEPS } from "./data";
import { Reveal, SectionHeading } from "./shared";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 45%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });

  return (
    <section id="process" className="blueprint-light overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              From First Idea <span className="text-gradient-amber">to Final Build.</span>
            </>
          }
          description="A proven six-stage system refined over hundreds of Florida projects — so you always know what happens next, what it costs and who is responsible."
        />

        {/* Desktop horizontal timeline */}
        <div ref={trackRef} className="relative mt-20 hidden lg:block">
          <div className="absolute top-[26px] right-[4%] left-[4%] h-[3px] rounded-full bg-slate-200" />
          <motion.div
            style={{ scaleX }}
            className="bg-brand-gradient absolute top-[26px] right-[4%] left-[4%] h-[3px] origin-left rounded-full"
          />
          <ol className="relative grid grid-cols-6 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group text-center"
              >
                <div className="relative mx-auto flex h-[52px] w-[52px] items-center justify-center">
                  <span className="font-display bg-brand-gradient relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full text-base font-black text-navy shadow-lg shadow-orange-500/30 ring-4 ring-white transition-transform duration-500 group-hover:scale-110">
                    {step.number}
                  </span>
                </div>
                <div className="mt-5 overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-200 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-display mt-4 text-[0.95rem] leading-snug font-extrabold text-navy">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[11rem] text-[0.82rem] leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <div className="relative mt-14 lg:hidden">
          <div className="absolute top-2 bottom-2 left-[25px] w-[3px] rounded-full bg-slate-200" />
          <motion.div
            style={{ scaleY: scaleX }}
            className="bg-brand-gradient absolute top-2 bottom-2 left-[25px] w-[3px] origin-top rounded-full"
          />
          <ol className="relative space-y-8">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={0.05 * i}>
                <li className="flex gap-5">
                  <span className="font-display bg-brand-gradient relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-base font-black text-navy shadow-lg shadow-orange-500/30 ring-4 ring-white">
                    {step.number}
                  </span>
                  <div className="min-w-0 flex-1 overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
                    <img src={step.image} alt={step.imageAlt} loading="lazy" className="aspect-[16/8] w-full object-cover" />
                    <div className="p-5">
                      <h3 className="font-display font-extrabold text-navy">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
