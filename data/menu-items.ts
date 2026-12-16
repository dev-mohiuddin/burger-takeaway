import { MenuItem } from "@/types/menu";
import { formatCurrency } from "@/lib/utils";

export const MENU_ITEMS: MenuItem[] = [
  // ── BURGERS ──
  {
    id: "smash-beast",
    name: "The Sizzling Smash Beast",
    category: "burgers",
    price: 10.95,
    description:
      "Two 3oz dry-aged British beef smash patties with lacy crispy edges, triple melted American cheese, dill pickles, grilled onions, and house smoky burger mayo on a toasted brioche bun.",
    calories: "820 kcal",
    badge: "Bestseller 🔥",
    dietary: ["100% Halal", "British Aged Beef"],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 428,
    modifierGroups: [
      {
        id: "patty",
        title: "Patty Size",
        required: true,
        options: [
          { id: "double", name: "Double Smash (6oz)", price: 0 },
          { id: "triple", name: "Triple Smash (9oz)", price: 2.75 },
          { id: "quad", name: "Quad Monster (12oz)", price: 4.95 },
        ],
      },
      {
        id: "bun",
        title: "Bun Selection",
        required: true,
        options: [
          { id: "brioche", name: "Golden Glazed Brioche", price: 0 },
          { id: "seeded", name: "Toasted Seeded Potato Bun", price: 0 },
          { id: "gluten-free", name: "Gluten-Free Artisan Bun", price: 1.0 },
        ],
      },
      {
        id: "extras",
        title: "Extra Fixings",
        required: false,
        options: [
          { id: "extra-cheese", name: "Extra Melted Cheddar Slice", price: 0.95 },
          { id: "beef-bacon", name: "Crispy Smoked Halal Beef Bacon", price: 1.75 },
          { id: "jalapenos", name: "Pickled Fiery Jalapeños", price: 0.75 },
          { id: "caramelised-onions", name: "Slow Braised Onions", price: 0.85 },
        ],
      },
    ],
  },
  {
    id: "truffle-melt",
    name: "Truffle & Crispy Beef Bacon",
    category: "burgers",
    price: 12.5,
    description:
      "Double smashed beef, black truffle aioli, crisp halal beef bacon, aged smoked cheddar, sweet onion jam, and crispy fried shallots on toasted brioche.",
    calories: "890 kcal",
    badge: "Chef's Signature",
    dietary: ["100% Halal", "Beef Bacon"],
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: "nashville-hot",
    name: "Nashville Hot Fire Fried Chicken",
    category: "burgers",
    price: 9.95,
    description:
      "Crispy buttermilk halal chicken thigh drenched in fiery Nashville cayenne chili oil, cooling apple cider slaw, chipotle ranch, and house pickles.",
    calories: "780 kcal",
    badge: "Very Spicy 🌶️🌶️",
    dietary: ["100% Halal", "Buttermilk Fried"],
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=800&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviewCount: 265,
  },
  {
    id: "smoky-bbq-bacon",
    name: "Smoked Texas BBQ Smash",
    category: "burgers",
    price: 11.5,
    description:
      "Double smashed beef chuck patties, Hickory BBQ reduction, onion rings, American cheese, and smoked garlic mayo on toasted potato bun.",
    calories: "860 kcal",
    badge: "Popular",
    dietary: ["100% Halal"],
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80",
    rating: 4.7,
    reviewCount: 198,
  },

  // ── LOADED FRIES ──
  {
    id: "loaded-smash-fries",
    name: "Sizzling Smash Loaded Fries",
    category: "fries",
    price: 6.95,
    description:
      "Crispy skin-on British potato fries smothered with warm liquid cheddar, chopped smash beef, burger sauce, fresh jalapeños, and crispy onions.",
    calories: "590 kcal",
    badge: "Crowd Favourite",
    dietary: ["100% Halal Beef", "Generous Portion"],
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 520,
  },
  {
    id: "rosemary-salted-fries",
    name: "Rosemary Salted Skin-on Chips",
    category: "fries",
    price: 3.95,
    description:
      "Hand-cut Maris Piper potatoes twice-cooked till golden crunchy, tossed in freshly chopped fragrant rosemary and Maldon sea salt flakes.",
    calories: "380 kcal",
    badge: "Classic Side",
    dietary: ["Vegan", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviewCount: 340,
  },

  // ── WINGS & STRIPS ──
  {
    id: "buffalo-wings-6",
    name: "Crispy Buffalo Hot Wings (6 pcs)",
    category: "wings",
    price: 7.5,
    description:
      "Jumbo crispy halal chicken wings tossed in tangy Frank's RedHot butter glaze, served with cool house blue cheese dip and celery sticks.",
    calories: "520 kcal",
    badge: "Spicy",
    dietary: ["100% Halal"],
    image: "https://images.unsplash.com/photo-1527477321055-436158a2b0a4?w=800&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviewCount: 215,
  },
  {
    id: "garlic-parm-strips",
    name: "Garlic Butter Parmesan Tenders",
    category: "wings",
    price: 7.95,
    description:
      "Four golden buttermilk chicken tenders tossed in roasted garlic herb butter, dusted with aged Parmigiano Reggiano cheese.",
    calories: "560 kcal",
    badge: "Must Try",
    dietary: ["100% Halal"],
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 180,
  },

  // ── SHAKES ──
  {
    id: "lotus-shake",
    name: "Lotus Biscoff Thick Shake",
    category: "shakes",
    price: 5.5,
    description:
      "Hand-spun Jersey dairy soft ice cream spun with Belgian Biscoff spread, caramel swirl, crushed Lotus biscuit crumb, and double whipped cream.",
    calories: "540 kcal",
    badge: "Top Rated Shake",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80",
    rating: 5.0,
    reviewCount: 410,
  },
  {
    id: "salted-caramel-oreo",
    name: "Salted Caramel Oreo Crush",
    category: "shakes",
    price: 5.5,
    description:
      "Rich Madagascar vanilla cream blended with dark crushed Oreos and Maldon salted butter caramel syrup, topped with mini Oreo.",
    calories: "560 kcal",
    badge: "Sweet Tooth",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 290,
  },

  // ── COMBOS & DEALS ──
  {
    id: "heavyweight-combo",
    name: "The Heavyweight Feast Box",
    category: "combos",
    price: 16.95,
    description:
      "Choose any Signature Smash Burger + Sizzling Loaded Fries + 3 Buffalo Wings + 1 Craft Dip + Can of chilled soda.",
    calories: "1380 kcal",
    badge: "Save 25% 🔥",
    dietary: ["Best Value", "Single Feast"],
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&auto=format&fit=crop&q=80",
    rating: 5.0,
    reviewCount: 650,
  },
  {
    id: "duo-burger-bundle",
    name: "Couples Smash & Dip Bundle",
    category: "combos",
    price: 26.5,
    description:
      "2 x The Sizzling Smash Beasts + 1 x Mega Loaded Fries + 2 x Craft Biscoff Shakes + 2 Signature Dips. Perfect for movie night.",
    calories: "2400 kcal (for 2)",
    badge: "Date Night Special",
    dietary: ["Feeds 2", `Save ${formatCurrency(7.50)}`],
    image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviewCount: 380,
  },
];
