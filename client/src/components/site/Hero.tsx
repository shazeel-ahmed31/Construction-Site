import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, ClipboardCheck, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { Counter } from "./shared";

const STATS = [
  { value: 480, suffix: "+", label: "Projects completed" },
  { value: 18, suffix: "", label: "Years in Florida" },
  { value: 98, suffix: "%", label: "On-time delivery" },
  { value: 35, suffix: "+", label: "In-house professionals" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-svh items-center overflow-hidden bg-navy">
      {/* Construction video background */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 -bottom-[12%]">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          aria-label="Aerial view of an active construction site with steel framing and tower cranes"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      <div className="blueprint-dark absolute inset-0 opacity-60" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-36 pb-28 sm:px-6 lg:px-8"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.p
            variants={item}
            className="font-display inline-flex items-center gap-2.5 rounded-full border border-amber-400/40 bg-navy/60 px-4 py-2 text-[0.7rem] font-bold tracking-[0.3em] text-amber-300 uppercase backdrop-blur-sm sm:text-xs"
          >
            <span className="bg-brand-gradient h-2 w-2 animate-pulse rounded-full" />
            Florida's Trusted Construction Partner
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display mt-6 text-[2.6rem] leading-[1.04] font-black tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Building Your Vision.
            <span className="text-gradient-amber block">Creating Your Future.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
            From residential construction to commercial developments and complete property renovations, we
            deliver quality craftsmanship and dependable construction solutions built to last.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="bg-brand-gradient group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-sm font-bold tracking-wide text-navy uppercase shadow-xl shadow-orange-500/30 transition-all duration-300 hover:scale-[1.04] hover:shadow-orange-500/50"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#estimate"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-white/70 px-7 py-3.5 font-display text-sm font-bold tracking-wide text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-amber-400 hover:bg-amber-400/10 hover:text-amber-300"
            >
              <ClipboardCheck className="h-4 w-4" />
              Request a Free Estimate
            </a>
          </motion.div>

          <motion.p variants={item} className="mt-6 flex items-center gap-2 text-sm text-slate-300">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            Transparent estimates · Licensed trade partners · No-obligation consultation
          </motion.p>
        </motion.div>

        {/* Animated stats */}
        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md lg:grid-cols-4"
        >
          {STATS.map(stat => (
            <div key={stat.label} className="bg-navy/55 px-5 py-5">
              <dt className="order-2 mt-1 block text-[0.7rem] font-semibold tracking-wider text-slate-300 uppercase">
                {stat.label}
              </dt>
              <dd className="font-display order-1 text-3xl font-extrabold text-white">
                <Counter to={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll down to About section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/80 transition-colors hover:text-amber-400 md:flex"
      >
        <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current pt-1.5">
          <span className="scroll-dot h-2 w-1 rounded-full bg-current" />
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
