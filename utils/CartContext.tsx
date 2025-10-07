import type { Product } from "@/data/products.data";
import { STORAGE_KEYS, loadJSON, saveJSON } from "@/storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type CartItem = Product & { quantity: number };

type CartCtx = {
  cartItems: CartItem[];
  addToCart: (p: Product) => void;
  updateQuantity: (id: number, amount: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Hydrate at start
  useEffect(() => {
    loadJSON<CartItem[]>(STORAGE_KEYS.CART, []).then(setCartItems);
  }, []);

  // Persist on change
  useEffect(() => {
    saveJSON(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) {
        return prev.map((x) =>
          x.id === product.id ? { ...x, quantity: x.quantity + 1 } : x
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, amount: number) => {
    setCartItems((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, quantity: x.quantity + amount } : x))
        .filter((x) => x.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider />");
  return ctx;
}
