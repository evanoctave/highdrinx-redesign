import Link from 'next/link';
import { products, type Product } from '@/lib/products';

export default function ShopPage() {
    const benches = products.filter(p => p.category === 'bench');
    const ledges = products.filter(p => p.category === 'ledge');

    return (
        <main className="px-8 md:px-16 py-16">
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-2">
                Shop
            </h1>
            <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-16">
                Handcrafted in solid walnut and white oak. Each piece is built to order.
            </p>

            {benches.length > 0 && (
                <section className="mb-16">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                        Benches
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benches.map(p => <ProductCard key={p.slug} product={p} />)}
                    </div>
                </section>
            )}

            {ledges.length > 0 && (
                <section>
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                        Ledges
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ledges.map(p => <ProductCard key={p.slug} product={p} />)}
                    </div>
                </section>
            )}
        </main>
    );
}

function ProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={`/shop/${product.slug}`}
            className="group block bg-surface hover:bg-raised transition-colors duration-200"
        >
            <div className="aspect-[4/3] bg-raised" />
            <div className="px-5 py-4">
                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-1">
                    {product.material}
                </p>
                <p className="font-display text-[1.375rem] text-text leading-[1.15]">
                    {product.name}
                </p>
                <p className="mt-2 text-[0.875rem] text-text-muted leading-[1.65] line-clamp-2">
                    {product.description}
                </p>
                <div className="mt-3 flex items-center gap-3">
                    <p className="text-[1.1rem] font-medium text-accent">
                        ${product.price}
                    </p>
                    {!product.inStock && (
                        <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted">
                            Sold Out
                        </p>
                    )}
                </div>
            </div>
        </Link>
    );
}
