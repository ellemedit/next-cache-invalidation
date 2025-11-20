import Link from "next/link";
import { getProducts } from "./product";
import { LikeButton } from "./like-button";

export default async function Page() {
  const products = await getProducts();
  return (
    <div className="p-4 grid gap-4">
      {products.map((product) => (
        <form key={product.id} className="flex gap-1">
          <Link href={`/${product.id}`}>{product.name}</Link>
          <span>{product.price}</span>
          <LikeButton productId={product.id} />
        </form>
      ))}
    </div>
  );
}
