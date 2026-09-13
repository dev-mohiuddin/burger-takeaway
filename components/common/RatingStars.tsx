import React from "react";
import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

export function RatingStars({ rating, reviewCount, size = "sm" }: RatingStarsProps) {
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div className="flex items-center gap-1 text-xs">
      <div className="flex items-center text-amber-400">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`${iconSize} ${
              i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"
            }`}
          />
        ))}
      </div>
      <span className="font-bold text-foreground ml-1">{rating.toFixed(1)}</span>
      {reviewCount && (
        <span className="text-muted-foreground text-[11px]">({reviewCount})</span>
      )}
    </div>
  );
}
