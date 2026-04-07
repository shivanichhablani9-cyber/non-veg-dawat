export type MenuCategory = "chicken" | "fish" | "egg" | "mutton" | "roti";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  isSignature?: boolean;
}

export interface MenuSection {
  id: MenuCategory;
  label: string;
  emoji: string;
  items: MenuItem[];
}
