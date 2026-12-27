import { CloudRainWind, Droplets, FileCheck2, Leaf, ShieldCheck, ThermometerSun, Wind } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const ITEMS = [
  {
    icon: Wind,
    title: "Hurricane & Wind Considerations",
    text: "Roof assemblies, connections and openings selected with Florida wind loads in mind — designed, permitted and inspected accordingly.",
  },
  {
    icon: ShieldCheck,
    title: "Impact-Resistant Openings",
    text: "Guidance on impact-rated windows and doors and properly anchored shutters for storm-season peace of mind.",
  },
  {
    icon: Droplets,
    title: "Moisture & Humidity Control",
    text: "Waterproofing layers, flashing details and ventilation strategies that keep humidity from becoming hidden damage.",
  },
  {
    icon: CloudRainWind,
    title: "Drainage & Water Management",
    text: "Grading, gutters and hardscape falls planned for intense rain events — water directed away, never against the structure.",
  },
  {
    icon: ThermometerSun,
    title: "Heat-Smart Materials",
    text: "Exterior finishes and roofing colours chosen for sun exposure, salt air and energy performance in our climate.",
  },
  {
    icon: Leaf,
    title: "Energy-Efficient Building",
    text: "Insulation, shading and efficient systems that lower cooling loads through long Florida summers.",
  },
  {
    icon: FileCheck2,
    title: "Codes, Permits & Inspections",
    text: "We coordinate local permitting and inspection stages as part of the build plan, so paperwork never becomes the bottleneck.",
  },
];

export function FloridaExpertise() {
  return (
    <section className="blueprint-light relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Video panel */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-3xl shadow-2xl shadow-navy/25">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/concrete-work.jpg"
                aria-label="Workers pouring and finishing wet concrete during foundation construction"
              >
                <source src="/videos/concrete.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/20" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display text-xs font-bold tracking-[0.28em] text-amber-300 uppercase">
                  On site in Florida
                </p>
                <p className="font-display mt-2 text-2xl leading-snug font-extrabold text-white">
                  Foundations poured for Florida soil, rain and heat.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Curing, drainage and slab detailing are planned around our climate from the first truck —
                  not adapted after the fact.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Copy + items */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Florida Construction Expertise"
              title={
                <>
                  Built for Florida. <span className="text-gradient-amber">Built to Last.</span>
                </>
              }
              description="Building here means building for hurricane season, driving rain, salt air and relentless sun. Our detailing and material choices start from those realities."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ITEMS.map((item, i) => (
                <Reveal key={item.title} delay={0.05 * i}>
                  <article
                    className={`group flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/70 hover:bg-white hover:shadow-xl hover:shadow-navy/10 ${
                      i === ITEMS.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-amber-400 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-navy">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-navy">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
