'use client';

import { useEffect, useRef } from 'react';

type Props = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
};

export default function Reveal({ children, className = '', delay = 0 }: Props) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('in-view');
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (delay > 0) {
            const timer = setTimeout(() => observer.observe(el), delay);
            return () => { clearTimeout(timer); observer.disconnect(); };
        }

        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <div ref={ref} className={`reveal ${className}`}>
            {children}
        </div>
    );
}
