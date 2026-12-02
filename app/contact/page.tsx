'use client';

import { useState } from 'react';
import Image from 'next/image';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactPage() {
    const [status, setStatus] = useState<Status>('idle');
    const [form, setForm] = useState({ name: '', email: '', message: '', honeypot: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error();
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    const field = (key: keyof typeof form) => ({
        value: form[key],
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm(f => ({ ...f, [key]: e.target.value })),
    });

    const inputClass =
        'bg-raised border-b border-text-muted/40 focus:border-b-2 focus:border-accent outline-none py-3 text-text text-base placeholder:text-text-muted/40 transition-colors duration-200';

    const bg = (
        <>
            <Image
                src="/images/products/bench_1.jpg"
                alt=""
                fill
                className="object-cover object-center"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/80" />
        </>
    );

    if (status === 'sent') {
        return (
            <main className="relative px-8 md:px-16 py-24 min-h-screen overflow-hidden">
                {bg}
                <div className="relative max-w-[640px]">
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                        Contact
                    </p>
                    <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-6">
                        Message sent.
                    </h1>
                    <p className="text-base leading-[1.65] text-text-muted">
                        We&apos;ll be in touch within a couple of days.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="relative px-8 md:px-16 py-24 min-h-screen overflow-hidden">
            {bg}
            <div className="relative max-w-[640px]">
            <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                Contact
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-text mb-4">
                Get in touch.
            </h1>
            <p className="text-base leading-[1.65] text-text-muted max-w-[68ch] mb-12">
                Questions about a piece, lead times, or custom work? Use the form below.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Honeypot — hidden from real users, bots fill it in */}
                <input
                    type="text"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                    {...field('honeypot')}
                />

                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted">
                        Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className={inputClass}
                        {...field('name')}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className={inputClass}
                        {...field('email')}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted">
                        Message
                    </label>
                    <textarea
                        id="message"
                        required
                        rows={5}
                        placeholder="What's on your mind?"
                        className={`${inputClass} resize-none`}
                        {...field('message')}
                    />
                </div>

                {status === 'error' && (
                    <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-error">
                        Something went wrong. Please try again.
                    </p>
                )}

                <div>
                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="bg-text text-bg text-[0.75rem] font-medium tracking-[0.08em] uppercase px-10 py-[14px] hover:bg-accent hover:text-text transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {status === 'sending' ? 'Sending…' : 'Send Message'}
                    </button>
                </div>
            </form>
            </div>
        </main>
    );
}
