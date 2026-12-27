import { ArrowRight, Clock3, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { COMPANY } from "./data";
import { Reveal, SectionHeading } from "./shared";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
];

export function Contact() {
  return (
    <section id="contact" className="relative bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Talk to a Builder, <span className="text-gradient-amber">Not a Call Centre.</span>
            </>
          }
          description="Call, email or visit our Orlando office — and if your project is elsewhere in Florida, we'll coordinate the right crew for you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Info column */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <a
                href={`https://www.openstreetmap.org/search?query=${encodeURIComponent("1420 Commerce Boulevard Orlando FL")}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-navy">
                  <MapPin className="h-6 w-6" />
                </span>
                <span>
                  <span className="font-display block font-extrabold text-navy">Office Address</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                    {COMPANY.addressLines[0]}
                    <br />
                    {COMPANY.addressLines[1]}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-5 sm:grid-cols-2">
                <a
                  href={COMPANY.phoneHref}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-navy">
                    <Phone className="h-6 w-6" />
                  </span>
                  <span className="font-display mt-4 block font-extrabold text-navy">Call Us</span>
                  <span className="mt-1 block text-sm font-semibold text-orange-600">{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-navy">
                    <Mail className="h-6 w-6" />
                  </span>
                  <span className="font-display mt-4 block font-extrabold text-navy">Email Us</span>
                  <span className="mt-1 block text-sm font-semibold break-all text-orange-600">{COMPANY.email}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-amber-400">
                    <Clock3 className="h-6 w-6" />
                  </span>
                  <h3 className="font-display font-extrabold text-navy">Business Hours</h3>
                </div>
                <dl className="mt-4 space-y-2">
                  {COMPANY.hours.map(row => (
                    <div key={row.days} className="flex items-center justify-between text-sm">
                      <dt className="font-semibold text-slate-600">{row.days}</dt>
                      <dd className="font-bold text-navy">{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                  <p className="text-sm font-semibold text-slate-500">Follow our builds</p>
                  <div className="flex gap-2">
                    {SOCIALS.map(social => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Apex Construction Group on ${social.label}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-navy transition-all duration-300 hover:bg-amber-500 hover:text-navy"
                      >
                        <social.icon className="h-[18px] w-[18px]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href="#estimate"
                className="bg-brand-gradient font-display group flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-extrabold tracking-widest text-navy uppercase shadow-xl shadow-orange-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-orange-500/45"
              >
                Request a Free Estimate
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          {/* Map column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative h-full min-h-[26rem] overflow-hidden rounded-3xl shadow-xl shadow-navy/15 ring-1 ring-slate-200">
              <iframe
                title="Map showing the Apex Construction Group office area in Orlando, Florida"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-81.42%2C28.52%2C-81.34%2C28.58&layer=mapnik&marker=28.55%2C-81.38"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-2xl bg-navy/92 px-5 py-4 shadow-xl backdrop-blur-sm">
                <p className="font-display text-sm font-extrabold text-white">Apex Construction Group</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  1420 Commerce Blvd, Orlando, FL — demo address
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
