import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <main>
            {/* Maker intro */}
            <section className="relative px-8 md:px-16 py-24 overflow-hidden">
                <Image
                    src="/images/products/bench_6.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/78" />
                <div className="relative max-w-[800px]">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                        The Maker
                    </p>
                    <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-8">
                        Built by hand, in small runs.
                    </h1>
                    <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-6">
                        Highdrinx makes benches and display ledges from solid redwood.
                        Every piece is cut, joined, and finished by hand in a single workshop.
                        No production line. No outsourced finishing. The wood is selected for
                        figure and character, not uniformity.
                    </p>
                    <p className="text-base leading-[1.65] text-text-muted max-w-[68ch]">
                        Pieces are built to order. Lead time is five to seven business days,
                        depending on the queue. If you need something sooner, get in touch —
                        sometimes the timing works out.
                    </p>
                </div>
            </section>

            {/* Materials */}
            <section className="relative px-8 md:px-16 py-24 overflow-hidden">
                <Image
                    src="/images/products/bench_2.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/80" />
                <div className="relative">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-12">
                        Materials
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[800px]">
                        <div>
                            <h2 className="font-display text-[1.375rem] text-text leading-[1.15] mb-4">
                                Primary Wood
                            </h2>
                            <p className="text-base leading-[1.65] text-text-muted">
                                [Your primary wood species here — origin, grade, and finish method. Describe how it weathers and ages.]
                            </p>
                        </div>
                        <div>
                            <h2 className="font-display text-[1.375rem] text-text leading-[1.15] mb-4">
                                Secondary Wood
                            </h2>
                            <p className="text-base leading-[1.65] text-text-muted">
                                [Your secondary wood species here — origin, cut type, and finish method. Describe the look and feel.]
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="relative px-8 md:px-16 py-24 overflow-hidden">
                <Image
                    src="/images/products/bench_5.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/78" />
                <div className="relative max-w-[640px]">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                        Process
                    </p>
                    <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-6">
                        Each bench or ledge starts with rough-sawn lumber, milled flat and
                        thicknessed in-house. Joints are mortise-and-tenon or bread-loaf
                        tenon — no pocket screws, no biscuits. Everything is fit by hand
                        before any glue is applied.
                    </p>
                    <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-12">
                        Final sanding is done by hand to 220 grit. The first coat of oil is
                        wiped and buffed in, then left to cure for 24 hours before a second
                        coat. It ships when the finish is right, not when the calendar says.
                    </p>
                    <Link
                        href="/contact"
                        className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                    >
                        Get in touch →
                    </Link>
                </div>
            </section>
        </main>
    );
}
