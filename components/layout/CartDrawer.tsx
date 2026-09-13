"use client";

import React from "react";
import Image from "next/image";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    deliveryFee,
    total,
    orderType,
  } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md bg-card border-l border-border flex flex-col p-6 shadow-2xl">
        <SheetHeader className="space-y-1 pb-4 border-b border-border/60 text-left">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-2xl font-bold tracking-wide flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" /> Your Basket
            </SheetTitle>
            {items.length > 0 && (
              <Button
                variant="ghost"
                size="xs"
                onClick={clearCart}
                className="text-xs text-muted-foreground hover:text-destructive"
              >
                Clear all
              </Button>
            )}
          </div>
          <SheetDescription className="text-xs text-muted-foreground">
            {orderType === "delivery" ? "🚚 Express UK Delivery (25–35 mins)" : "🛍️ Store Collection (12–18 mins)"}
          </SheetDescription>
        </SheetHeader>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 divide-y divide-border/40">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground">
                <ShoppingBag className="w-8 h-8 opacity-40" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">Your basket is hungry!</h4>
                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                  Add some sizzling smash burgers, loaded fries, and craft thick shakes to get started.
                </p>
              </div>
              <Button
                onClick={() => setIsCartOpen(false)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-xs px-5"
              >
                Browse Our Menu
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex gap-3 items-start">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted shrink-0 border border-border">
                  <Image
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h5 className="font-bold text-sm font-display truncate text-foreground">
                      {item.menuItem.name}
                    </h5>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors ml-2"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                    <div className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                      {item.selectedModifiers.map((m) => m.optionName).join(" • ")}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2.5">
                    <span className="font-display font-extrabold text-primary text-sm">
                      {formatCurrency(item.itemTotal)}
                    </span>

                    <div className="flex items-center gap-1.5 bg-background border border-border rounded-lg p-0.5">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-6 w-6 p-0 rounded-md"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-xs font-extrabold px-1 min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-6 w-6 p-0 rounded-md"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-border pt-4 space-y-3 bg-card">
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-foreground">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>
                  {deliveryFee === 0 ? (
                    <strong className="text-emerald-500 font-bold">FREE</strong>
                  ) : (
                    formatCurrency(deliveryFee)
                  )}
                </span>
              </div>
              {subtotal < 15 && orderType === "delivery" && (
                <p className="text-[10px] text-amber-500 font-medium">
                  💡 Add {formatCurrency(15 - subtotal)} more for FREE delivery!
                </p>
              )}
            </div>

            <Separator />

            <div className="flex justify-between items-baseline">
              <span className="font-display text-base font-bold text-foreground">Total</span>
              <span className="font-display text-2xl font-extrabold text-primary">
                {formatCurrency(total)}
              </span>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 text-base rounded-xl shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
              <span>Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Safe & Secure UK Takeaway Checkout</span>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
