import { Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const reviews = [
  { name: "Ramya M", role: "Local Customer", text: "Hands down the best service center in the area. They resolved my issue quickly and the team was extremely professional throughout." },
  { name: "Jagathesh", role: "Mobile User", text: "Exemplary work on my Mi 9a glass replacement. The finish is flawless and the phone looks brand new. Thank you for the great work!" },
  { name: "Seeral An", role: "Laptop Owner", text: "The best spot for laptop services in Jalakandapuram. They diagnosed the motherboard issue in minutes and fixed it within a day." },
  { name: "Vasan", role: "Regular Client", text: "Truly one of the best mobile service centers in Jalakandapuram. Honest pricing, genuine parts, and expert care every time." },
  { name: "Mathan Kumar", role: "Tech Enthusiast", text: "Jalakandapuram's best mobile and laptop service center. Their technical expertise is unmatched and the service is very friendly." },
  { name: "balaji balaji", role: "Verified Customer", text: "Best service center in Jalakandapuram! Their expertise and quick turnaround time are unmatched. 5 stars all the way." },
];

const Testimonials = () => {
  const sectionRef = useScrollAnimation<HTMLElement>();

  return (
    <section ref={sectionRef} className="scroll-fade-up relative py-20 md:py-28 border-t border-border bg-secondary/40">
      <div className="container-tight">
        <div className="max-w-2xl mb-12 text-center mx-auto">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Reviews</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">Trusted by thousands in Jalakandapuram.</h2>
        </div>

        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((r, idx) => (
              <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <figure className="h-full surface-steel rounded-xl p-6 md:p-8 shadow-card flex flex-col hover-lift">
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-sm md:text-base text-muted-foreground leading-relaxed flex-1 italic">"{r.text}"</blockquote>
                  <figcaption className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{r.name}</div>
                      <div className="text-xs text-muted-foreground tracking-wide uppercase">{r.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:flex justify-center gap-4 mt-12">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
