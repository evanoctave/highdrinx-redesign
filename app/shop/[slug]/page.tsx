import Image from 'next/image';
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

    const mainImage = product.images[0];
    const thumbs = product.images.slice(1);

    return (
        <main className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
            {/* Image column */}
            <div className="md:w-[58%] flex flex-col">
                <div className="relative aspect-[4/3] md:aspect-auto md:flex-1">
                    <Image
                        src={mainImage}
                        alt={product.name}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, 58vw"
                    />
                </div>
                {thumbs.length > 0 && (
                    <div className="flex gap-2 p-4 bg-surface overflow-x-auto">
                        {thumbs.map((img, i) => (
                            <div key={i} className="relative w-24 h-16 flex-shrink-0">
                                <Image
                                    src={img}
                                    alt={`${product.name} view ${i + 2}`}
                                    fill
                                    className="object-cover"
                                    sizes="96px"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Info column */}
            <div className="md:w-[38%] md:ml-auto px-8 md:px-12 py-12 md:sticky md:top-16 md:self-start md:max-h-[calc(100vh-4rem)] md:overflow-y-auto">
                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-3">
                    {product.material}
                </p>
                <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-4">
                    {product.name}
                </h1>
                <p className="text-[1.375rem] font-medium text-accent mb-6">
                    ${product.price.toLocaleString()} – ${product.priceMax.toLocaleString()}
                </p>
                <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-8">
                    {product.description}
                </p>

                <AddToCart
                    slug={product.slug}
                    name={product.name}
                    price={product.price}
                    inStock={product.inStock}
                />

                <div className="mt-12 space-y-8 border-t border-raised pt-8">
                    <div>
                        <h2 className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text mb-3">
                            Product Information
                        </h2>
                        <p className="text-sm leading-[1.65] text-text-muted">
                            {product.productInfo}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text mb-3">
                            Dimensions
                        </h2>
                        <ul className="space-y-1">
                            {product.dimensions.map((d, i) => (
                                <li key={i} className="text-sm leading-[1.65] text-text-muted">
                                    • {d}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text mb-3">
                            Product Details
                        </h2>
                        <p className="text-sm leading-[1.65] text-text-muted">
                            {product.details}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
