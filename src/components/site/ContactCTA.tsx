import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "sonner";

const ContactCTA = () => {
  const [device, setDevice] = useState("");
  const sectionRef = useScrollAnimation<HTMLElement>();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const issue = String(data.get("issue") || "");
    const phone = String(data.get("phone") || "");
    const text = `Hi, I'm ${name}. Device: ${device || "—"}. Phone: ${phone}. Issue: ${issue}`;
    window.open(`https://wa.me/916379222101?text=${encodeURIComponent(text)}`, "_blank");
    toast.success("Opening WhatsApp with your repair request…");
  };

  return (
    <section id="contact" ref={sectionRef} className="scroll-fade-up relative py-20 md:py-28 border-t border-border">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* CTA copy + info */}
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">Book a Repair</p>
            <h2 className="mt-2 font-display text-3xl md:text-5xl font-bold leading-tight">
              Tell us what's wrong.<br />
              <span className="text-primary">We'll take it from here.</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-md">
              Fill the form or message us directly on WhatsApp. We'll respond with an estimate, a time slot,
              and free pickup if you're nearby. Visit any of our 3 branches.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { i: Phone, t: "Call us", v: "63792 22101 / 97912 00483", href: "tel:6379222101" },
                { i: MessageCircle, t: "WhatsApp", v: "Message 63792 22101", href: "https://wa.me/916379222101" },
                { i: Mail, t: "Email", v: "care@electronichospital.in", href: "mailto:care@electronichospital.in" },
                { i: MapPin, t: "Branches", v: "Jalakandapuram, Attayampatti, Kakapalayam", href: "#branches" },
                { i: Clock, t: "Hours", v: "Mon–Sat · 9:00 AM – 9:30 PM" },
              ].map((c) => (
                <a key={c.t} href={c.href} className="flex items-start gap-4 group">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm group-hover:shadow-glow transition-all">
                    <c.i className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{c.t}</div>
                    <div className="text-sm font-medium group-hover:text-primary transition-colors">{c.v}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-elevated border border-border">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input id="name" name="name" required placeholder="Full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" required type="tel" placeholder="+91 ..." />
              </div>
              <div className="space-y-2">
                <Label>Device Type</Label>
                <Select value={device} onValueChange={setDevice}>
                  <SelectTrigger><SelectValue placeholder="Select your device" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mobile">Mobile</SelectItem>
                    <SelectItem value="Laptop">Laptop</SelectItem>
                    <SelectItem value="TV">TV</SelectItem>
                    <SelectItem value="Computer">Computer</SelectItem>
                    <SelectItem value="Accessory">Accessory enquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="issue">Describe the issue</Label>
                <Textarea id="issue" name="issue" required rows={4} placeholder="E.g. broken screen, won't charge, no display…" />
              </div>
              <Button type="submit" variant="brand" size="lg" className="w-full">
                <MessageCircle className="h-4 w-4" /> Send via WhatsApp
              </Button>
              <p className="text-xs text-muted-foreground text-center">We typically respond within 10 minutes during shop hours.</p>
            </form>
          </div>
        </div>

        <div id="map" className="mt-16 overflow-hidden rounded-2xl border border-border shadow-elevated">
          <iframe
            title="The Electronic Hospital Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1953.5016643398294!2d77.8752698887979!3d11.694176173666309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba957fdd23ca461%3A0x8d05688ac9c4b28!2sThe%20electronic%20hospital!5e0!3m2!1sen!2sin!4v1776680585004!5m2!1sen!2sin"
            width="100%" height="450" style={{ border: 0 }}
            allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
