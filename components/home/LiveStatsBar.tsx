import React from "react";
import { ShieldCheck, Flame, Timer, ThumbsUp } from "lucide-react";

export function LiveStatsBar() {
  const stats = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      title: "100% Halal Beef",
      desc: "28-day dry aged British prime chuck",
    },
    {
      icon: <Flame className="w-6 h-6 text-primary" />,
      title: "Smashed Fresh",
      desc: "Seared on 300°C cast iron griddle",
    },
    {
      icon: <Timer className="w-6 h-6 text-amber-500" />,
      title: "28 Mins Avg Delivery",
      desc: "Delivered piping hot in thermal boxes",
    },
    {
      icon: <ThumbsUp className="w-6 h-6 text-primary" />,
      title: "50,000+ Smashed",
      desc: "Rated 4.9★ by London burger lovers",
    },
  ];

  return (
    <div className="border-b border-border/50 bg-card py-4 sm:py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3.5 min-w-0">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-background border border-border flex items-center justify-center shrink-0 shadow-sm [&_svg]:w-4 [&_svg]:h-4 sm:[&_svg]:w-6 sm:[&_svg]:h-6">
                {stat.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-display font-bold text-xs sm:text-base text-foreground truncate">
                  {stat.title}
                </h4>
                <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
