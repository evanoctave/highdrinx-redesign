import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getProduct } from '@/lib/products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
    const { items } = (await req.json()) as { items: { slug: string; quantity: number }[] };

    if (!items?.length) {
        return NextResponse.json({ error: 'No items in cart' }, { status: 400 });
    }

    // Prices come from the server, never from the client
    const lineItems = items.flatMap(item => {
        const product = getProduct(item.slug);
        if (!product || !product.inStock) return [];
        return [{
            price_data: {
                currency: 'usd',
                product_data: { name: product.name },
                unit_amount: product.price * 100,
            },
            quantity: Math.max(1, Math.floor(item.quantity)),
        }];
    });

    if (!lineItems.length) {
        return NextResponse.json({ error: 'No valid items' }, { status: 400 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: lineItems,
        success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${siteUrl}/cart`,
    });

    return NextResponse.json({ url: session.url });
}
