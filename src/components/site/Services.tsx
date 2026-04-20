import { Smartphone, Laptop, Tv, Monitor, ArrowUpRight } from "lucide-react";
import { useScrollAnimateChildren } from "@/hooks/useScrollAnimation";
import mobile from "@/assets/services-mobile.png";
import laptop from "@/assets/services-laptop.png";
import tv from "@/assets/services-tv.png";
import computer from "@/assets/services-computer.png";

const services = [
  {
    icon: Smartphone, img: mobile, title: "Mobile Repair",
    issues: ["Screen replacement", "Battery swap", "Water damage", "Charging port", "Speaker / mic", "Software flash"],
  },
  {
    icon: Laptop, img: laptop, title: "Laptop Repair",
    issues: ["Hinge & body", "SSD / RAM upgrade", "Keyboard replacement", "Motherboard repair", "OS install", "Cooling service"],
  },
  {
    icon: Tv, img: tv, title: "TV Repair",
    issues: ["Panel diagnosis", "Backlight repair", "Mainboard fix", "HDMI / port issues", "Smart TV software", "Remote pairing"],
  },
  {
    icon: Monitor, img: computer, title: "Computer Repair",
    issues: ["Custom builds", "Component upgrade", "Virus / malware", "Data recovery", "Network setup", "Slow PC tune-up"],
  },
];

const Services = () => {
  const gridRef = useScrollAnimateChildren<HTMLDivElement>();

  return (
    <section id="services" className="container-tight py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Services</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">Repairs for every device under your roof.</h2>
        </div>
        <p className="max-w-md text-muted-foreground">From cracked screens to dead motherboards — our specialists fix it the right way the first time.</p>
      </div>

      <div ref={gridRef} className="grid md:grid-cols-2 gap-6">
        {services.map((s, idx) => (
          <article key={s.title} className={`scroll-fade-up stagger-${idx + 1} group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card hover-lift`}>
            <div className="grid sm:grid-cols-5 h-full">
              <div className="relative h-full sm:col-span-2 aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" width={1200} height={900}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="sm:col-span-3 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <a href="#contact" className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors font-medium">
                    Book <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                  {s.issues.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
