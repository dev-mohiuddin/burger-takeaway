import React from "react";
import { Flame, Beef, ChefHat, Box } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

export function WhyChooseUsSection() {
  const features = [
    {
      icon: <Flame className="w-6 h-6 text-primary" />,
      step: "01",
      title: "300°C Cast-Iron Smash",
      description:
        "We smash each seasoned ball of beef with 50kg of pressure onto our scorching griddle. This creates the signature crispy lacy crust that seals in juices.",
    },
    {
      icon: <Beef className="w-6 h-6 text-amber-500" />,
      step: "02",
      title: "28-Day Dry Aged British Beef",
      description:
        "100% Halal prime chuck & brisket custom coarse-ground daily with an 80/20 lean-to-fat ratio for pure unadulterated burger richness.",
    },
    {
      icon: <ChefHat className="w-6 h-6 text-emerald-500" />,
      step: "03",
      title: "Buttered Brioche & House Glazes",
      description:
        "Every golden bun is toasted in clarified butter to create a moisture barrier. Topped with our 7-ingredient smoky chipotle sauce.",
    },
    {
      icon: <Box className="w-6 h-6 text-primary" />,
      step: "04",
      title: "Thermal Crisp Packaging",
      description:
        "Custom vented burger boxes let moisture escape while locking heat in, so your burger and fries never arrive soggy on delivery.",
    },
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 bg-card/60 border-y border-border/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          badgeText="The Craft"
          title="The Secret of Our"
          highlightedText="Smash Technique"
          subtitle="We don't serve ordinary thick grey burgers. We believe in high heat, intense caramelization, and ultra-crispy edges."
          centered
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.step}
              className="relative p-6 rounded-2xl bg-background border border-border/70 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <span className="font-display text-2xl font-extrabold text-muted-foreground/30 group-hover:text-primary transition-colors">
                  {feature.step}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground tracking-wide">
                {feature.title}
              </h3>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
