import Link from 'next/link';

export default function CheckoutSuccessPage() {
    return (
        <main className="px-8 md:px-16 py-24 max-w-[640px]">
            <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                Order Confirmed
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-6">
                Thank you.
            </h1>
            <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-8">
                Your order is confirmed. You&apos;ll receive a confirmation email shortly.
                Lead time is three to four weeks — we&apos;ll be in touch as your piece
                nears completion.
            </p>
            <Link
                href="/shop"
                className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
            >
                Back to shop →
            </Link>
        </main>
    );
}
