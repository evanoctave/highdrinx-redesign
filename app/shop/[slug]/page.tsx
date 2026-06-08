import { getProduct, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import AddToCart from '@/components/ui/AddToCart';

export function generateStaticParams() {
    return products.map(p => ({ slug: p.slug }));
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
        <main className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
            {/* Image column — placeholder until real photography */}
            <div className="md:w-[58%] bg-raised aspect-[4/3] md:aspect-auto md:min-h-full" />

            {/* Info column */}
            <div className="md:w-[38%] md:ml-auto px-8 md:px-12 py-12 md:sticky md:top-16 md:self-start">
                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-3">
                    {product.material}
                </p>
                <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-4">
                    {product.name}
                </h1>
                <p className="text-[1.375rem] font-medium text-accent mb-6">
                    ${product.price}
                </p>
                <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-3">
                    {product.description}
                </p>
                <p className="text-[0.875rem] text-text-muted mb-8">
                    {product.dimensions}
                </p>
                <AddToCart
                    slug={product.slug}
                    name={product.name}
                    price={product.price}
                    inStock={product.inStock}
                />
            </div>
        </main>
    );
}
