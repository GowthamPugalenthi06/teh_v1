import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  { q: "How long does a typical repair take?", a: "Most mobile screen and battery jobs are done in 30–90 minutes. Laptop and TV repairs usually take 24–48 hours depending on parts. We share a clear timeline before starting." },
  { q: "Do you use genuine / original parts?", a: "Yes. We use OEM-grade or original parts for every repair and every accessory we sell. We'll show you the part before installation if you'd like." },
  { q: "Is there a warranty on repairs?", a: "Every repair comes with a 90-day service warranty covering the parts and labour for the same fault. Accessories carry the manufacturer warranty." },
  { q: "Do you offer pickup and delivery?", a: "Yes — free pickup and drop within 5 km of the shop. Outside that, a small fee applies. Just message us on WhatsApp." },
  { q: "What if my device can't be repaired?", a: "If we can't fix it, you don't pay for the diagnosis. We'll honestly recommend whether replacement or upgrade makes more sense." },
  { q: "Can I visit any branch for repairs?", a: "Absolutely! We have 3 branches across the city, and all offer the same quality service with certified technicians. Walk in at whichever is closest." },
];

const FAQ = () => {
  const sectionRef = useScrollAnimation<HTMLElement>();

  return (
    <section id="faq" ref={sectionRef} className="scroll-fade-up container-tight py-20 md:py-28">
      <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">FAQ</p>
          <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">Questions, answered.</h2>
          <p className="mt-4 text-muted-foreground">Still curious? Ping us on WhatsApp — we usually reply within minutes.</p>
        </div>
        <div className="lg:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-display text-base md:text-lg font-semibold hover:text-primary hover:no-underline transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
