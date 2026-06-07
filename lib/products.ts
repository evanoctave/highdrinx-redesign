export type Product = {
  slug: string;
  name: string;
  material: string;
  description: string;
  dimensions: string;
  price: number;
  inStock: boolean;
  images: string[]; // relative paths under /public/images/products/
  category: "bench" | "ledge";
};

export const products: Product[] = [
  {
    slug: "walnut-low-bench-01",
    name: "Low Bench No. 1",
    material: "Solid Walnut",
    description:
      "A low, wide bench with clean lines and a hand-oiled finish. Built to sit beside a bed, hold objects, or stand alone as a considered piece in any room.",
    dimensions: '48"W × 14"D × 16"H',
    price: 420,
    inStock: true,
    images: ["/images/products/walnut-low-bench-01.jpg"],
    category: "bench",
  },
  {
    slug: "display-ledge-oak-01",
    name: "Display Ledge No. 1",
    material: "White Oak",
    description:
      "A floating display ledge with a shallow lip and a matte soap finish. Holds books, plants, or objects with quiet authority.",
    dimensions: '36"W × 4"D × 3"H',
    price: 190,
    inStock: true,
    images: ["/images/products/display-ledge-oak-01.jpg"],
    category: "ledge",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}
