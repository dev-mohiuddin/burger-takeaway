import { MenuItem } from "./menu";

export interface SelectedModifier {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  id: string; // unique item id (itemId + modifiers hash)
  menuItem: MenuItem;
  quantity: number;
  selectedModifiers: SelectedModifier[];
  unitTotal: number;
  itemTotal: number;
  instructions?: string;
}

export type OrderType = "delivery" | "collection";
