import { Phone, Clock, MessageCircle, MapPin, Facebook, Youtube, Instagram } from "lucide-react";

const TopBar = () => (
  <div className="hidden md:block bg-primary text-[10px] uppercase tracking-wider font-semibold">
    <div className="container-tight flex h-8 items-center justify-between text-primary-foreground">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 opacity-90" /> 3 Branches across city</span>
        <span className="flex items-center gap-1.5"><Clock className="h-3 w-3 opacity-90" /> Mon–Sat · 9:00 AM – 9:30 PM</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 mr-4 border-r border-white/20 pr-6">
          <a href="#" className="hover:opacity-80 transition-opacity"><Facebook className="h-3.5 w-3.5" /></a>
          <a href="#" className="hover:opacity-80 transition-opacity"><Instagram className="h-3.5 w-3.5" /></a>
          <a href="#" className="hover:opacity-80 transition-opacity"><Youtube className="h-3.5 w-3.5" /></a>
        </div>
        <a href="tel:6379222101" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <Phone className="h-3 w-3 opacity-90" /> 63792 22101
        </a>
        <a href="https://wa.me/916379222101" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-white/15 px-3 h-8 hover:bg-white/25 transition-colors">
          <MessageCircle className="h-3 w-3" /> WhatsApp
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
