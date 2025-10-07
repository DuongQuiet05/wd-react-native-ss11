import type { Product } from "../data/products.data";

export const getProductById = (arr: Product[], id: number) =>
  arr.find((p) => p.id === id);

export const onAddPressed = (
  addToCart: (p: Product) => void,
  product: Product
) => {
  addToCart(product);
};
