"use client";

import React, { useState } from "react";
import { Flame, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    toast.success("Welcome to Amaanah Loyalty Club!", {
      description: "Check your inbox for your 15% discount code.",
    });
  };

  return (
    <section className="py-16 md:py-24 container mx-auto px-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-primary/10 border border-border p-6 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-2xl">
        {/* Glow overlay */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground mx-auto shadow-lg shadow-primary/30">
            <Flame className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold text-primary uppercase tracking-widest">
              Amaanah Members Club
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-foreground">
              Get 15% Off Your Next Order
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Sign up for seasonal menu drops, exclusive takeaway voucher codes, and a free side of loaded fries on your birthday.
            </p>
          </div>

          {subscribed ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>You&apos;re in! Check your email for your 15% OFF secret code.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="pl-10 h-12 bg-background border-border rounded-xl text-xs sm:text-sm font-medium"
                />
              </div>
              <Button
                type="submit"
                className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-xs sm:text-sm tracking-wide shadow-lg shadow-primary/25 shrink-0"
              >
                Join VIP Club
              </Button>
            </form>
          )}

          <span className="text-[11px] text-muted-foreground block">
            No spam, ever. Unsubscribe with 1-click anytime.
          </span>
        </div>
      </div>
    </section>
  );
}
