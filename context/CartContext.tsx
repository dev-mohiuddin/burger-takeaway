"use client";

import React, { createContext, useContext, useState } from "react";
import { MenuItem } from "@/types/menu";
import { CartItem, SelectedModifier, OrderType } from "@/types/cart";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";

interface CartContextType {
  items: CartItem[];
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  addItem: (menuItem: MenuItem, selectedModifiers?: SelectedModifier[], quantity?: number) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQuantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  selectedItemForCustomise: MenuItem | null;
  setSelectedItemForCustomise: (item: MenuItem | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "smash-beast-default",
      menuItem: {
        id: "smash-beast",
        name: "The Sizzling Smash Beast",
        category: "burgers",
        price: 10.95,
        description: "Double dry-aged smash patties, triple American melted cheese.",
        calories: "820 kcal",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
      },
      quantity: 1,
      selectedModifiers: [
        { groupId: "patty", groupTitle: "Patty Size", optionId: "double", optionName: "Double Smash", price: 0 },
        { groupId: "bun", groupTitle: "Bun Selection", optionId: "brioche", optionName: "Golden Brioche", price: 0 },
      ],
      unitTotal: 10.95,
      itemTotal: 10.95,
    },
  ]);
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItemForCustomise, setSelectedItemForCustomise] = useState<MenuItem | null>(null);

  const addItem = (
    menuItem: MenuItem,
    selectedModifiers: SelectedModifier[] = [],
    quantity: number = 1
  ) => {
    const modifierSum = selectedModifiers.reduce((acc, mod) => acc + mod.price, 0);
    const unitTotal = menuItem.price + modifierSum;
    const modifierKey = selectedModifiers.map((m) => m.optionId).sort().join("-");
    const cartItemId = `${menuItem.id}-${modifierKey || "standard"}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId
            ? {
                ...item,
                quantity: item.quantity + quantity,
                itemTotal: (item.quantity + quantity) * item.unitTotal,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          menuItem,
          quantity,
          selectedModifiers,
          unitTotal,
          itemTotal: unitTotal * quantity,
        },
      ];
    });

    toast.success(`Added ${menuItem.name} to basket!`, {
      description: `${quantity}x • ${formatCurrency((unitTotal * quantity))}`,
    });
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === cartItemId
          ? {
              ...item,
              quantity: newQuantity,
              itemTotal: newQuantity * item.unitTotal,
            }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.itemTotal, 0);
  const deliveryFee = orderType === "collection" || subtotal >= 15 || subtotal === 0 ? 0 : 2.5;
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        items,
        orderType,
        setOrderType,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        deliveryFee,
        total,
        isCartOpen,
        setIsCartOpen,
        selectedItemForCustomise,
        setSelectedItemForCustomise,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
