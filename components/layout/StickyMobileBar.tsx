"use client";

import React from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import { Button } from "@/components/ui/button";

export function StickyMobileBar() {
  const { itemCount, total, setIsCartOpen } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-card/95 backdrop-blur-md border-t border-border lg:hidden z-40 flex items-center justify-between shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
          <ShoppingBag className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] sm:text-[11px] text-muted-foreground block font-bold uppercase tracking-wider">
            {itemCount} {itemCount === 1 ? "Item" : "Items"} • Basket
          </span>
          <span className="text-sm sm:text-base font-extrabold text-foreground font-display">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      <Button
        onClick={() => setIsCartOpen(true)}
        className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl px-4 sm:px-5 h-11 text-xs shadow-lg shadow-primary/25 flex items-center gap-1.5 active:scale-95 transition-transform"
      >
        <span>View Basket</span>
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  );
}
