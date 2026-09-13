"use client";

import React, { useState } from "react";
import { Flame, Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "takeaway",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormSubmitted(true);
    toast.success("Message received by our burger kitchen crew!", {
      description: "We will get back to you within 2-4 hours.",
    });
  };

  const contactTiles = [
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: "Direct Burger Hotline",
      detail: siteConfig.contact.phone,
      sub: "For live delivery updates & phone orders",
      action: `tel:${siteConfig.contact.phone}`,
      actionLabel: "Call Now",
    },
    {
      icon: <Mail className="w-6 h-6 text-amber-500" />,
      title: "Customer Support & Events",
      detail: siteConfig.contact.email,
      sub: "Event catering, bulk orders & feedback",
      action: `mailto:${siteConfig.contact.email}`,
      actionLabel: "Email Us",
    },
    {
      icon: <MapPin className="w-6 h-6 text-emerald-500" />,
      title: "Store Location & Pickup",
      detail: siteConfig.contact.address,
      sub: "Click & collect point (Ready in 15 mins)",
      action: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.address)}`,
      actionLabel: "Open Maps",
    },
  ];

  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
        <AnnouncementBar />
        <Navbar />

        <main className="flex-1">
          {/* ── HERO BANNER ── */}
          <div className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-card via-card to-background border-b border-border/40 text-center">
            <div className="container mx-auto px-4 relative z-10 max-w-2xl space-y-4">
              <Badge
                variant="outline"
                className="border-primary/40 bg-primary/10 text-primary text-xs font-extrabold uppercase tracking-widest px-4 py-1 rounded-full"
              >
                <Flame className="w-3.5 h-3.5 mr-1" /> Get In Touch
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase font-display text-foreground tracking-tight">
                Contact & <span className="text-primary">Burger Hotline</span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Have questions about your delivery, catering inquiries, or dietary questions? Reach out to our East London kitchen crew.
              </p>
            </div>
          </div>

          {/* ── TILES SECTION ── */}
          <section className="py-12 container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-8 relative z-20">
              {contactTiles.map((tile, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-card border border-border/90 shadow-xl flex flex-col justify-between space-y-4 hover:border-primary/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center">
                      {tile.icon}
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {tile.title}
                    </h3>
                    <p className="text-sm font-semibold text-foreground break-words">
                      {tile.detail}
                    </p>
                    <p className="text-xs text-muted-foreground">{tile.sub}</p>
                  </div>

                  <a
                    href={tile.action}
                    className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground text-xs font-bold transition-colors w-full text-center"
                  >
                    {tile.actionLabel}
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* ── FORM & STORE TIMINGS SECTION ── */}
          <section className="py-12 pb-24 container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column Form */}
              <div className="lg:col-span-7 p-8 rounded-3xl bg-card border border-border shadow-xl space-y-6">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                    Send Us a Note
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold uppercase font-display text-foreground">
                    Drop Our Kitchen A Message
                  </h2>
                </div>

                {formSubmitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                    <h3 className="text-xl font-bold font-display text-foreground">
                      Thank you, {formData.name}!
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
                      Your inquiry has been routed to our shift manager. We will reply via email at {formData.email}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold">Your Full Name</Label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Davies"
                          className="h-11 bg-background rounded-xl text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold">Email Address</Label>
                        <Input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@example.co.uk"
                          className="h-11 bg-background rounded-xl text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold">UK Phone Number (Optional)</Label>
                        <Input
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+44 7123 456789"
                          className="h-11 bg-background rounded-xl text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-bold">Inquiry Topic</Label>
                        <select
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className="w-full h-11 px-3 rounded-xl bg-background border border-border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          <option value="takeaway">Online Order / Delivery</option>
                          <option value="collection">Store Collection</option>
                          <option value="catering">Party & Office Catering</option>
                          <option value="dietary">Halal / Allergen Questions</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold">Your Message</Label>
                      <Textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="How can our burger team help you today?"
                        className="bg-background rounded-xl text-xs"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-sm shadow-lg shadow-primary/25"
                    >
                      <Send className="w-4 h-4 mr-2" /> Send Message
                    </Button>
                  </form>
                )}
              </div>

              {/* Right Column Hours & Map */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-8 rounded-3xl bg-card border border-border shadow-xl space-y-5">
                  <h3 className="font-display text-xl font-bold uppercase text-foreground flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" /> Store & Delivery Hours
                  </h3>

                  <ul className="space-y-3 text-xs text-muted-foreground">
                    <li className="flex justify-between border-b border-border/40 pb-2">
                      <span className="font-bold text-foreground">Monday – Thursday:</span>
                      <span>{siteConfig.hours.weekday}</span>
                    </li>
                    <li className="flex justify-between border-b border-border/40 pb-2">
                      <span className="font-bold text-foreground">Friday – Saturday:</span>
                      <span className="text-primary font-bold">{siteConfig.hours.weekend}</span>
                    </li>
                    <li className="flex justify-between border-b border-border/40 pb-2">
                      <span className="font-bold text-foreground">Sunday:</span>
                      <span>{siteConfig.hours.sunday}</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <div className="p-3.5 rounded-xl bg-background border border-border flex items-center gap-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div className="text-[11px] text-muted-foreground">
                        <strong className="text-foreground block">Food Standards Agency 5-Star</strong>
                        Inspected & certified for kitchen hygiene and safety.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <CartDrawer />
        <StickyMobileBar />
        <Toaster position="top-right" richColors />
      </div>
    </CartProvider>
  );
}
