import { Award, Clock3, Gem, HandCoins, ScanEye, Users } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";

const FEATURES = [
  {
    icon: Users,
    title: "Experienced Professionals",
    text: "Licensed trade partners and career builders — not day labour. The person who estimates your job oversees its delivery.",
  },
  {
    icon: Gem,
    title: "Quality Materials",
    text: "Specified brands, verified deliveries and Florida-rated assemblies. We document what goes into your walls and roof.",
  },
  {
    icon: HandCoins,
    title: "Transparent Estimates",
    text: "Itemised scopes with material allowances stated in writing. Change orders are priced and approved before work begins.",
  },
  {
    icon: Clock3,
    title: "On-Time Project Management",
    text: "A written schedule with milestones, weekly photo progress reports and a plan for weather days built in from day one.",
  },
  {
    icon: ScanEye,
    title: "Attention to Detail",
    text: "Waterproofing checked before tile, framing checked before drywall, drainage checked before landscaping. Twice, every time.",
  },
  {
    icon: Award,
    title: "Customer Satisfaction",
    text: "Final walkthrough sign-off, care documentation and a responsive team after handover — because reputation is our warranty.",
  },
];

export function WhyUs() {
  return (
    <section className="blueprint-dark relative overflow-hidden bg-navy py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 font-display text-[11rem] leading-none font-black text-white/[0.04] select-none lg:text-[16rem]"
      >
        APEX
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Why Choose Us"
          title={
            <>
              Quality Construction. <span className="text-gradient-amber">Confidence That Lasts.</span>
            </>
          }
          description="Anyone can promise a beautiful finish. We engineer the boring, invisible parts — budgets, schedules, waterproofing, inspections — so the beautiful part survives Florida."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={0.06 * i} className="h-full">
              <article className="group relative h-full bg-navy-2/80 p-8 transition-colors duration-500 hover:bg-[#123252]">
                <span className="font-display absolute top-6 right-7 text-5xl font-black text-white/10 transition-colors duration-500 group-hover:text-amber-400/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="bg-brand-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-navy shadow-lg shadow-orange-500/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-5 text-lg font-extrabold text-white">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{feature.text}</p>
                <span className="bg-brand-gradient mt-6 block h-[3px] w-10 rounded-full transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
