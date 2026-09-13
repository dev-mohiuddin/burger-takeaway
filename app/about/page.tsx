"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, ShieldCheck, Beef, ChefHat, ArrowRight } from "lucide-react";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";

export default function AboutPage() {
  const pillars = [
    {
      icon: <Beef className="w-6 h-6 text-primary" />,
      title: "28-Day Dry-Aged Chuck & Brisket",
      desc: "We exclusively source premium British prime beef. Smashed fresh on the griddle daily with an authentic 80/20 lean-to-fat ratio.",
    },
    {
      icon: <Flame className="w-6 h-6 text-amber-500" />,
      title: "The 300°C High-Heat Maillard Sear",
      desc: "By applying 50kg of pressure with custom weighted irons, we create the legendary crispy lacy edges that lock in all juices.",
    },
    {
      icon: <ChefHat className="w-6 h-6 text-emerald-500" />,
      title: "Golden Clarified Butter Brioche",
      desc: "Baked fresh daily, gently steamed, then griddled with butter to provide the pillowy cloud-like bite our smash burgers are known for.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "100% Certified Halal Kitchen",
      desc: "Every cut of meat and culinary preparation in our kitchen adheres strictly to certified Halal standards. Zero compromise.",
    },
  ];

  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
        <AnnouncementBar />
        <Navbar />

        <main className="flex-1">
          {/* ── ABOUT HERO BANNER ── */}
          <div className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-card via-card to-background border-b border-border/40 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 max-w-3xl space-y-5">
              <Badge
                variant="outline"
                className="border-primary/40 bg-primary/10 text-primary text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full"
              >
                <Flame className="w-3.5 h-3.5 mr-1.5" /> Born On The Flat-Top
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight font-display text-foreground leading-[1.05]">
                Our Craft & <span className="text-primary">Burger Obsession</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                We started with a single cast-iron griddle in East London and a rebellious mission: to make the crispiest, juiciest smash burgers in the United Kingdom.
              </p>
            </div>
          </div>

          {/* ── STORY SPLIT SECTION ── */}
          <section className="py-16 md:py-24 container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-border shadow-2xl bg-card group">
                  <Image
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&auto=format&fit=crop&q=80"
                    alt="Smash burger griddle craft"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white space-y-1">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-primary bg-black/70 px-3 py-1 rounded-md">
                        London, UK
                      </span>
                      <h3 className="text-xl font-bold font-display">Hand-Smashed to Order Every Single Time</h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                  The Philosophy
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-display tracking-tight text-foreground leading-tight">
                  Burgers Shouldn&apos;t Be Overcomplicated — Just Perfected
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Too many burger joints rely on oversized, flavorless thick patties that leak grease and make buns soggy. We took inspiration from classic American roadside diners and refined it with aged British beef cuts.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  When a ball of fresh prime beef hits our 300°C cast-iron surface, the intense heat triggers the Maillard reaction instantaneously. That produces the golden, crispy, lacy edges that burger aficionados dream about.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/#menu"
                    className="inline-flex items-center justify-center h-12 px-7 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-sm shadow-lg shadow-primary/25 transition-all"
                  >
                    Taste The Difference <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ── 4 QUALITY PILLARS ── */}
          <section className="py-16 md:py-24 bg-card/60 border-y border-border/50">
            <div className="container mx-auto px-4">
              <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
                <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-extrabold uppercase px-3 py-1 rounded-full">
                  Our Standards
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-display text-foreground">
                  The 4 Pillars of <span className="text-primary">Amaanah</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
                {pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-background border border-border/70 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl space-y-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── HYGIENE & UK TAKEAWAY PROMISE ── */}
          <section className="py-16 container mx-auto px-4">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-card to-primary/5 border border-border flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> 5-Star Food Standards Agency Rating
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-foreground">
                  Committed To Maximum Cleanliness & Freshness
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Our open-plan kitchen is inspected under strict UK local authority health regulations. We maintain the highest standards of food safety, temperature control, and hygiene.
                </p>
              </div>

              <Link
                href="/#menu"
                className="inline-flex items-center justify-center h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-sm shrink-0 transition-all shadow-md shadow-primary/25"
              >
                Order Takeaway Now
              </Link>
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
