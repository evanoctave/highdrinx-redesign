import Link from 'next/link';

const footerLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/cart', label: 'Cart' },
];

export default function Footer() {
    return (
        <footer className="bg-surface">
            <div className="max-w-[1200px] mx-auto px-8 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <Link href="/" className="font-display text-[1.1rem] text-text">
                    Highdrinx
                </Link>

                <nav aria-label="Footer navigation">
                    <ul className="flex flex-wrap gap-6 list-none m-0 p-0">
                        {footerLinks.map(link => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted hover:text-text transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted">
                    © {new Date().getFullYear()} Highdrinx
                </p>
            </div>
        </footer>
    );
}
