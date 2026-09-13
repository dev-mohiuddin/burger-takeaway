"use client";

import React from "react";
import Image from "next/image";
import { Plus, SlidersHorizontal } from "lucide-react";
import { MenuItem } from "@/types/menu";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DietaryBadge } from "./DietaryBadge";
import { RatingStars } from "./RatingStars";

interface ProductCardProps {
  item: MenuItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const { addItem, setSelectedItemForCustomise } = useCart();

  const handleQuickAdd = () => {
    addItem(item);
  };

  const handleOpenCustomise = () => {
    setSelectedItemForCustomise(item);
  };

  return (
    <Card className="group bg-card border-border/70 hover:border-primary/60 transition-all duration-300 shadow-sm hover:shadow-xl rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        {/* Food Image Container */}
        <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-muted/60">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          {item.badge && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-extrabold shadow-lg tracking-wide text-xs">
              {item.badge}
            </Badge>
          )}
          <span className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-white px-2.5 py-1 rounded-md text-[11px] font-bold">
            {item.calories}
          </span>
        </div>

        {/* Card Header & Body */}
        <CardHeader className="p-5 pb-2">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-xl font-bold font-display tracking-tight text-foreground leading-tight">
              {item.name}
            </CardTitle>
            <span className="text-xl font-display font-extrabold text-primary shrink-0">
              {formatCurrency(item.price)}
            </span>
          </div>

          {item.rating && (
            <div className="pt-1">
              <RatingStars rating={item.rating} reviewCount={item.reviewCount} />
            </div>
          )}

          <CardDescription className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mt-2 leading-relaxed">
            {item.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-5 pt-0">
          {item.dietary && item.dietary.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {item.dietary.map((tag) => (
                <DietaryBadge key={tag} tag={tag} />
              ))}
            </div>
          )}
        </CardContent>
      </div>

      {/* Card Action Buttons */}
      <CardFooter className="p-5 pt-0 flex gap-2">
        {item.category === "burgers" ? (
          <Button
            variant="outline"
            onClick={handleOpenCustomise}
            className="flex-1 rounded-xl text-xs font-bold h-11 border-border/80 hover:border-primary/50 hover:bg-primary/5 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5 text-primary" />
            Customise
          </Button>
        ) : null}

        <Button
          onClick={handleQuickAdd}
          className={`${
            item.category === "burgers" ? "w-12 px-0" : "flex-1"
          } h-11 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md shadow-primary/20 flex items-center justify-center gap-1.5 transition-transform active:scale-95`}
        >
          <Plus className="w-4 h-4" />
          {item.category !== "burgers" && <span>Add to Basket</span>}
        </Button>
      </CardFooter>
    </Card>
  );
}
