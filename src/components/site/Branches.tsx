import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { useScrollAnimateChildren } from "@/hooks/useScrollAnimation";

const branches = [
  {
    name: "The Electronic Hospital — Bombay Bazaar",
    address: "Bombay Bazaar, Opp. Idappadi - Jalakandapuram Road",
    phone: "63792 22101",
    hours: "Mon–Sat · 9:00 AM – 9:30 PM",
    mapUrl: "https://www.google.com/maps/search/The+Electronic+Hospital+Jalakandapuram/@11.70114,77.8746",
    highlight: true,
  },
  {
    name: "The Electronic Hospital — Rasipuram",
    address: "Main Road, Nearby Police Station, Rasipuram",
    phone: "63792 22101",
    hours: "Mon–Sat · 9:00 AM – 9:30 PM",
    mapUrl: "https://www.google.com/maps/search/The+Electronic+Hospital+Rasipuram",
    highlight: false,
  },
  {
    name: "The Electronic Hospital — Kakapalayam",
    address: "Vaari Bakery, Nearby Kakapalayam Main Road",
    phone: "80729 13199",
    hours: "Mon–Sat · 9:00 AM – 9:30 PM",
    mapUrl: "https://www.google.com/maps/search/The+Electronic+Hospital+Kakapalayam",
    highlight: false,
  },
];

const Branches = () => {
  const gridRef = useScrollAnimateChildren<HTMLDivElement>();

  return (
    <section id="branches" className="py-20 md:py-28 border-t border-border bg-secondary/30">
      <div className="container-tight">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Our Branches</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">
            <span className="text-primary">3 locations</span> across the city.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Visit any of our branches for the same quality service, certified technicians, and genuine parts.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-6">
          {branches.map((b, idx) => (
            <div
              key={b.name}
              className={`scroll-scale-up stagger-${idx + 1} relative rounded-2xl p-6 md:p-7 shadow-card hover-lift transition-all duration-300 ${
                b.highlight
                  ? "bg-primary/5 border-2 border-primary/30 ring-1 ring-primary/10"
                  : "surface-steel"
              }`}
            >
              {b.highlight && (
                <span className="absolute -top-3 right-6 px-3 py-0.5 text-[10px] font-bold tracking-wider rounded-full bg-primary text-primary-foreground shadow-sm">
                  MAIN BRANCH
                </span>
              )}

              <div className="flex items-center gap-3 mb-4">
                <span className={`grid h-11 w-11 place-items-center rounded-xl shadow-sm bg-primary text-primary-foreground`}>
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold leading-tight">{b.name}</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Navigation className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <span>{b.address}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">{b.phone}</a>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary shrink-0" />
                  <span>{b.hours}</span>
                </div>
              </div>

              <a
                href={b.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity group"
              >
                Get Directions
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
