import logo from "@/assets/logo.jpg";
import { MapPin, Facebook, Youtube, Instagram, Phone, Mail, MessageCircle } from "lucide-react";

const branches = [
  { name: "Jalakandapuram (Main)", address: "Bombay Bazaar Opp. Idappadi - Jalakandapuram Road" },
  { name: "Attayampatti", address: "Rasipuram Main Road, Nearby Police Station" },
  { name: "Kakapalayam", address: "Vaari Bakery, Kakapalayam Main Road" },
];

const Footer = () => (
  <footer className="border-t border-border bg-secondary/40">
    <div className="container-tight py-14">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-10 w-10 rounded-full ring-1 ring-border shadow-sm" width={40} height={40} />
            <div>
              <div className="font-display font-bold">The Electronic Hospital</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Repair · Sales · Care</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Your trusted clinic for mobile, laptop, computer & TV repairs — plus genuine accessories.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a href="#" className="h-8 w-8 grid place-items-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="h-8 w-8 grid place-items-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="h-8 w-8 grid place-items-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium">Services</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-primary transition-colors">Mobile Repair</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">Laptop Repair</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">TV Repair</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">Computer Repair</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium">Our Branches</div>
          <ul className="space-y-3">
            {branches.map((b) => (
              <li key={b.name} className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium">{b.name}</div>
                  <div className="text-muted-foreground text-xs">{b.address}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium">Contact</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Mon–Sat · 9:00 AM – 9:30 PM</li>
            <li><a href="tel:6379222101" className="hover:text-primary transition-colors flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> 63792 22101</a></li>
            <li><a href="tel:9791200483" className="hover:text-primary transition-colors flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> 97912 00483</a></li>
            <li><a href="mailto:care@electronichospital.in" className="hover:text-primary transition-colors flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> care@electronichospital.in</a></li>
            <li><a href="https://wa.me/916379222101" className="hover:text-primary transition-colors flex items-center gap-2" target="_blank" rel="noreferrer"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp Chat</a></li>
          </ul>
        </div>
      </div>
      <div className="hairline my-10" />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} The Electronic Hospital. All rights reserved.</p>
        <p>Crafted with care for the devices you depend on.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
