import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getProduct } from '@/lib/products';

const MAX_QUANTITY = 99;

// Created on first request, not at import, so `next build` works without the secret
// and a missing key returns a clear error instead of crashing the route.
let stripe: Stripe | null = null;
function getStripe(): Stripe | null {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return null;
    stripe ??= new Stripe(key);
    return stripe;
}

export async function POST(req: NextRequest) {
    const client = getStripe();
    if (!client) {
        return NextResponse.json({ error: 'Checkout is not configured' }, { status: 503 });
    }

    let items: unknown;
    try {
        ({ items } = (await req.json()) as { items?: unknown });
    } catch {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    if (!Array.isArray(items) || !items.length) {
        return NextResponse.json({ error: 'No items in cart' }, { status: 400 });
    }

    // Prices come from the server, never from the client
    const lineItems = items.flatMap((item: unknown) => {
        const { slug, quantity } = (item ?? {}) as { slug?: unknown; quantity?: unknown };
        if (typeof slug !== 'string') return [];
        const product = getProduct(slug);
        if (!product || !product.inStock) return [];
        const qty = Number.isFinite(quantity) ? Math.floor(quantity as number) : 1;
        return [{
            price_data: {
                currency: 'usd',
                product_data: { name: product.name },
                unit_amount: product.price * 100,
            },
            quantity: Math.min(MAX_QUANTITY, Math.max(1, qty)),
        }];
    });

    if (!lineItems.length) {
        return NextResponse.json({ error: 'No valid items' }, { status: 400 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

    try {
        const session = await client.checkout.sessions.create({
            mode: 'payment',
            line_items: lineItems,
            success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${siteUrl}/cart`,
        });
        return NextResponse.json({ url: session.url });
    } catch (err) {
        console.error('stripe checkout failed', err);
        return NextResponse.json({ error: 'Could not start checkout' }, { status: 502 });
    }
}
