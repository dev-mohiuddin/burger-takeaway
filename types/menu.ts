export type FoodCategory = "burgers" | "fries" | "wings" | "shakes" | "combos";

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface ModifierGroup {
  id: string;
  title: string;
  required: boolean;
  options: ModifierOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: FoodCategory;
  price: number;
  description: string;
  calories: string;
  badge?: string;
  dietary?: string[];
  image: string;
  rating?: number;
  reviewCount?: number;
  modifierGroups?: ModifierGroup[];
}
