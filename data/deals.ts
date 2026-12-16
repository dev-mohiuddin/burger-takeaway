import { formatCurrency } from "@/lib/utils";
export interface PromoDeal {
  id: string;
  code: string;
  discount: string;
  title: string;
  subtitle: string;
  condition: string;
  expiry: string;
}

export const ACTIVE_DEALS: PromoDeal[] = [
  {
    id: "amaanah20",
    code: "AMAANAH20",
    discount: "20% OFF",
    title: "Amaanah Welcome Discount",
    subtitle: "Get 20% off your entire first takeaway order when ordering through our official website.",
    condition: `Valid for new customers. Min spend ${formatCurrency(15)}.`,
    expiry: "Ongoing 2026",
  },
  {
    id: "freedelivery",
    code: "FREESHIP",
    discount: "FREE DELIVERY",
    title: `Zero Delivery Fee on Orders ${formatCurrency(15)}+`,
    subtitle: "Automatic free UK express delivery within our 3.5 mile local delivery radius.",
    condition: "Applied automatically at checkout.",
    expiry: "Every Day",
  },
  {
    id: "lunchsmash",
    code: "LUNCH10",
    discount: `${formatCurrency(9.99)} MEAL`,
    title: "Weekday Lunch Express Box",
    subtitle: "Any Classic Smash + Rosemary Fries + Can of Drink between 12:00 PM – 4:00 PM Mon-Fri.",
    condition: "Weekdays 12pm-4pm collection or delivery.",
    expiry: "Monday to Friday",
  },
];
