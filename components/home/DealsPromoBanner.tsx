"use client";

import React, { useState } from "react";
import { Tag, Copy, CheckCircle2 } from "lucide-react";
import { ACTIVE_DEALS } from "@/data/deals";
import { SectionHeading } from "@/components/common/SectionHeading";
import { toast } from "sonner";

export function DealsPromoBanner() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Coupon code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section id="deals" className="py-16 md:py-24 container mx-auto px-4 scroll-mt-24">
      <SectionHeading
        badgeText="Vouchers & Deals"
        title="Exclusive Takeaway"
        highlightedText="Promotions"
        subtitle="Save on your lunch or evening feast with our limited-time online codes."
        centered
        className="mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACTIVE_DEALS.map((deal) => (
          <div
            key={deal.id}
            className="p-6 rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-md flex flex-col justify-between relative overflow-hidden"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-primary">
                  {deal.discount}
                </span>
                <span className="text-[11px] font-bold text-muted-foreground uppercase bg-muted px-2.5 py-1 rounded-md">
                  {deal.expiry}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-foreground">
                {deal.title}
              </h3>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {deal.subtitle}
              </p>
            </div>

            <div className="pt-6 border-t border-border/40 mt-6 space-y-3">
              <div className="flex items-center justify-between bg-background border border-dashed border-border rounded-xl p-2.5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="font-mono font-extrabold text-sm tracking-widest uppercase">
                    {deal.code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(deal.code)}
                  className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors px-2 py-1 rounded"
                >
                  {copiedCode === deal.code ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <span className="text-[10px] text-muted-foreground block text-center">
                {deal.condition}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
