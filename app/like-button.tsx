import { getProduct, toggleProductLike } from "./product";

export async function LikeButton({ productId }: { productId: string }) {
  const product = await getProduct(productId);
  if (product == null) {
    return null;
  }
  return (
    <button
      formAction={async () => {
        "use server";
        await toggleProductLike(productId);
      }}
    >
      {product.liked ? "Unlike" : "Like"}
    </button>
  );
}
