import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#services", label: "Services" },
  { href: "#shop", label: "Accessories" },
  { href: "#branches", label: "Branches" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/90 backdrop-blur-xl shadow-sm">
      <div className="container-tight flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={logo} alt="The Electronic Hospital logo" className="h-10 w-10 rounded-full ring-1 ring-border shadow-sm transition-transform duration-300 group-hover:scale-110" width={40} height={40} />
          <div className="leading-tight">
            <div className="font-display text-base font-bold tracking-tight">The Electronic Hospital</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Repair · Sales · Care</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="brand" size="sm">
            <a href="#contact">Book a Repair</a>
          </Button>
        </div>
        <button onClick={() => setOpen((v) => !v)} className="lg:hidden p-2 rounded-md hover:bg-secondary transition-colors" aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-up">
          <div className="container-tight py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm py-2 text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
            <Button asChild variant="brand" className="mt-2">
              <a href="#contact" onClick={() => setOpen(false)}>Book a Repair</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
