"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, Clock, Calendar, ArrowRight, User } from "lucide-react";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: "Craft" | "Sourcing" | "Takeaway Tips";
  readTime: string;
  date: string;
  author: string;
  image: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Physics of the Lacy Edge: Why High-Heat Smashed Patties Taste Better",
    slug: "physics-of-lacy-edge-smash-burgers",
    excerpt:
      "Why does a thin smashed burger have ten times more flavor than a thick pub burger? We break down the Maillard reaction and how 500°F cast iron transforms dry-aged beef.",
    category: "Craft",
    readTime: "4 min read",
    date: "10 Sep 2026",
    author: "Head Chef Marcus",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    title: "Inside Our Sourcing: 28-Day Dry Aged British Prime Beef & 100% Halal Standards",
    slug: "inside-our-beef-sourcing-halal-standards",
    excerpt:
      "A deep dive into why we only select native British breed chuck and brisket from certified ethical farms, ensuring authentic Halal integrity and rich marbling.",
    category: "Sourcing",
    readTime: "5 min read",
    date: "04 Sep 2026",
    author: "Tariq Al-Mansoor",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    title: "How We Engineered Thermal Vented Packaging to Prevent Soggy Takeaway Buns",
    slug: "engineering-crisp-takeaway-packaging",
    excerpt:
      "Steam is the mortal enemy of crispy skin-on fries and toasted brioche buns. Here is how our eco-friendly thermal boxes keep your food piping hot yet crunchy.",
    category: "Takeaway Tips",
    readTime: "3 min read",
    date: "28 Aug 2026",
    author: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "4",
    title: "Nashville Hot Chicken: The Secret Behind Our Buttermilk Brine & Fiery Oil Glaze",
    slug: "nashville-hot-fried-chicken-secrets",
    excerpt:
      "Discover the 24-hour buttermilk soaking method and the proprietary blend of cayenne, smoked paprika, and brown sugar that creates our signature crispy crunch.",
    category: "Craft",
    readTime: "4 min read",
    date: "19 Aug 2026",
    author: "Head Chef Marcus",
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=800&auto=format&fit=crop&q=80",
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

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
                <Flame className="w-3.5 h-3.5 mr-1" /> The Amaanah Journal
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase font-display text-foreground tracking-tight">
                Stories, Recipes & <span className="text-primary">Kitchen Notes</span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Behind-the-scenes grilling techniques, Halal sourcing guides, and culinary tips straight from our London kitchen crew.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {["All", "Craft", "Sourcing", "Takeaway Tips"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-card border border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── ARTICLES GRID ── */}
          <section className="py-16 md:py-24 container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group p-6 rounded-3xl bg-card border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-muted">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-bold shadow-md">
                        {post.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold font-display text-foreground group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                    <span className="text-xs font-bold text-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Read Full Story <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <Link
                      href="/#menu"
                      className="text-xs font-bold px-3 py-1.5 rounded-xl border border-border bg-background hover:bg-muted transition-colors"
                    >
                      Order Craving
                    </Link>
                  </div>
                </article>
              ))}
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
