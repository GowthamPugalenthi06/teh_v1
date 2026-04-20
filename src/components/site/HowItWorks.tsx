import { Activity, FileSearch, Wrench, PackageCheck } from "lucide-react";
import { useScrollAnimateChildren } from "@/hooks/useScrollAnimation";

const steps = [
  { i: FileSearch, t: "Diagnose", d: "Free check-up. We identify the exact fault and explain it in plain language." },
  { i: Activity, t: "Quote", d: "Transparent pricing — no surprises. Approve before we start." },
  { i: Wrench, t: "Repair", d: "Certified technicians. Genuine parts. Live WhatsApp updates." },
  { i: PackageCheck, t: "Return", d: "Tested, sanitized, and handed back with a 90-day warranty." },
];

const HowItWorks = () => {
  const listRef = useScrollAnimateChildren<HTMLOListElement>();

  return (
    <section className="relative py-20 md:py-28 border-y border-border bg-secondary/40">
      <div className="container-tight">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">How it works</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">From diagnosis to delivery — without the guesswork.</h2>
        </div>

        <ol ref={listRef} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <li key={s.t} className={`scroll-scale-up stagger-${idx + 1} relative surface-steel rounded-xl p-6 shadow-card hover-lift`}>
              <span className="absolute -top-3 left-6 px-2 py-0.5 text-[10px] font-bold tracking-wider rounded bg-primary text-primary-foreground shadow-sm">
                STEP {idx + 1}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm mb-4">
                <s.i className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
