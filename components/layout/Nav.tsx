'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth, UserButton, SignInButton } from '@clerk/nextjs';
import { useCart } from '@/lib/cart';

const links = [
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Nav() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const { count } = useCart();
    const { isSignedIn } = useAuth();

    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-surface">
            <div className="flex items-center justify-between px-8 h-16">

                <Link href="/" className="font-display text-[1.1rem] text-text">
                    Highdrinx
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <ul className="flex items-center gap-6 list-none m-0 p-0">
                        {links.map(link => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={[
                                        'text-[0.75rem] font-medium tracking-[0.08em] uppercase transition-colors duration-200',
                                        pathname === link.href
                                            ? 'text-text underline decoration-accent decoration-2 underline-offset-4'
                                            : 'text-text-muted hover:text-text'
                                    ].join(' ')}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {isSignedIn ? (
                        <UserButton
                            appearance={{
                                elements: {
                                    avatarBox: 'w-7 h-7',
                                    userButtonPopoverCard: 'bg-surface border border-text-muted/20',
                                },
                            }}
                        />
                    ) : (
                        <SignInButton mode="redirect">
                            <button className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200">
                                Sign In
                            </button>
                        </SignInButton>
                    )}

                    <Link
                        href="/cart"
                        aria-label={count > 0 ? `Cart — ${count} item${count !== 1 ? 's' : ''}` : 'Cart'}
                        className="relative text-text-muted hover:text-text transition-colors duration-200"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                            <line x1="3" y1="6" x2="21" y2="6"/>
                            <path d="M16 10a4 4 0 0 1-8 0"/>
                        </svg>
                        {count > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-accent text-bg text-[0.6rem] font-medium flex items-center justify-center">
                                {count}
                            </span>
                        )}
                    </Link>
                </div>

                <button
                    className="md:hidden text-text-muted hover:text-text transition-colors duration-200"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >
                    {open ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="6" x2="21" y2="6"/>
                            <line x1="3" y1="12" x2="21" y2="12"/>
                            <line x1="3" y1="18" x2="21" y2="18"/>
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile drawer — slides in from left */}
            <div
                className={[
                    'md:hidden fixed inset-y-0 left-0 w-72 bg-surface z-40',
                    'flex flex-col pt-20 px-8',
                    'transition-transform duration-[280ms]',
                    open ? 'translate-x-0' : '-translate-x-full'
                ].join(' ')}
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                aria-hidden={!open}
            >
                <ul className="flex flex-col gap-6 list-none m-0 p-0">
                    {links.map(link => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className={[
                                    'font-display text-[1.75rem] transition-colors duration-200',
                                    pathname === link.href
                                        ? 'text-accent'
                                        : 'text-text hover:text-accent'
                                ].join(' ')}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link
                    href="/cart"
                    onClick={() => setOpen(false)}
                    className="mt-10 text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                >
                    Cart{count > 0 ? ` (${count})` : ''}
                </Link>
            </div>

            {/* Overlay behind drawer */}
            {open && (
                <div
                    className="md:hidden fixed inset-0 z-30 bg-black/50"
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                />
            )}
        </nav>
    );
}
