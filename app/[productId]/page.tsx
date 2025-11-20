import { notFound } from "next/navigation";
import { getProduct } from "../product";
import { LikeButton } from "../like-button";

export default async function Page({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = await getProduct(productId);
  if (product == null) {
    notFound();
  }
  return (
    <form>
      <h1>{product.name}</h1>
      <p>{product.price}</p>
      <LikeButton productId={product.id} />
    </form>
  );
}
