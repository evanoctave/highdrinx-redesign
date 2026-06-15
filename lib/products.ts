export type Product = {
  slug: string;
  name: string;
  material: string;
  description: string;
  productInfo: string;
  dimensions: string[];
  details: string;
  price: number;
  priceMax: number;
  inStock: boolean;
  images: string[]; // relative paths under /public/images/products/
  category: "bench" | "ledge";
};

export const products: Product[] = [
  {
    slug: "seven-bench",
    name: "seven BENCH",
    material: "Solid Redwood",
    description:
      "The Highdrinx seven Bench can support up to 3 people or 700lbs of stationary weight. It possess compact versatility with bold discernment. The craftmanship can be experienced in the solidity of every component.",
    productInfo:
      "The seven Bench was created backless to accommodate versatile positioning & multiple seating arrangements. Each column base has adjustable shelving to help manage the height of items you choose to display. Sturdy, waterproof supports keep each column base away from excess moisture that could unnaturally weaken surfaces.",
    dimensions: [
      "7'5\" long at the crowns of the column bases",
      "Each column base measures 36\"X30\"W",
      "Column bases have 19\" square openings",
      "20\"H seating surface",
    ],
    details:
      "The seven Bench is crafted with solid redwood. Each piece is fastened with weather-resistant components to endure outdoor conditions.",
    price: 500,
    priceMax: 585,
    inStock: true,
    images: [
      "/images/products/bench_2.jpg",
      "/images/products/bench_5.jpg",
    ],
    category: "bench",
  },
  {
    slug: "eleven-bench",
    name: "eleven BENCH",
    material: "Solid Redwood",
    description:
      "The Highdrinx eleven Bench can support up to 5 people. They are bold, standalone pieces with elegant versatility. The craftmanship can be seen in every component.",
    productInfo:
      "The eleven Bench is created backless to accommodate versatile positioning & multiple seating arrangements. Each column base has adjustable shelving to help manage the height of items you choose to display. Waterproof supports keep the bases of this solid redwood bench away from moisture that could unnaturally weaken surfaces.",
    dimensions: [
      "11'6\" long at the crowns of each column base",
      "Column bases are 36\"X30\" with 19\" square openings",
      "20\" seat height",
    ],
    details:
      "The eleven Bench is crafted with solid redwood and can support 950lbs of stationary weight. Adjustable two-position shelves are included. Each piece is fastened with weather-resistant components that have been tested to endure outdoor conditions.",
    price: 685,
    priceMax: 765,
    inStock: true,
    images: [
      "/images/products/bench_1.jpg",
      "/images/products/bench_3.jpg",
      "/images/products/bench_4.jpg",
      "/images/products/bench_6.jpg",
      "/images/products/bench_7.jpg",
    ],
    category: "bench",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}
