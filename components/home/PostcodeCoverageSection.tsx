import React from "react";
import { MapPin, Bike, Clock, CheckCircle2, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { siteConfig } from "@/config/site";
import { formatCurrency } from "@/lib/utils";

export function PostcodeCoverageSection() {
  const coveredZones = [
    { code: "E1", name: "Whitechapel, Aldgate, Spitalfields" },
    { code: "E2", name: "Bethnal Green, Shoreditch" },
    { code: "EC1 & EC2", name: "City of London, Moorgate, Liverpool St" },
    { code: "N1", name: "Islington, Hoxton, Angel" },
    { code: "SE1", name: "London Bridge, Borough, Waterloo" },
    { code: "E3 & E8", name: "Bow, Hackney Central, Dalston" },
  ];

  return (
    <section className="py-16 md:py-24 container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            badgeText="Delivery Radius"
            title="Fast Local Delivery"
            highlightedText="Within 3.5 Miles"
            subtitle="We prioritize quality and temperature. By limiting our delivery radius to 3.5 miles, our drivers ensure your burgers arrive sizzling hot within 25–35 minutes."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {coveredZones.map((zone) => (
              <div
                key={zone.code}
                className="p-3.5 rounded-xl bg-card border border-border/80 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono font-bold text-xs text-foreground uppercase block">
                    {zone.code}
                  </span>
                  <span className="text-[11px] text-muted-foreground line-clamp-1">
                    {zone.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center gap-3">
            <Bike className="w-8 h-8 text-primary shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-foreground">
                Free UK Express Delivery on Orders {formatCurrency(15)}+
              </h4>
              <p className="text-xs text-muted-foreground">
                Under {formatCurrency(15)}? Standard delivery is just {formatCurrency(2.50)}. Collection is always free with zero minimum spend.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Store info box */}
        <div className="lg:col-span-6">
          <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-card border border-border shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-border/50 pb-4">
              <div>
                <h3 className="text-2xl font-bold font-display text-foreground">
                  Our Flagship Kitchen
                </h3>
                <p className="text-xs text-muted-foreground">
                  Open for direct collection & delivery dispatch
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-foreground block">Store Address:</span>
                  <span className="text-muted-foreground">{siteConfig.contact.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-foreground block">Collection Timings:</span>
                  <span className="text-muted-foreground">Ready in 12–18 mins after placing order</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-foreground block">Hygiene & Safety:</span>
                  <span className="text-muted-foreground">
                    Awarded 5-Stars by Local Authority Food Safety Inspection
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.address)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-3 rounded-xl bg-background border border-border hover:bg-muted text-xs font-bold transition-colors"
              >
                Open in Google Maps
              </a>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex-1 text-center py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-colors shadow-md shadow-primary/20"
              >
                Call Kitchen: {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
