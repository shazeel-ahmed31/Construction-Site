import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" className={className} role="img" aria-label="Apex Construction Group icon">
      <defs>
        <linearGradient id="apex-mark-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="68" height="68" rx="14" className="fill-navy" />
      <path d="M36 12 L62 58 L48 58 L36 34 L24 58 L10 58 Z" fill="url(#apex-mark-grad)" />
      <rect x="17" y="58" width="38" height="4" rx="2" className="fill-white" />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const wordColor = variant === "light" ? "text-white" : "text-navy";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-10 w-10 shrink-0 drop-shadow-sm" />
      <span className="leading-none">
        <span
          className={cn(
            "font-display block text-[1.35rem] font-800 font-extrabold tracking-wide",
            wordColor
          )}
        >
          APEX
        </span>
        <span className="font-display block text-[0.58rem] font-bold tracking-[0.32em] text-amber-500">
          CONSTRUCTION GROUP
        </span>
      </span>
    </span>
  );
}
