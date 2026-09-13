import React from "react";
import Link from "next/link";
import { Flame, MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card pt-14 pb-28 lg:py-16 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand & Mission */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-md shadow-primary/20">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold font-display tracking-tight text-foreground uppercase">
                AMAANAH
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-muted-foreground block -mt-1">
                Burgers & Grill
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Crafting fresh Halal smash burgers across London using 28-day aged British chuck & brisket, hand-smashed on searing cast iron griddles.
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg w-fit">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>100% Certified Halal Kitchen</span>
          </div>
        </div>

        {/* Takeaway Hours */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-foreground flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" /> Store & Delivery Hours
          </h4>
          <ul className="text-xs space-y-2 text-muted-foreground">
            <li className="flex justify-between border-b border-border/40 pb-1.5">
              <span>Monday – Thursday:</span>
              <strong className="text-foreground">{siteConfig.hours.weekday}</strong>
            </li>
            <li className="flex justify-between border-b border-border/40 pb-1.5">
              <span>Friday – Saturday:</span>
              <strong className="text-foreground">{siteConfig.hours.weekend}</strong>
            </li>
            <li className="flex justify-between border-b border-border/40 pb-1.5">
              <span>Sunday:</span>
              <strong className="text-foreground">{siteConfig.hours.sunday}</strong>
            </li>
          </ul>
        </div>

        {/* Store Location & Contact */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" /> Location & Pickup
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {siteConfig.contact.address}
          </p>
          <div className="space-y-1.5 text-xs text-muted-foreground pt-1">
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-foreground">
                {siteConfig.contact.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-foreground">
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
        </div>

        {/* UK Compliance Badges & Navigation */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-foreground">
            UK Takeaway Standards
          </h4>
          <div className="space-y-2 text-xs text-muted-foreground">
            <div className="p-2.5 rounded-lg bg-background border border-border">
              <div className="font-bold text-foreground flex items-center justify-between">
                <span>Food Standards Agency</span>
                <span className="text-amber-400 font-extrabold text-sm">★★★★★</span>
              </div>
              <span className="text-[11px] text-muted-foreground">5-Star Very Good Hygiene Rating</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              All our beef & chicken is certified Halal. Full allergen chart available upon request.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Amaanah Takeaway Ltd. Registered in England & Wales.</p>
        <div className="flex items-center gap-4">
          <Link href="#menu" className="hover:text-foreground">Menu</Link>
          <Link href="#deals" className="hover:text-foreground">Deals</Link>
          <Link href="#faq" className="hover:text-foreground">FAQs</Link>
          <Link href="#" className="hover:text-foreground">Privacy & Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
