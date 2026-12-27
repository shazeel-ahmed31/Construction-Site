import { AlertCircle, CalendarDays, CheckCircle2, ChevronDown, Loader2, Paperclip, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { trpc } from "@/lib/trpc";
import { cn } from "@/lib/utils";
import { BUDGET_OPTIONS, PROJECT_TYPE_OPTIONS } from "./data";
import { Reveal } from "./shared";

const inputClasses =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[0.95rem] text-slate-800 shadow-sm transition-all duration-300 placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 focus:outline-none";
const labelClasses = "font-display mb-1.5 block text-xs font-bold tracking-wider text-navy uppercase";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  projectType: (typeof PROJECT_TYPE_OPTIONS)[number];
  propertyType: string;
  location: string;
  budget: string;
  preferredStartDate: string;
  description: string;
};

const INITIAL: FormState = {
  fullName: "",
  email: "",
  phone: "",
  projectType: "New Home Construction",
  propertyType: "Residential",
  location: "",
  budget: "",
  preferredStartDate: "",
  description: "",
};

export function EstimateForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [attachmentName, setAttachmentName] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "error">("idle");
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const createEstimate = trpc.estimates.create.useMutation();

  // Prefill project type when arriving from a service card: #estimate?type=Roofing
  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash;
      const match = hash.match(/[?&]type=([^&]+)/);
      if (match) {
        const type = decodeURIComponent(match[1]);
        if ((PROJECT_TYPE_OPTIONS as readonly string[]).includes(type)) {
          setForm(prev => ({ ...prev, projectType: type as FormState["projectType"] }));
        }
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }) as FormState);
    setErrors(prev => ({ ...prev, [key]: undefined }));
    setStatus("idle");
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number, or leave this blank.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }
    try {
      const result = await createEstimate.mutateAsync({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        projectType: form.projectType as (typeof PROJECT_TYPE_OPTIONS)[number],
        propertyType: (form.propertyType || undefined) as "Residential" | "Commercial" | undefined,
        location: form.location.trim(),
        budget: form.budget,
        preferredStartDate: form.preferredStartDate,
        description: form.description.trim(),
        attachmentName,
      });
      setReference(result.reference ?? null);
      setSubmitted(true);
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(INITIAL);
    setAttachmentName("");
    setErrors({});
    setStatus("idle");
    setSubmitted(false);
    setReference(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  if (submitted) {
    return (
      <section id="estimate" className="relative bg-navy py-24 lg:py-32">
        <div className="blueprint-dark absolute inset-0" />
        <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="bg-brand-gradient mx-auto flex h-20 w-20 items-center justify-center rounded-full shadow-2xl shadow-orange-500/40">
              <CheckCircle2 className="h-10 w-10 text-navy" />
            </span>
            <h2 className="font-display mt-7 text-3xl font-extrabold text-white sm:text-4xl">
              Thank you, {form.fullName.split(" ")[0]} — request received.
            </h2>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-slate-300">
              We've logged your <strong className="text-amber-300">{form.projectType}</strong> inquiry
              {form.location.trim() ? (
                <>
                  {" "}
                  for <strong className="text-amber-300">{form.location.trim()}</strong>
                </>
              ) : null}
              {reference ? (
                <>
                  {" "}
                  (reference <strong className="text-amber-300">#APX-{reference}</strong>)
                </>
              ) : null}
              . A project consultant will reply to <strong className="text-white">{form.email}</strong>{" "}
              within one business day to schedule your free consultation.
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-400">
              This submission is an inquiry only — it is not a confirmed estimate or construction
              agreement. Final pricing follows a site review and written scope.
            </p>
            <button
              type="button"
              onClick={reset}
              className="font-display mt-8 rounded-full border-2 border-amber-400 px-7 py-3 text-sm font-bold tracking-wide text-amber-300 uppercase transition-all duration-300 hover:bg-amber-400 hover:text-navy"
            >
              Send another inquiry
            </button>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id="estimate" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <div className="blueprint-dark absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-0 font-display text-[9rem] leading-none font-black text-white/[0.04] select-none lg:text-[13rem]"
      >
        ESTIMATE
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="font-display inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] text-amber-400 uppercase">
                <span className="bg-brand-gradient inline-block h-[2px] w-8 rounded-full" />
                Free Estimate
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Let's Build Something <span className="text-gradient-amber">Great Together.</span>
              </h2>
              <p className="mt-5 leading-relaxed text-slate-300">
                Tell us about your project and we'll respond within one business day with next steps and
                a consultation time. No pressure, no obligation — just a clear plan and an honest number.
              </p>
              <ul className="mt-7 space-y-3.5 text-sm text-slate-200">
                {[
                  "Itemised written estimate after site review",
                  "Material and finish options at every budget level",
                  "Permit and inspection coordination included",
                  "Your details stay private — never sold or shared",
                ].map(point => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-8">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl bg-white p-6 shadow-2xl shadow-black/40 sm:p-9"
              aria-label="Request a free estimate"
            >
              {status === "error" && (
                <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  Please fix the highlighted fields and try again. We never submit a partial inquiry.
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="est-name" className={labelClasses}>Full Name *</label>
                  <input id="est-name" name="fullName" autoComplete="name" placeholder="e.g. Jordan Miller" value={form.fullName} onChange={set("fullName")} className={cn(inputClasses, errors.fullName && "border-red-400 ring-4 ring-red-500/15")} aria-invalid={!!errors.fullName} />
                  {errors.fullName && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="est-email" className={labelClasses}>Email Address *</label>
                  <input id="est-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} className={cn(inputClasses, errors.email && "border-red-400 ring-4 ring-red-500/15")} aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="est-phone" className={labelClasses}>Phone Number</label>
                  <input id="est-phone" name="phone" type="tel" autoComplete="tel" placeholder="(407) 555-0100" value={form.phone} onChange={set("phone")} className={cn(inputClasses, errors.phone && "border-red-400 ring-4 ring-red-500/15")} aria-invalid={!!errors.phone} />
                  {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="est-location" className={labelClasses}>Project Location in Florida</label>
                  <input id="est-location" name="location" placeholder="City or neighbourhood" value={form.location} onChange={set("location")} className={inputClasses} />
                </div>

                <div className="relative">
                  <label htmlFor="est-type" className={labelClasses}>Project Type *</label>
                  <select id="est-type" name="projectType" value={form.projectType} onChange={set("projectType")} className={cn(inputClasses, "appearance-none pr-10")}>
                    {PROJECT_TYPE_OPTIONS.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 text-slate-500" />
                </div>
                <div>
                  <label className={labelClasses} id="est-property-label">Property Type</label>
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="est-property-label">
                    {["Residential", "Commercial"].map(option => (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={form.propertyType === option}
                        onClick={() => setForm(prev => ({ ...prev, propertyType: option }))}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-sm font-bold transition-all duration-300",
                          form.propertyType === option
                            ? "border-amber-500 bg-amber-50 text-navy ring-4 ring-amber-500/20"
                            : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="est-budget" className={labelClasses}>Estimated Budget</label>
                  <select id="est-budget" name="budget" value={form.budget} onChange={set("budget")} className={cn(inputClasses, "appearance-none pr-10")}>
                    <option value="">Select a range (optional)</option>
                    {BUDGET_OPTIONS.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 text-slate-500" />
                </div>
                <div>
                  <label htmlFor="est-date" className={labelClasses}>Preferred Start Date</label>
                  <div className="relative">
                    <input id="est-date" name="preferredStartDate" type="date" value={form.preferredStartDate} onChange={set("preferredStartDate")} className={cn(inputClasses, "pr-10")} />
                    <CalendarDays className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 text-slate-400" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="est-desc" className={labelClasses}>Project Description</label>
                  <textarea id="est-desc" name="description" rows={4} placeholder="Tell us about your project — size, goals, timeline, anything that helps us prepare an accurate estimate…" value={form.description} onChange={set("description")} className={cn(inputClasses, "resize-y")} />
                </div>

                <div className="sm:col-span-2">
                  <span className={labelClasses} id="est-file-label">Project Photos or Documents (optional)</span>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    aria-labelledby="est-file-label"
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-600 transition-all duration-300 hover:border-amber-500 hover:bg-amber-50 hover:text-navy"
                  >
                    <Paperclip className="h-5 w-5 text-orange-500" />
                    {attachmentName ? `Attached: ${attachmentName}` : "Click to attach photos or documents"}
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    className="hidden"
                    accept="image/*,.pdf,.doc,.docx"
                    aria-label="Attach project photos or documents"
                    onChange={e => setAttachmentName(e.target.files?.[0]?.name ?? "")}
                  />
                  <p className="mt-1.5 text-xs text-slate-400">Demo form: the file name is recorded with your inquiry; secure upload is enabled when the backend is connected.</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={createEstimate.isPending}
                className="bg-brand-gradient font-display group mt-7 flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-extrabold tracking-widest text-navy uppercase shadow-xl shadow-orange-500/25 transition-all duration-300 hover:scale-[1.015] hover:shadow-orange-500/45 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {createEstimate.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Sending your request…
                  </>
                ) : (
                  <>
                    Request My Free Estimate
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                Submitting sends an inquiry only — not a confirmed estimate or construction agreement.
                We'll reply within one business day. Prefer to talk? Call{" "}
                <a href="tel:+14075550148" className="font-bold text-orange-600 hover:text-navy">(407) 555-0148</a>.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
