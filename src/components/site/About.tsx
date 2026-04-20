import { Award, Stethoscope, Users } from "lucide-react";
import { useScrollAnimation, useScrollAnimateChildren } from "@/hooks/useScrollAnimation";
import laptopImg from "@/assets/service-laptop-light.png";

const About = () => {
  const imageRef = useScrollAnimation<HTMLDivElement>();
  const listRef = useScrollAnimateChildren<HTMLUListElement>();

  return (
    <section id="about" className="container-tight py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div ref={imageRef} className="scroll-fade-left relative">
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
            <img src={laptopImg} alt="Technician at work" loading="lazy" width={1200} height={900} className="w-full h-[480px] object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-white rounded-2xl p-5 shadow-elevated border border-border/50 max-w-[220px] animate-float">
            <div className="font-display text-3xl font-extrabold text-primary">4+</div>
            <p className="text-xs text-muted-foreground mt-1">Years rebuilding the devices people depend on every day.</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">About Us</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold leading-tight">
            The clinic <span className="text-primary">your devices</span> deserve.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            We started The Electronic Hospital with one belief: a broken screen, a dead battery, or a crashed laptop
            shouldn't cost you peace of mind. Over a decade later, our certified technicians have brought back
            tens of thousands of devices — and the customers who depend on them.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            With <strong className="text-foreground font-semibold">3 branches</strong> across the city, we diagnose with care, quote honestly, repair with genuine parts, and stand behind every job with a
            90-day warranty. No jargon. No hidden costs. Just honest, expert care.
          </p>

          <ul ref={listRef} className="mt-8 space-y-4">
            {[
              { i: Stethoscope, t: "Free diagnostics", d: "Every device gets a full check-up — at no charge." },
              { i: Award, t: "Certified expertise", d: "Brand-trained technicians with 4+ years on the bench." },
              { i: Users, t: "Trusted by 25,000+", d: "From students to local businesses across the city." },
            ].map((f, idx) => (
              <li key={f.t} className={`scroll-fade-right stagger-${idx + 1} flex gap-4`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <f.i className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-semibold">{f.t}</div>
                  <div className="text-sm text-muted-foreground">{f.d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
