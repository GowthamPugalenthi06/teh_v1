import { useScrollAnimateChildren } from "@/hooks/useScrollAnimation";
import charger from "@/assets/acc-charger.png";
import tempered from "@/assets/acc-tempered.png";
import battery from "@/assets/acc-battery.png";
import cases from "@/assets/acc-case.png";
import skin from "@/assets/acc-skin.jpg";
import cable from "@/assets/acc-cable.png";
import { Button } from "@/components/ui/button";

const items = [
  { img: charger, name: "Original Fast Chargers", tag: "18W – 65W", price: "from ₹699" },
  { img: cable, name: "Braided Type-C Cables", tag: "Tangle-free", price: "from ₹249" },
  { img: tempered, name: "Tempered Glass", tag: "9H · Anti-shatter", price: "from ₹149" },
  { img: battery, name: "Replacement Batteries", tag: "OEM cells", price: "from ₹899" },
  { img: cases, name: "Premium Back Cases", tag: "Shockproof", price: "from ₹299" },
  { img: skin, name: "Laptop & Phone Skins", tag: "Carbon · Matte", price: "from ₹399" },
];

const Shop = () => {
  const gridRef = useScrollAnimateChildren<HTMLDivElement>();

  return (
    <section id="shop" className="relative py-20 md:py-28 border-t border-border">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Accessories Shop</p>
            <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold">Genuine accessories.<br></br> In stock today.</h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Walk in or message us — every accessory is original, tested, and backed by our shop warranty.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {items.map((p, idx) => (
            <div key={p.name} className={`scroll-fade-up stagger-${idx + 1} group relative rounded-xl overflow-hidden border border-border bg-card shadow-card hover-lift`}>
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={p.img} alt={p.name} loading="lazy" width={900} height={900}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider">
                  <span className="text-primary font-semibold">{p.tag}</span>
                  <span className="text-muted-foreground">{p.price}</span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-tight">{p.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="steel" size="lg">
            <a href="https://wa.me/916379222101" target="_blank" rel="noreferrer">Ask about availability on WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Shop;
