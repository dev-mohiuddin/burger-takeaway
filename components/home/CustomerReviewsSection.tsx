import React from "react";
import Image from "next/image";
import { Star, ShieldCheck } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/data/reviews";
import { SectionHeading } from "@/components/common/SectionHeading";
import { RatingStars } from "@/components/common/RatingStars";

export function CustomerReviewsSection() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-card/60 border-y border-border/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badgeText="Verified Reviews"
            title="What Londoners Say"
            highlightedText="About Us"
            subtitle="Real reviews from verified takeaway customers across East & Central London."
          />

          <div className="flex items-center gap-3 bg-background border border-border px-4 py-2.5 rounded-2xl shadow-sm shrink-0">
            <div className="flex items-center text-amber-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div>
              <span className="text-sm font-extrabold text-foreground block">4.9 out of 5</span>
              <span className="text-[11px] text-muted-foreground">Based on 2,500+ orders</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-background border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <RatingStars rating={review.rating} />
                  <span className="text-[10px] text-muted-foreground">{review.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-border/40 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
                  <Image
                    src={review.avatarUrl}
                    alt={review.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-foreground truncate flex items-center gap-1">
                    {review.author}
                    {review.verifiedTakeaway && (
                      <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                    )}
                  </h4>
                  <span className="text-[10px] text-muted-foreground block truncate">
                    {review.location}
                  </span>
                  <span className="text-[10px] text-primary font-semibold block truncate">
                    Ordered: {review.dishOrdered}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
