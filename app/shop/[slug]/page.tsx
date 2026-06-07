import { getProduct, products } from "@/lib/products";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main>
      <h1>{product.name}</h1>
      {/* TODO: image/info split layout */}
      <p>{product.description}</p>
      <p>{product.price}</p>
    </main>
  );
}
