import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import mobile from "@/assets/service-mobile-light.png";
import laptop from "@/assets/service-laptop-light.png";
import tv from "@/assets/service-tv.jpg";
import computer from "@/assets/service-computer.jpg";

const slides = [
  { img: mobile, title: "Mobile Repair", caption: "Screens · Batteries · Charging Ports" },
  { img: laptop, title: "Laptop Repair", caption: "Hinges · SSDs · Keyboards · Motherboards" },
  { img: tv, title: "TV Repair", caption: "Panels · Backlight · Mainboards" },
  { img: computer, title: "Computer Repair", caption: "Builds · Upgrades · Diagnostics" },
];

const FeatureCarousel = () => {
  const sectionRef = useScrollAnimation<HTMLElement>();

  return (
    <section ref={sectionRef} className="scroll-fade-up container-tight py-16 md:py-24">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Specialities</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">What we treat</h2>
        </div>
        <a href="#services" className="hidden sm:inline text-sm text-muted-foreground hover:text-primary transition-colors font-medium">All services →</a>
      </div>

      <Carousel
        opts={{ loop: true, align: "start" }}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
        className="w-full"
      >
        <CarouselContent>
          {slides.map((s) => (
            <CarouselItem key={s.title} className="md:basis-1/2 lg:basis-1/3">
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card hover-lift">
                <img src={s.img} alt={s.title} loading="lazy" width={1200} height={900}
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="text-sm text-white/80">{s.caption}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </section>
  );
};

export default FeatureCarousel;
