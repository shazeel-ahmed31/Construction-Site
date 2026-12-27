import { MapPin } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SERVICE_AREAS } from "./data";
import { Reveal, SectionHeading } from "./shared";

/* Stylised Florida silhouette with approximate city positions (viewBox 0 0 400 380) */
const CITY_POINTS: Record<string, { x: number; y: number }> = {
  Jacksonville: { x: 322, y: 58 },
  Orlando: { x: 252, y: 178 },
  Tampa: { x: 188, y: 205 },
  Sarasota: { x: 176, y: 242 },
  "Fort Myers": { x: 178, y: 278 },
  Naples: { x: 192, y: 300 },
  "West Palm Beach": { x: 292, y: 262 },
  "Fort Lauderdale": { x: 282, y: 282 },
  Miami: { x: 268, y: 308 },
};

export function ServiceAreas() {
  const [active, setActive] = useState<string>("Orlando");

  return (
    <section id="areas" className="blueprint-light relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Areas"
          title={
            <>
              Proudly Serving Communities <span className="text-gradient-amber">Across Florida.</span>
            </>
          }
          description="From the Panhandle border to the Keys corridor, our crews mobilise statewide. Select a city to see how we typically support projects there."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Map */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl bg-navy p-6 shadow-2xl shadow-navy/25">
              <div className="blueprint-dark absolute inset-0" />
              <svg viewBox="0 0 400 380" className="relative w-full" role="img" aria-label="Stylised map of Florida with service city markers">
                <path
                  d="M58 44 L150 30 L238 34 L330 48 L356 78 L338 118 L312 148 L300 176 L308 208 L296 244 L282 282 L262 330 L246 352 L232 330 L226 292 L206 288 L196 252 L180 238 L150 232 L128 206 L104 178 L86 140 L64 104 Z"
                  fill="#123252"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {Object.entries(CITY_POINTS).map(([city, pt]) => {
                  const isActive = active === city;
                  return (
                    <g
                      key={city}
                      className="cursor-pointer"
                      onClick={() => setActive(city)}
                      role="button"
                      aria-label={`Show ${city} service details`}
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === "Enter" || e.key === " ") setActive(city);
                      }}
                    >
                      {isActive && (
                        <circle cx={pt.x} cy={pt.y} r="17" fill="none" stroke="#F59E0B" strokeWidth="1.5" opacity="0.7">
                          <animate attributeName="r" values="10;20;10" dur="2.2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.8;0.15;0.8" dur="2.2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle cx={pt.x} cy={pt.y} r={isActive ? 7 : 5} fill={isActive ? "#F97316" : "#FBBF24"} stroke="#0A1F33" strokeWidth="1.5" />
                      <text
                        x={pt.x + 11}
                        y={pt.y + 4}
                        fill={isActive ? "#FFFFFF" : "#CBD5E1"}
                        fontSize="12.5"
                        fontWeight={isActive ? 800 : 600}
                        fontFamily="Archivo, sans-serif"
                      >
                        {city}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="relative mt-3 text-center text-xs text-slate-400">
                Stylised illustration — not to scale.
              </p>
            </div>
          </Reveal>

          {/* City cards */}
          <div className="lg:col-span-7">
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_AREAS.map((area, i) => {
                const isActive = active === area.city;
                return (
                  <Reveal key={area.city} delay={0.04 * i}>
                    <button
                      type="button"
                      onClick={() => setActive(area.city)}
                      aria-pressed={isActive}
                      className={cn(
                        "group w-full rounded-2xl border p-5 text-left transition-all duration-500",
                        isActive
                          ? "border-amber-500 bg-navy shadow-xl shadow-navy/25"
                          : "border-slate-200 bg-white hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                          isActive ? "bg-brand-gradient text-navy" : "bg-amber-100 text-orange-600 group-hover:bg-amber-500 group-hover:text-navy"
                        )}
                      >
                        <MapPin className="h-[18px] w-[18px]" />
                      </span>
                      <span className={cn("font-display mt-3 block text-base font-extrabold", isActive ? "text-white" : "text-navy")}>
                        {area.city}
                      </span>
                      <span className={cn("mt-0.5 block text-sm", isActive ? "text-amber-300" : "text-slate-500")}>
                        {area.detail}
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={0.15}>
              <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-600">
                <strong className="text-navy">{active}:</strong>{" "}
                {SERVICE_AREAS.find(a => a.city === active)?.detail} support with local permitting
                coordination and inspection scheduling handled by our project team. Travelling outside
                these hubs for larger scopes?{" "}
                <a href="#estimate" className="font-bold text-orange-600 hover:text-navy">
                  Ask us — we likely cover it.
                </a>
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Service areas shown are illustrative demo content. Confirm coverage for your exact address
                before scheduling.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
