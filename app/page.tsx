import Link from 'next/link';
import { products } from '@/lib/products';
import Reveal from '@/components/ui/Reveal';

export default function HomePage() {
    const featured = products.slice(0, 2);

    return (
        <main>
            {/* Hero */}
            <section className="min-h-[90vh] flex flex-col justify-end px-8 md:px-16 pb-16 md:pb-24 bg-bg">
                <Reveal className="max-w-[800px]">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-6">
                        Handcrafted in small runs
                    </p>
                    <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[1.0] tracking-[-0.01em] text-text mb-8">
                        Benches and ledges built to last.
                    </h1>
                    <Link
                        href="/shop"
                        className="inline-block bg-text text-bg text-[0.75rem] font-medium tracking-[0.08em] uppercase px-10 py-[14px] hover:bg-accent hover:text-text transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                    >
                        Shop Now
                    </Link>
                </Reveal>
            </section>

            {/* Featured products */}
            <section className="px-8 md:px-16 py-24 bg-bg">
                <Reveal>
                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-12">
                    Featured
                </p>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {featured.map((product, i) => (
                        <Reveal key={product.slug} delay={i * 120}>
                        <Link
                            href={`/shop/${product.slug}`}
                            className="group block bg-surface hover:bg-raised transition-colors duration-200"
                        >
                            <div className="aspect-[4/3] bg-raised" />
                            <div className="px-6 py-5">
                                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-1">
                                    {product.material}
                                </p>
                                <p className="font-display text-[1.375rem] text-text leading-[1.15]">
                                    {product.name}
                                </p>
                                <p className="mt-3 text-[1.1rem] font-medium text-accent">
                                    ${product.price}
                                </p>
                            </div>
                        </Link>
                        </Reveal>
                    ))}
                </div>
                <div className="mt-12">
                    <Link
                        href="/shop"
                        className="inline-block border border-text-muted/40 text-text text-[0.75rem] font-medium tracking-[0.08em] uppercase px-10 py-[14px] hover:border-accent hover:text-accent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                    >
                        View All
                    </Link>
                </div>
            </section>

            {/* Brand statement */}
            <section className="px-8 md:px-16 py-24 bg-surface">
                <Reveal>
                <div className="max-w-[640px]">
                    <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-8">
                        Every piece is built once, built right.
                    </h2>
                    <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-8">
                        Highdrinx makes benches and ledges in small runs, by hand.
                        No shortcuts on joinery. No fast finish. Every surface is oiled
                        or soaped by hand before it ships. The wood is the design.
                    </p>
                    <Link
                        href="/about"
                        className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                    >
                        About the maker →
                    </Link>
                </div>
                </Reveal>
            </section>
        </main>
    );
}
