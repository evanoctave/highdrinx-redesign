'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart';

export default function CartPage() {
    const { items, remove, setQty, total, count } = useCart();

    const bg = (
        <>
            <Image
                src="/images/products/bench_3.jpg"
                alt=""
                fill
                className="object-cover object-center"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/80" />
        </>
    );

    if (items.length === 0) {
        return (
            <main className="relative px-8 md:px-16 py-24 min-h-screen overflow-hidden flex flex-col items-start">
                {bg}
                <h1 className="relative font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-6">
                    Your cart is empty.
                </h1>
                <Link
                    href="/shop"
                    className="relative text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                >
                    Browse the shop →
                </Link>
            </main>
        );
    }

    return (
        <main className="relative px-8 md:px-16 py-16 min-h-screen overflow-hidden">
            {bg}
            <div className="relative max-w-[900px]">
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-12">
                Cart
            </h1>

            <ul className="list-none m-0 p-0 border-t border-text-muted/20">
                {items.map(item => (
                    <li
                        key={item.slug}
                        className="flex items-start justify-between gap-4 md:gap-8 py-6 border-b border-text-muted/20"
                    >
                        <div className="flex-1 min-w-0">
                            <p className="font-display text-[1.375rem] text-text leading-[1.15] mb-1">
                                {item.name}
                            </p>
                            <p className="text-[0.875rem] text-text-muted">
                                ${item.price} each
                            </p>
                        </div>

                        <div className="flex items-center gap-3 md:gap-6 shrink-0">
                            {/* Quantity controls */}
                            <div className="flex items-center gap-2 border border-text-muted/30">
                                <button
                                    onClick={() => setQty(item.slug, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-text transition-colors duration-200"
                                    aria-label={`Decrease ${item.name} quantity`}
                                >
                                    −
                                </button>
                                <span className="w-6 text-center text-base text-text select-none">
                                    {item.quantity}
                                </span>
                                <button
                                    onClick={() => setQty(item.slug, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-text transition-colors duration-200"
                                    aria-label={`Increase ${item.name} quantity`}
                                >
                                    +
                                </button>
                            </div>

                            <p className="text-[1.1rem] font-medium text-accent w-20 text-right tabular-nums">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>

                            <button
                                onClick={() => remove(item.slug)}
                                className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                                aria-label={`Remove ${item.name} from cart`}
                            >
                                Remove
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Totals + checkout */}
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pt-8">
                <div>
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-1">
                        {count} {count === 1 ? 'item' : 'items'}
                    </p>
                    <p className="font-display text-[2rem] text-text tabular-nums">
                        ${total.toFixed(2)}
                    </p>
                </div>

                <CheckoutButton />
            </div>
            </div>
        </main>
    );
}

function CheckoutButton() {
    const { items } = useCart();

    const handleCheckout = async () => {
        const res = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: items.map(i => ({ slug: i.slug, quantity: i.quantity })),
            }),
        });
        if (!res.ok) return;
        const { url } = await res.json();
        if (url) window.location.href = url;
    };

    return (
        <button
            onClick={handleCheckout}
            className="bg-text text-bg text-[0.75rem] font-medium tracking-[0.08em] uppercase px-10 py-[14px] hover:bg-accent hover:text-text transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
        >
            Checkout
        </button>
    );
}
