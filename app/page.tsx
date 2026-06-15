import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/products';
import Reveal from '@/components/ui/Reveal';

export default function HomePage() {
    const featured = products.slice(0, 2);

    return (
        <main>
            {/* Hero */}
            <section className="relative min-h-[90vh] flex flex-col justify-end px-8 md:px-16 pb-16 md:pb-24 overflow-hidden">
                <Image
                    src="/images/products/bench_3.jpg"
                    alt="Highdrinx eleven Bench outdoors"
                    fill
                    className="object-cover object-center"
                    priority
                    sizes="100vw"
                />
                {/* gradient so text is readable over the photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                <Reveal className="relative max-w-[800px]">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-cream-secondary mb-6" style={{ color: 'oklch(84% 0.015 80)' }}>
                        Raise Your Spirits
                    </p>
                    <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[1.0] tracking-[-0.01em] mb-8" style={{ color: 'oklch(93% 0.012 85)' }}>
                        Benches and ledges built to last.
                    </h1>
                    <Link
                        href="/shop"
                        className="inline-block bg-white text-black text-[0.75rem] font-medium tracking-[0.08em] uppercase px-10 py-[14px] hover:bg-amber-400 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[3px]"
                    >
                        Shop Now
                    </Link>
                </Reveal>
            </section>

            {/* Featured products */}
            <section className="relative px-8 md:px-16 py-24 overflow-hidden">
                <Image
                    src="/images/products/bench_1.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/80" />
                <div className="relative">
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
                            <div className="relative aspect-[4/3] bg-raised overflow-hidden">
                                {product.images[0] && (
                                    <Image
                                        src={product.images[0]}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                )}
                            </div>
                            <div className="px-6 py-5">
                                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-1">
                                    {product.material}
                                </p>
                                <p className="font-display text-[1.375rem] text-text leading-[1.15]">
                                    {product.name}
                                </p>
                                <p className="mt-3 text-[1.1rem] font-medium text-accent">
                                    ${product.price.toLocaleString()} – ${product.priceMax.toLocaleString()}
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
                </div>
            </section>

            {/* Brand statement */}
            <section className="relative px-8 md:px-16 py-24 overflow-hidden">
                <Image
                    src="/images/products/bench_7.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/78" />
                <div className="relative">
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
                </div>
            </section>
        </main>
    );
}
