"use client";

import React from "react";
import { TAKEAWAY_FAQS } from "@/data/faqs";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqAccordionSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-card/60 border-y border-border/50 scroll-mt-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading
          badgeText="Got Questions?"
          title="Frequently Asked"
          highlightedText="Questions"
          subtitle="Everything you need to know about our Halal meats, allergen precautions, pickup times, and packaging."
          centered
          className="mb-12"
        />

        <Accordion className="w-full space-y-4">
          {TAKEAWAY_FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="bg-background border border-border/80 rounded-2xl px-6 py-1 data-[state=open]:border-primary/50 transition-colors shadow-sm"
            >
              <AccordionTrigger className="text-left font-display text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
