import React from "react";
import { Badge } from "@/components/ui/badge";

interface SectionHeadingProps {
  badgeText?: string;
  title: string;
  highlightedText?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  badgeText,
  title,
  highlightedText,
  subtitle,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`space-y-3 ${centered ? "text-center mx-auto max-w-2xl" : "max-w-2xl"} ${className}`}>
      {badgeText && (
        <Badge
          variant="outline"
          className="border-primary/40 bg-primary/10 text-primary text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full"
        >
          {badgeText}
        </Badge>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight font-display text-foreground leading-[1.05]">
        {title} {highlightedText && <span className="text-primary">{highlightedText}</span>}
      </h2>

      {subtitle && <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{subtitle}</p>}
    </div>
  );
}
