import { cacheTag, updateTag } from "next/cache";

interface Product {
  id: string;
  name: string;
  price: number;
  liked: boolean;
}

const products =
  globalThis.products ??
  new Map<string, Product>([
    ["1", { id: "1", name: "Product 1", price: 100, liked: false }],
    ["2", { id: "2", name: "Product 2", price: 200, liked: false }],
    ["3", { id: "3", name: "Product 3", price: 300, liked: false }],
  ]);
globalThis.products = products;

export async function getProduct(id: string) {
  "use cache";
  cacheTag(`product:${id}`);
  return products.get(id);
}

export async function toggleProductLike(id: string) {
  const product = products.get(id);
  if (product) {
    product.liked = !product.liked;
  }
  updateTag("products");
  updateTag(`product:${id}`);
}

export async function getProducts() {
  "use cache";
  cacheTag("products");
  return Promise.all(Array.from(products.keys()).map((id) => getProduct(id)!));
}
