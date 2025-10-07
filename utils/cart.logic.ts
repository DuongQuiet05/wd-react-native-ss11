import type { CartItem } from "@/CartContext";

export const calcTotal = (items: CartItem[]) =>
  items.reduce((sum, it) => sum + it.price * it.quantity, 0);

export const calcCount = (items: CartItem[]) =>
  items.reduce((sum, it) => sum + it.quantity, 0);
