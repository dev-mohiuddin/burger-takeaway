"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Flame,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Star,
  Plus,
  Clock,
  Bike,
  Award,
  Check,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { validateUkPostcode } from "@/lib/uk-postcode";
import { MENU_ITEMS } from "@/data/menu-items";
import { formatCurrency } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const { setOrderType, orderType, addItem } = useCart();
  const [postcode, setPostcode] = useState("");
  const [selectedBurgerIndex, setSelectedBurgerIndex] = useState(0);
  const [addedItemName, setAddedItemName] = useState<string | null>(null);
  const [postcodeResult, setPostcodeResult] = useState<{
    tested: boolean;
    valid: boolean;
    covered: boolean;
    message: string;
  } | null>(null);

  // Showcase flagship burgers
  const showcaseBurgers = [MENU_ITEMS[0], MENU_ITEMS[1]];
  const activeBurger = showcaseBurgers[selectedBurgerIndex] || MENU_ITEMS[0];
  const quickPickBurgers = MENU_ITEMS.slice(0, 3);

  const handleCheckPostcode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postcode.trim()) return;

    const res = validateUkPostcode(postcode);
    if (!res.isValid) {
      setPostcodeResult({
        tested: true,
        valid: false,
        covered: false,
        message: "Please enter a valid UK postcode (e.g. E1 6AN, N1 7GU)",
      });
    } else if (!res.isCovered) {
      setPostcodeResult({
        tested: true,
        valid: true,
        covered: false,
        message: `Postcode ${res.formattedPostcode} is outside our 3.5m radius. You can still order for Collection!`,
      });
    } else {
      setPostcodeResult({
        tested: true,
        valid: true,
        covered: true,
        message: `✓ We deliver to ${res.formattedPostcode}! Estimated arrival: ${res.estimatedTime}`,
      });
    }
  };

  const handleQuickAdd = (item: (typeof MENU_ITEMS)[0]) => {
    addItem(item);
    setAddedItemName(item.name);
    setTimeout(() => setAddedItemName(null), 1800);
  };

  return (
    <section className="relative overflow-hidden pt-4 pb-14 md:py-20 lg:py-24 border-b border-border/40">
      {/* ── ATMOSPHERIC AMBIENT GLOW & RADIAL LIGHTING ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(255,74,0,0.22),rgba(0,0,0,0))] pointer-events-none" />
      <div className="absolute top-1/4 -left-44 w-[460px] h-[460px] bg-primary/20 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-[-100px] w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Pattern Overlay for Depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_35%,#000_65%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ── LEFT COLUMN: HEADLINE, ORDER DISPATCH WIDGET, QUICK PICKS ── */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 lg:space-y-7">
            
            {/* Live Griddle & Halal Pill */}
            <div className="inline-flex items-center flex-wrap gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 rounded-full glass-pill text-[11px] sm:text-xs font-bold shadow-lg shadow-black/5 dark:shadow-primary/5 transition-transform hover:scale-[1.02]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              <span className="text-foreground tracking-wide font-medium">Griddle Fired to 300°C</span>
              <span className="text-muted-foreground/60 hidden xs:inline">•</span>
              <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent font-extrabold uppercase tracking-wider text-[10px] sm:text-[11px]">
                100% Halal British Beef
              </span>
            </div>

            {/* Massive Bold High-Class Headline */}
            <div className="space-y-1">
              <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display text-foreground leading-[0.94] uppercase">
                The Juiciest <br />
                <span className="bg-gradient-to-r from-primary via-amber-400 to-primary bg-clip-text text-transparent drop-shadow-sm">
                  Smash Burgers
                </span> <br />
                In Town
              </h1>
            </div>

            {/* Subtitle / Value Prop */}
            <p className="text-sm sm:text-lg text-muted-foreground max-w-xl leading-relaxed font-normal">
              28-day dry-aged British prime beef smashed paper-thin on cast-iron griddles for crisp lacy edges, melted American cheese, and signature house glaze on toasted brioche.
            </p>

            {/* ── GLASSMORPHIC DISPATCH & POSTCODE WIDGET ── */}
            <div className="p-3 sm:p-4 rounded-3xl glass-card space-y-3 max-w-xl shadow-2xl relative overflow-hidden">
              {/* Subtle top border accent glow */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              {/* Order Mode Pill Switcher */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/60 backdrop-blur-md border border-border/50">
                <button
                  type="button"
                  onClick={() => setOrderType("delivery")}
                  className={`flex-1 py-2 px-2 sm:px-3 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${
                    orderType === "delivery"
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.01]"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  <Bike className="w-3.5 h-3.5 shrink-0" />
                  <span>Delivery <span className="text-[10px] opacity-90 hidden xs:inline">(25–35m)</span></span>
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("collection")}
                  className={`flex-1 py-2 px-2 sm:px-3 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${
                    orderType === "collection"
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.01]"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Collection <span className="text-[10px] opacity-90 hidden xs:inline">(15m)</span></span>
                </button>
              </div>

              {/* Postcode Form */}
              <form onSubmit={handleCheckPostcode} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                  <Input
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="Enter UK Postcode (e.g. E1 6AN)"
                    className="pl-10 h-11 sm:h-12 bg-background/80 border-border/80 rounded-2xl text-xs sm:text-sm font-semibold uppercase tracking-wider focus-visible:ring-1 focus-visible:ring-primary backdrop-blur-sm"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-11 sm:h-12 px-6 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground font-bold rounded-2xl text-xs sm:text-sm tracking-wide shadow-lg shadow-primary/25 shrink-0 hover:shadow-primary/40 transition-all active:scale-95"
                >
                  Check Radius
                </Button>
              </form>

              {/* Live Postcode Validation Feedback */}
              {postcodeResult && (
                <div
                  className={`p-3 rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all backdrop-blur-md ${
                    postcodeResult.valid && postcodeResult.covered
                      ? "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                  }`}
                >
                  {postcodeResult.valid && postcodeResult.covered ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-500" />
                  )}
                  <span>{postcodeResult.message}</span>
                </div>
              )}
            </div>

            {/* ── QUICK POPULAR SIZZLERS (INTERACTIVE ADD TO BASKET) ── */}
            <div className="space-y-2 pt-0.5">
              <div className="flex items-center justify-between max-w-xl">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-primary" />
                  Quick Add Popular Sizzlers:
                </span>
                {addedItemName && (
                  <span className="text-[11px] text-emerald-500 font-bold animate-in fade-in flex items-center gap-1">
                    <Check className="w-3 h-3" /> Added {addedItemName}!
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {quickPickBurgers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickAdd(item)}
                    className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass-pill hover:border-primary/50 hover:bg-muted text-xs font-bold transition-all active:scale-95 shadow-sm"
                  >
                    <span className="text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </span>
                    <span className="text-primary font-extrabold font-display">
                      {formatCurrency(item.price)}
                    </span>
                    <span className="w-5 h-5 rounded-lg bg-primary/15 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-xs">
                      <Plus className="w-3 h-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── UK TRUST & HYGIENE PILLARS ── */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-muted-foreground">
              <div className="flex items-center gap-2 glass-pill px-3.5 py-2 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-foreground">100% Certified Halal</span>
              </div>
              <div className="flex items-center gap-2 glass-pill px-3.5 py-2 rounded-xl">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                <span className="text-foreground">4.9★ (2,500+ Reviews)</span>
              </div>
              <div className="flex items-center gap-2 glass-pill px-3.5 py-2 rounded-xl">
                <Award className="w-4 h-4 text-primary shrink-0" />
                <span className="text-foreground">5★ FSA Food Hygiene</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: HIGH-CLASS SHOWCASE WITH FLOATING GLASS CARDS ── */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-6 lg:pt-0">
            
            {/* Ambient Breathing Flame Aura behind burger */}
            <div className="absolute inset-0 max-w-sm mx-auto aspect-square rounded-full bg-gradient-to-tr from-primary/35 via-amber-500/25 to-transparent blur-3xl scale-100 pointer-events-none animate-pulse-glow" />

            {/* Main Showcase Card Container */}
            <div className="relative w-full max-w-md mx-auto">
              
              {/* Central Burger Showcase Card */}
              <div className="relative aspect-[4/4.4] rounded-[2.2rem] overflow-hidden border-2 border-white/30 dark:border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.35)] dark:shadow-[0_25px_60px_rgba(255,74,0,0.22)] bg-card group">
                <Image
                  src={activeBurger.image}
                  alt={activeBurger.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Top Card Floating Controls: Showcase Switcher */}
                <div className="absolute top-4 left-4 z-20 pointer-events-auto">
                  {/* Glass Segmented Switcher for Showcase Burgers */}
                  <div className="flex items-center gap-1 p-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 shadow-lg">
                    {showcaseBurgers.map((burger, idx) => (
                      <button
                        key={burger.id}
                        type="button"
                        onClick={() => setSelectedBurgerIndex(idx)}
                        className={`px-3 py-1 text-[11px] font-bold rounded-full transition-all flex items-center gap-1.5 ${
                          selectedBurgerIndex === idx
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${selectedBurgerIndex === idx ? "bg-white" : "bg-white/40"}`} />
                        <span>{idx === 0 ? "Smash Beast" : "Truffle Bacon"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inner Gradient Shade & Details Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-5 sm:p-6 z-10">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <Badge className="bg-amber-500 hover:bg-amber-500 text-black font-extrabold text-[11px] px-2.5 py-0.5 border-none shadow-md">
                      {activeBurger.badge || "Chef's Signature"}
                    </Badge>
                    <span className="text-[11px] text-white/90 font-bold bg-white/15 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/15">
                      {activeBurger.calories}
                    </span>
                    <span className="text-[11px] text-amber-300 font-bold bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
                      ★ {activeBurger.rating} ({activeBurger.reviewCount})
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-wide leading-tight">
                    {activeBurger.name}
                  </h3>
                  
                  <p className="text-xs text-white/80 line-clamp-2 mt-1 leading-relaxed">
                    {activeBurger.description}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between pt-3 border-t border-white/20">
                    <div>
                      <span className="text-[11px] text-white/70 block uppercase tracking-wider font-semibold">
                        Gourmet Single/Double
                      </span>
                      <span className="text-2xl font-display font-extrabold text-amber-400">
                        {formatCurrency(activeBurger.price)}
                      </span>
                    </div>

                    <Button
                      onClick={() => handleQuickAdd(activeBurger)}
                      className="bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-2xl text-xs sm:text-sm px-5 h-11 shadow-lg shadow-primary/35 flex items-center gap-1.5 active:scale-95 transition-transform"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add to Basket</span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* ── FLOATING GLASS BADGE 1: SOCIAL PROOF RATING (Top Right) ── */}
              <div className="absolute -top-3 right-0 sm:-top-5 sm:-right-4 z-30 p-2 sm:p-3 rounded-2xl glass-card shadow-2xl flex items-center gap-2 sm:gap-3 animate-float pointer-events-none scale-90 sm:scale-100 origin-top-right">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 shrink-0 shadow-xs">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-extrabold text-xs sm:text-base text-foreground">
                      4.9 / 5.0
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-emerald-500 dark:text-emerald-400 font-bold bg-emerald-500/10 px-1.5 rounded">
                      Verified
                    </span>
                  </div>
                  <span className="text-[9px] sm:text-[11px] text-muted-foreground block font-medium">
                    2,500+ London Reviews
                  </span>
                </div>
              </div>

              {/* ── FLOATING GLASS BADGE 2: FRESH SMASH TIMER (Bottom Left) ── */}
              <div className="absolute -bottom-3 left-0 sm:-bottom-5 sm:-left-4 z-20 p-2 sm:p-3 rounded-2xl glass-card shadow-2xl flex items-center gap-2 sm:gap-3 animate-float-delayed scale-90 sm:scale-100 origin-bottom-left">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0 shadow-xs">
                  <Flame className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-extrabold text-[11px] sm:text-sm text-foreground">
                      Smashed Fresh
                    </span>
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <span className="text-[9px] sm:text-[11px] text-muted-foreground block font-medium">
                    300°C Flat-Top Crisp Sear
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
