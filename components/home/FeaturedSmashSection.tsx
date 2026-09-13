"use client";

import React, { useState } from "react";
import { MENU_ITEMS } from "@/data/menu-items";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/common/ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FeaturedSmashSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredItems =
    activeTab === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="py-16 md:py-24 container mx-auto px-4 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeading
          badgeText="Sizzling Menu"
          title="Explore Our"
          highlightedText="Takeaway Menu"
          subtitle="All smash burgers are made with 100% Halal aged British beef, hand-smashed on our searing flat-top with melted cheese and house sauces."
        />
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="all"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full space-y-6 sm:space-y-8"
      >
        <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
          <TabsList className="bg-card border border-border/80 p-1.5 rounded-2xl inline-flex sm:flex sm:flex-wrap h-auto gap-1.5 shadow-sm min-w-max sm:min-w-0">
            <TabsTrigger
              value="all"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🔥 All Sizzlers
            </TabsTrigger>
            <TabsTrigger
              value="burgers"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🍔 Smash Burgers
            </TabsTrigger>
            <TabsTrigger
              value="fries"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🍟 Loaded Fries
            </TabsTrigger>
            <TabsTrigger
              value="wings"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🍗 Wings & Strips
            </TabsTrigger>
            <TabsTrigger
              value="shakes"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🥤 Thick Shakes
            </TabsTrigger>
            <TabsTrigger
              value="combos"
              className="rounded-xl px-3.5 sm:px-5 py-2 sm:py-2.5 font-bold text-xs sm:text-sm tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all shrink-0 cursor-pointer"
            >
              🏷️ Combo Boxes
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={activeTab} className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
