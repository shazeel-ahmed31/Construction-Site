import { ArrowUp, CheckCircle2, Facebook, Instagram, Linkedin, Loader2, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import { useState, type FormEvent } from "react";
import { trpc } from "@/lib/trpc";
import { COMPANY, NAV_LINKS, SERVICE_AREAS, SERVICE_CATEGORIES } from "./data";
import { Logo } from "./Logo";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const subscribe = trpc.newsletter.subscribe.useMutation();

  const onSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    try {
      await subscribe.mutateAsync({ email: email.trim() });
      setDone(true);
    } catch {
      setError("Something went wrong — please try again.");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="hazard-stripes h-2 w-full opacity-90" aria-hidden />
      <div className="blueprint-dark absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Back to top — Apex Construction Group">
              <Logo variant="light" />
            </a>
            <p className="font-display mt-3 text-xs font-bold tracking-[0.3em] text-amber-400 uppercase">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Florida general contractors for custom homes, commercial builds, renovations, roofing,
              concrete and storm recovery — delivered with transparent estimates and accountable project
              management.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                {COMPANY.addressLines[0]}, {COMPANY.addressLines[1]}
              </p>
              <p>
                <a href={COMPANY.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-amber-300">
                  <Phone className="h-4 w-4 text-amber-400" /> {COMPANY.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 transition-colors hover:text-amber-300">
                  <Mail className="h-4 w-4 text-amber-400" /> {COMPANY.email}
                </a>
              </p>
            </div>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Apex Construction Group on ${social.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-amber-400 hover:bg-amber-500 hover:text-navy"
                >
                  <social.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="font-display text-sm font-extrabold tracking-[0.22em] text-white uppercase">
              Quick Links
            </h3>
            <span className="bg-brand-gradient mt-3 block h-[3px] w-10 rounded-full" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-amber-300">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#estimate" className="font-semibold text-amber-300 transition-colors hover:text-white">
                  Request a Free Estimate
                </a>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="font-display text-sm font-extrabold tracking-[0.22em] text-white uppercase">
              Our Services
            </h3>
            <span className="bg-brand-gradient mt-3 block h-[3px] w-10 rounded-full" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <a
                    href={`#estimate?type=${encodeURIComponent(cat.projectType)}`}
                    className="transition-colors hover:text-amber-300"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Areas + newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-extrabold tracking-[0.22em] text-white uppercase">
              Service Areas
            </h3>
            <span className="bg-brand-gradient mt-3 block h-[3px] w-10 rounded-full" />
            <p className="mt-5 text-sm leading-relaxed">
              {SERVICE_AREAS.map(a => a.city).join(" · ")}
            </p>

            <h3 className="font-display mt-8 text-sm font-extrabold tracking-[0.22em] text-white uppercase">
              Building Tips, Monthly
            </h3>
            {done ? (
              <p className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                You're subscribed — welcome aboard.
              </p>
            ) : (
              <form onSubmit={onSubscribe} className="mt-4" noValidate aria-label="Newsletter signup">
                <div className="flex overflow-hidden rounded-full border border-white/20 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400">
                  <label htmlFor="footer-newsletter" className="sr-only">Email address for newsletter</label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={subscribe.isPending}
                    aria-label="Subscribe to newsletter"
                    className="bg-brand-gradient flex shrink-0 items-center justify-center px-4 text-navy transition-opacity hover:opacity-85 disabled:opacity-60"
                  >
                    {subscribe.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                  </button>
                </div>
                {error && <p role="alert" className="mt-2 text-xs font-medium text-red-300">{error}</p>}
                <p className="mt-2 text-xs text-slate-500">Practical Florida building and maintenance notes. No spam, unsubscribe anytime.</p>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-relaxed text-slate-400">
            © {new Date().getFullYear()} Apex Construction Group. All rights reserved. Demo website —
            business details, reviews and service areas are illustrative and should be replaced with
            verified information before launch.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="bg-brand-gradient group flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold tracking-widest text-navy uppercase shadow-lg shadow-orange-500/20 transition-all duration-300 hover:scale-105"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
