"use client";

import React from "react";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { LiveStatsBar } from "@/components/home/LiveStatsBar";
import { FeaturedSmashSection } from "@/components/home/FeaturedSmashSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { DealsPromoBanner } from "@/components/home/DealsPromoBanner";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { PostcodeCoverageSection } from "@/components/home/PostcodeCoverageSection";
import { FaqAccordionSection } from "@/components/home/FaqAccordionSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { BurgerCustomizerModal } from "@/components/home/BurgerCustomizerModal";
import { Toaster } from "@/components/ui/sonner";

export default function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
        {/* Top Announcements */}
        <AnnouncementBar />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Main Landing Sections */}
        <main className="flex-1">
          <HeroSection />
          <LiveStatsBar />
          <FeaturedSmashSection />
          <WhyChooseUsSection />
          <DealsPromoBanner />
          <CustomerReviewsSection />
          <PostcodeCoverageSection />
          <FaqAccordionSection />
          <NewsletterSection />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Modals, Drawers & Notifications */}
        <BurgerCustomizerModal />
        <CartDrawer />
        <StickyMobileBar />
        <Toaster position="top-right" richColors />
      </div>
    </CartProvider>
  );
}
