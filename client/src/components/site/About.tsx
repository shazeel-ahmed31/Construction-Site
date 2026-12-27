import { BadgeCheck, Building2, HardHat, Handshake, Ruler } from "lucide-react";
import { Reveal } from "./shared";

const POINTS = [
  {
    icon: HardHat,
    title: "Experienced professionals",
    text: "Project managers, foremen and trade crews who have built across Florida's toughest conditions.",
  },
  {
    icon: Handshake,
    title: "Customer-first approach",
    text: "One accountable point of contact, written scopes and updates you never have to chase.",
  },
  {
    icon: Building2,
    title: "Residential & commercial",
    text: "The same disciplined process whether it is a family home or a multi-storey commercial build.",
  },
  {
    icon: Ruler,
    title: "Measured quality",
    text: "Specifications agreed up front, checked at every stage, and signed off with you at handover.",
  },
];

export function About() {
  return (
    <section id="about" className="blueprint-light relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Image composition */}
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-navy/20">
                <img
                  src="/images/florida-home-2.jpg"
                  alt="Completed modern Florida custom home with palm trees and landscaped grounds"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.15} className="absolute -right-3 -bottom-10 hidden w-56 sm:block lg:-right-8">
              <div className="overflow-hidden rounded-2xl border-4 border-white shadow-2xl shadow-navy/25">
                <img
                  src="/images/framing-blueprint.jpg"
                  alt="Construction professional reviewing blueprints inside a timber-framed building"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal delay={0.25} className="absolute -top-5 -left-3 sm:-left-5">
              <div className="bg-brand-gradient flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl shadow-orange-500/30">
                <BadgeCheck className="h-6 w-6 text-navy" />
                <p className="font-display text-xs leading-tight font-extrabold tracking-wide text-navy uppercase">
                  Committed to
                  <span className="block text-sm">Building Excellence</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal>
              <span className="font-display inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] text-orange-600 uppercase">
                <span className="bg-brand-gradient inline-block h-[2px] w-8 rounded-full" />
                About Apex Construction Group
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Built on Trust. <span className="text-gradient-amber">Driven by Quality.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 leading-relaxed text-slate-600">
                Apex Construction Group was founded on a simple belief: Florida builders should be as
                accountable on paper as they are capable on site. For nearly two decades our teams have
                delivered custom homes, commercial buildings, renovations and storm recovery projects
                across the state — each one managed with written scopes, honest budgets and craftsmanship
                we are willing to put our name on.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                We treat every property as if our own family will live or work in it: proper drainage,
                durable materials, verified waterproofing and finishes checked twice before handover.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {POINTS.map((point, i) => (
                <Reveal key={point.title} delay={0.08 * i}>
                  <div className="group flex gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-navy">
                      <point.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-navy">{point.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{point.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
