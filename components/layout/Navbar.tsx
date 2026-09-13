"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  ShoppingBag,
  MapPin,
  Clock,
  Menu as MenuIcon,
  ChevronDown,
  Tag,
  BookOpen,
  Info,
  Phone,
  HelpCircle,
  Star,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { ThemeToggle, MobileThemeSelector } from "@/components/common/ThemeToggle";

export function Navbar() {
  const { orderType, setOrderType, itemCount, total, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 transition-all">
      <div className="container mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <span className="text-lg sm:text-2xl font-bold font-display tracking-tight text-foreground uppercase">
              AMAANAH
            </span>
            <span className="text-[8px] sm:text-[10px] tracking-widest uppercase font-extrabold text-muted-foreground block -mt-1">
              Burgers & Grill
            </span>
          </div>
        </Link>

        {/* ── SMART DESKTOP NAVIGATION ── */}
        <nav className="hidden lg:flex items-center gap-6 text-xs uppercase font-extrabold tracking-wider text-muted-foreground">
          <Link
            href="/#menu"
            className="hover:text-primary transition-colors flex items-center gap-1"
          >
            <span>Menu</span>
          </Link>

          <Link
            href="/#deals"
            className="hover:text-primary transition-colors flex items-center gap-1 text-primary"
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Deals</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </Link>

          <Link href="/about" className="hover:text-primary transition-colors">
            Our Story
          </Link>

          <Link href="/blog" className="hover:text-primary transition-colors">
            Journal
          </Link>

          <Link href="/contact" className="hover:text-primary transition-colors">
            Contact
          </Link>

          {/* Smart "More ▾" Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="hover:text-primary transition-colors flex items-center gap-1 uppercase tracking-wider font-extrabold outline-none cursor-pointer">
              <span>More</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 bg-card border-border p-1.5 rounded-xl shadow-xl">
              <DropdownMenuItem
                render={
                  <Link
                    href="/#why-us"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer"
                  />
                }
              >
                <Flame className="w-4 h-4 text-primary" />
                <span>The Smash Craft</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <Link
                    href="/#reviews"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer"
                  />
                }
              >
                <Star className="w-4 h-4 text-amber-400" />
                <span>Customer Reviews</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                render={
                  <Link
                    href="/#faq"
                    className="flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-lg hover:bg-muted cursor-pointer"
                  />
                }
              >
                <HelpCircle className="w-4 h-4 text-primary" />
                <span>Takeaway FAQs</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* ── RIGHT CONTROLS: DELIVERY TOGGLE, THEME & BASKET ── */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Delivery / Collection Toggle (Desktop) */}
          <div className="hidden md:flex items-center bg-card border border-border p-1 rounded-full shadow-inner">
            <button
              onClick={() => setOrderType("delivery")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
                orderType === "delivery"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>Delivery</span>
            </button>
            <button
              onClick={() => setOrderType("collection")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
                orderType === "collection"
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>Collection</span>
            </button>
          </div>

          {/* Theme Switcher Toggle (Desktop) */}
          <ThemeToggle className="hidden sm:inline-flex" />

          {/* Basket Trigger Button */}
          <Button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-1.5 sm:gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/25 rounded-full px-3 sm:px-5 h-9 sm:h-11 transition-all active:scale-95 text-xs sm:text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Basket</span>
            <Badge className="bg-background text-foreground hover:bg-background h-5 min-w-5 px-1 rounded-full text-[11px] font-extrabold">
              {itemCount}
            </Badge>
            <span className="hidden md:inline font-mono font-extrabold text-xs ml-0.5">
              {formatCurrency(total)}
            </span>
          </Button>

          {/* Mobile Hamburger Trigger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 p-0 rounded-xl border-border shrink-0"
                  aria-label="Open Mobile Menu"
                />
              }
            >
              <MenuIcon className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-4/5 sm:max-w-xs bg-card border-r border-border p-6 flex flex-col justify-between">
              <div className="space-y-6">
                <SheetHeader className="text-left pb-4 border-b border-border/50">
                  <SheetTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                      <Flame className="w-5 h-5" />
                    </div>
                    <span className="font-display font-bold text-lg uppercase tracking-wide">AMAANAH</span>
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile Order Toggle */}
                <div className="flex bg-background border border-border p-1 rounded-xl">
                  <button
                    onClick={() => setOrderType("delivery")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      orderType === "delivery"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" /> Delivery
                  </button>
                  <button
                    onClick={() => setOrderType("collection")}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                      orderType === "collection"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" /> Collection
                  </button>
                </div>

                {/* Mobile Nav Links */}
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground block px-3 py-1">
                    Ordering
                  </span>
                  <Link
                    href="/#menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <Flame className="w-4 h-4 text-primary" /> Full Menu
                  </Link>
                  <Link
                    href="/#deals"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <Tag className="w-4 h-4 text-amber-500" /> Combo Deals
                  </Link>

                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground block px-3 py-1 pt-3">
                    Brand & Story
                  </span>
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <Info className="w-4 h-4 text-primary" /> Our Story & Craft
                  </Link>
                  <Link
                    href="/blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <BookOpen className="w-4 h-4 text-primary" /> The Amaanah Journal
                  </Link>

                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground block px-3 py-1 pt-3">
                    Support
                  </span>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <Phone className="w-4 h-4 text-primary" /> Contact Kitchen
                  </Link>
                  <Link
                    href="/#faq"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-display font-bold text-sm text-foreground hover:bg-muted"
                  >
                    <HelpCircle className="w-4 h-4 text-primary" /> Takeaway FAQ
                  </Link>
                </div>

                {/* Theme Selector on Mobile */}
                <div className="pt-2 border-t border-border/40">
                  <MobileThemeSelector />
                </div>
              </div>

              {/* Call Hotline button at bottom of mobile drawer */}
              <div className="pt-4 border-t border-border/50">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="w-full flex items-center justify-center gap-2 h-11 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-bold text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Kitchen: {siteConfig.contact.phone}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
