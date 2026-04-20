import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, ShieldCheck, Wrench, Zap, Clock } from "lucide-react";
import { useScrollAnimateChildren } from "@/hooks/useScrollAnimation";
import heroImg from "@/assets/hero-light.png";
import logo from "@/assets/logo.jpg";

const Hero = () => {
  const trustRef = useScrollAnimateChildren<HTMLDivElement>();

  return (
    <section id="top" className="relative overflow-hidden bg-secondary/40">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-15" />

      <div className="container-tight pt-12 pb-8 md:pt-16 md:pb-12">
        {/* Split Hero Layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left — Text Content */}
          <div className="max-w-xl">
            <div className="animate-hero-reveal inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
              Same-day repairs · 3 Branches
            </div>

            <h1 className="animate-hero-reveal-delay mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-foreground">
              Your devices
              <br />
              deserve <span className="text-primary">expert care.</span>
            </h1>

            <p className="animate-hero-reveal-delay-2 mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
              The Electronic Hospital — trusted clinic for Mobile, Laptop, Computer & TV repairs
              and genuine accessories across <strong className="text-foreground font-medium">3 city locations</strong>.
            </p>

            <div className="animate-hero-reveal-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="brand" size="lg" className="rounded-xl">
                <a href="#contact">Book a Repair <ArrowRight className="h-4 w-4" /></a>
              </Button>
              <Button asChild variant="steel" size="lg" className="rounded-xl">
                <a href="https://wa.me/916379222101" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </Button>
            </div>

            {/* Stats Row */}
            <dl className="animate-hero-reveal-delay-3 mt-10 flex gap-8">
              {[
                { k: "4+", v: "Years" },
                { k: "25k+", v: "Repairs" },
                { k: "3", v: "Branches" },
              ].map((s) => (
                <div key={s.v} className="text-center">
                  <dt className="font-display text-2xl sm:text-3xl font-extrabold text-primary">{s.k}</dt>
                  <dd className="text-xs text-muted-foreground mt-0.5 font-medium">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — Hero Image */}
          <div className="relative animate-hero-reveal-delay lg:order-last">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-border/50">
              <img
                src={heroImg}
                alt="Professional repair workspace"
                className="w-full h-[340px] sm:h-[420px] lg:h-[480px] object-cover"
                width={800} height={480}
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-5 -left-3 sm:left-6 bg-white rounded-2xl p-4 shadow-elevated border border-border/50 animate-float">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Logo" className="h-10 w-10 rounded-full ring-2 ring-primary/20" width={40} height={40} />
                <div>
                  <div className="font-display text-sm font-bold">Certified Pros</div>
                  <div className="text-xs text-muted-foreground">4+ years experience</div>
                </div>
              </div>
            </div>

            {/* Floating Stats Card */}
            <div className="hidden sm:block absolute -top-3 -right-3 bg-white rounded-2xl px-4 py-3 shadow-elevated border border-border/50 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10">
                  <Zap className="h-4 w-4 text-primary" />
                </span>
                <div>
                  <div className="text-sm font-bold">90-Day</div>
                  <div className="text-[10px] text-muted-foreground">Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <div ref={trustRef} className="mt-6 border-y border-border bg-white/70 backdrop-blur-sm">
        <div className="container-tight grid grid-cols-2 md:grid-cols-4 gap-px bg-border/50">
          {[
            { i: ShieldCheck, t: "Genuine Parts", s: "OEM-grade only" },
            { i: Wrench, t: "Expert Techs", s: "Certified pros" },
            { i: MessageCircle, t: "Live Updates", s: "WhatsApp support" },
            { i: Clock, t: "Free Pickup", s: "Within 5 km" },
          ].map(({ i: Icon, t, s }, idx) => (
            <div key={t} className={`scroll-fade-up stagger-${idx + 1} bg-background flex items-center gap-3  py-5 px-14`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold">{t}</div>
                <div className="text-xs text-muted-foreground">{s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
