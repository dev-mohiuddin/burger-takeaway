"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import { SelectedModifier } from "@/types/cart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export function BurgerCustomizerModal() {
  const { selectedItemForCustomise, setSelectedItemForCustomise, addItem } = useCart();
  const [selectedPatty, setSelectedPatty] = useState("double");
  const [selectedBun, setSelectedBun] = useState("brioche");
  const [extraCheese, setExtraCheese] = useState(false);
  const [extraBacon, setExtraBacon] = useState(false);
  const [upgradeMeal, setUpgradeMeal] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!selectedItemForCustomise) return null;

  // Calculate customized price
  let modifierPrice = 0;
  if (selectedPatty === "triple") modifierPrice += 2.75;
  if (selectedPatty === "quad") modifierPrice += 4.95;
  if (extraCheese) modifierPrice += 0.95;
  if (extraBacon) modifierPrice += 1.75;
  if (upgradeMeal) modifierPrice += 3.5;

  const unitTotal = selectedItemForCustomise.price + modifierPrice;
  const grandTotal = unitTotal * quantity;

  const handleConfirmAdd = () => {
    const modifiers: SelectedModifier[] = [];

    // Patty
    const pattyName =
      selectedPatty === "triple"
        ? `Triple Smash (+${formatCurrency(2.75)})`
        : selectedPatty === "quad"
        ? `Quad Monster (+${formatCurrency(4.95)})`
        : "Double Smash (Standard)";
    modifiers.push({
      groupId: "patty",
      groupTitle: "Patty Size",
      optionId: selectedPatty,
      optionName: pattyName,
      price: selectedPatty === "triple" ? 2.75 : selectedPatty === "quad" ? 4.95 : 0,
    });

    // Bun
    const bunName = selectedBun === "seeded" ? "Toasted Seeded Bun" : "Glazed Brioche";
    modifiers.push({
      groupId: "bun",
      groupTitle: "Bun Choice",
      optionId: selectedBun,
      optionName: bunName,
      price: 0,
    });

    // Extras
    if (extraCheese) {
      modifiers.push({
        groupId: "extra-cheese",
        groupTitle: "Extras",
        optionId: "extra-cheese",
        optionName: `Extra Melted Cheddar (+${formatCurrency(0.95)})`,
        price: 0.95,
      });
    }
    if (extraBacon) {
      modifiers.push({
        groupId: "extra-bacon",
        groupTitle: "Extras",
        optionId: "extra-bacon",
        optionName: `Crispy Halal Beef Bacon (+${formatCurrency(1.75)})`,
        price: 1.75,
      });
    }
    if (upgradeMeal) {
      modifiers.push({
        groupId: "meal-deal",
        groupTitle: "Upgrade",
        optionId: "meal-deal",
        optionName: `Meal Deal (Skin-on Fries + Can of Soda) (+${formatCurrency(3.50)})`,
        price: 3.5,
      });
    }

    addItem(selectedItemForCustomise, modifiers, quantity);
    setSelectedItemForCustomise(null);
  };

  return (
    <Dialog
      open={!!selectedItemForCustomise}
      onOpenChange={(open) => {
        if (!open) setSelectedItemForCustomise(null);
      }}
    >
      <DialogContent className="sm:max-w-lg bg-card border-border max-h-[92vh] overflow-y-auto p-4 sm:p-6 shadow-2xl rounded-2xl sm:rounded-3xl">
        <DialogHeader className="text-left space-y-1 pb-2">
          <div className="flex gap-3 sm:gap-4 items-start">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-muted shrink-0 border border-border">
              <Image
                src={selectedItemForCustomise.image}
                alt={selectedItemForCustomise.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <DialogTitle className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground truncate">
                Customise: {selectedItemForCustomise.name}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                {selectedItemForCustomise.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <div className="space-y-5 py-2">
          {/* 1. Patty size */}
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex justify-between">
              <span>1. Choose Patty Weight</span>
              <span className="text-primary font-bold">Required</span>
            </Label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedPatty("double")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPatty === "double"
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:bg-muted text-muted-foreground"
                }`}
              >
                <span className="block text-xs font-bold">Double</span>
                <span className="block text-[10px] text-muted-foreground">Standard</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPatty("triple")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPatty === "triple"
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:bg-muted text-muted-foreground"
                }`}
              >
                <span className="block text-xs font-bold">Triple</span>
                <span className="block text-[10px] text-primary font-bold">+{formatCurrency(2.75)}</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPatty("quad")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPatty === "quad"
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:bg-muted text-muted-foreground"
                }`}
              >
                <span className="block text-xs font-bold">Quad Monster</span>
                <span className="block text-[10px] text-primary font-bold">+{formatCurrency(4.95)}</span>
              </button>
            </div>
          </div>

          {/* 2. Bun choice */}
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex justify-between">
              <span>2. Bun Selection</span>
              <span className="text-primary font-bold">Required</span>
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedBun("brioche")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedBun === "brioche"
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:bg-muted text-muted-foreground"
                }`}
              >
                <span className="block text-xs font-bold">Golden Brioche</span>
                <span className="block text-[10px] text-muted-foreground">Toasted in butter</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedBun("seeded")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedBun === "seeded"
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-background hover:bg-muted text-muted-foreground"
                }`}
              >
                <span className="block text-xs font-bold">Toasted Seeded</span>
                <span className="block text-[10px] text-muted-foreground">Classic diner style</span>
              </button>
            </div>
          </div>

          {/* 3. Add-ons */}
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              3. Extra Fixings & Toppings
            </Label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 rounded-xl border border-border bg-background cursor-pointer hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={extraCheese}
                    onChange={(e) => setExtraCheese(e.target.checked)}
                    className="w-4 h-4 rounded text-primary accent-primary"
                  />
                  <span className="text-xs font-bold text-foreground">Extra Melted Cheddar Slice</span>
                </div>
                <span className="text-xs font-extrabold text-primary">+{formatCurrency(0.95)}</span>
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl border border-border bg-background cursor-pointer hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={extraBacon}
                    onChange={(e) => setExtraBacon(e.target.checked)}
                    className="w-4 h-4 rounded text-primary accent-primary"
                  />
                  <span className="text-xs font-bold text-foreground">Crispy Smoked Halal Beef Bacon</span>
                </div>
                <span className="text-xs font-extrabold text-primary">+{formatCurrency(1.75)}</span>
              </label>
            </div>
          </div>

          {/* 4. Meal Deal Upgrade */}
          <div className="p-3.5 rounded-xl border-2 border-primary/40 bg-primary/5 space-y-2">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={upgradeMeal}
                  onChange={(e) => setUpgradeMeal(e.target.checked)}
                  className="w-4 h-4 rounded text-primary accent-primary"
                />
                <div>
                  <span className="text-xs font-extrabold text-foreground block">
                    Upgrade to Meal Deal Combo
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Includes Skin-on Rosemary Fries + Can of Chilled Soda
                  </span>
                </div>
              </div>
              <span className="text-xs font-extrabold text-primary">+{formatCurrency(3.50)}</span>
            </label>
          </div>
        </div>

        <DialogFooter className="border-t border-border pt-4 flex sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-background border border-border rounded-xl p-1">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-8 w-8 p-0 font-bold"
            >
              -
            </Button>
            <span className="text-sm font-extrabold px-2 min-w-6 text-center">{quantity}</span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setQuantity(quantity + 1)}
              className="h-8 w-8 p-0 font-bold"
            >
              +
            </Button>
          </div>

          <Button
            onClick={handleConfirmAdd}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 rounded-xl text-sm shadow-lg shadow-primary/25"
          >
            Add to Basket • {formatCurrency(grandTotal)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
