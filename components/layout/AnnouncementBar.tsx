"use client";

import React from "react";
import { BadgePercent, ShieldCheck } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground px-4 py-2 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-3 overflow-hidden shadow-inner">
      <div className="flex items-center gap-2">
        <BadgePercent className="w-4 h-4 text-amber-300" />
        <span>
          Use Voucher Code <strong className="bg-black/20 px-2 py-0.5 rounded tracking-wide border border-white/20">AMAANAH20</strong> for 20% OFF your first takeaway!
        </span>
      </div>
      <span className="hidden lg:inline opacity-60">•</span>
      <div className="hidden lg:flex items-center gap-1.5 opacity-95">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
        <span>100% Halal Certified British Beef</span>
      </div>
      <span className="hidden lg:inline opacity-60">•</span>
      <span className="hidden lg:inline opacity-95">FREE Delivery on orders over {formatCurrency(15)}</span>
    </div>
  );
}
