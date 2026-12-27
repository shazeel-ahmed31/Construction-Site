import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { REVIEWS, type Review } from "./data";
import { Reveal, SectionHeading } from "./shared";

function initials(name: string) {
  return name
    .split(" ")
    .map(part => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="group relative flex w-[19rem] shrink-0 flex-col rounded-3xl bg-white p-7 shadow-lg shadow-slate-200/80 ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:shadow-navy/15 hover:ring-amber-400/60 sm:w-[23rem]">
      <Quote className="absolute top-5 right-6 h-9 w-9 text-amber-500/15 transition-colors duration-500 group-hover:text-amber-500/35" />
      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-slate-700">"{review.text}"</p>
      <footer className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
        <span className="bg-brand-gradient font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black text-navy shadow-md shadow-orange-500/25">
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="font-display truncate font-bold text-navy">{review.name}</p>
          <p className="truncate text-xs text-slate-500">
            {review.project} · {review.location}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-slate-500 uppercase">
          Client Review
        </span>
      </footer>
    </article>
  );
}

export function Testimonials() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    // Temporarily pause, jump one card width, then resume — seamless with the loop.
    setPaused(true);
    const card = track.querySelector<HTMLElement>("article");
    const amount = (card ? card.offsetWidth + 24 : 360) * dir;
    track.scrollLeft += amount;
    window.setTimeout(() => setPaused(false), 1400);
  };

  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Reviews"
          title={
            <>
              What Our Clients <span className="text-gradient-amber">Say.</span>
            </>
          }
          description="Real project types, honest words. Hover or touch to pause and read — the reviews keep rolling so every voice gets its moment."
        />
      </div>

      <Reveal delay={0.1}>
        <div
          className="marquee-viewport relative mt-14 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-label="Client reviews carousel. Reviews scroll automatically and pause on hover."
        >
          <div
            ref={trackRef}
            className={cn(
              "marquee-track flex w-max gap-6 px-6 py-4",
              (paused || reducedMotion) && "marquee-paused"
            )}
            style={{ animationDuration: `${REVIEWS.length * 7}s` }}
          >
            {doubled.map((review, i) => (
              <div key={`${review.name}-${i}`} className={i % 3 === 0 ? "float-soft" : undefined}>
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <p className="max-w-md text-xs leading-relaxed text-slate-500">
          Reviews shown are illustrative demonstration content written to reflect typical client
          experiences. Replace with verified reviews before launch.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll reviews backwards"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-navy shadow-sm transition-all duration-300 hover:border-amber-500 hover:bg-amber-500 hover:text-navy"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll reviews forwards"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-navy shadow-sm transition-all duration-300 hover:border-amber-500 hover:bg-amber-500 hover:text-navy"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
