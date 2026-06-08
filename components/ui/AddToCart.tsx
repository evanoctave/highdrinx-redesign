'use client';

import { useCart } from '@/lib/cart';

type Props = {
    slug: string;
    name: string;
    price: number;
    inStock: boolean;
};

export default function AddToCart({ slug, name, price, inStock }: Props) {
    const { add } = useCart();

    if (!inStock) {
        return (
            <p className="w-full py-[14px] text-center text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted border border-text-muted/30">
                Sold Out
            </p>
        );
    }

    return (
        <button
            onClick={() => add({ slug, name, price })}
            className="w-full bg-text text-bg text-[0.75rem] font-medium tracking-[0.08em] uppercase py-[14px] hover:bg-accent hover:text-text transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
        >
            Add to Cart
        </button>
    );
}
