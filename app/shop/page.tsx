import { products } from "@/lib/products";

export default function ShopPage() {
  return (
    <main>
      <h1>Shop</h1>
      {/* TODO: product grid */}
      <pre>{JSON.stringify(products.map((p) => p.name), null, 2)}</pre>
    </main>
  );
}
