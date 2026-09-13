import React from "react";
import { ShieldCheck, Leaf, Flame } from "lucide-react";

interface DietaryBadgeProps {
  tag: string;
}

export function DietaryBadge({ tag }: DietaryBadgeProps) {
  const isHalal = tag.toLowerCase().includes("halal");
  const isVegan = tag.toLowerCase().includes("vegan") || tag.toLowerCase().includes("veg");
  const isSpicy = tag.toLowerCase().includes("spicy") || tag.toLowerCase().includes("hot");

  let icon = null;
  let colorStyles = "bg-muted text-muted-foreground border-border";

  if (isHalal) {
    icon = <ShieldCheck className="w-3 h-3 text-emerald-500 mr-1" />;
    colorStyles = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  } else if (isVegan) {
    icon = <Leaf className="w-3 h-3 text-lime-500 mr-1" />;
    colorStyles = "bg-lime-500/10 text-lime-400 border-lime-500/20";
  } else if (isSpicy) {
    icon = <Flame className="w-3 h-3 text-primary mr-1" />;
    colorStyles = "bg-primary/10 text-primary border-primary/25";
  }

  return (
    <span
      className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md border ${colorStyles}`}
    >
      {icon}
      {tag}
    </span>
  );
}
