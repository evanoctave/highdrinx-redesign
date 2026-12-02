import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Created on first request, not at import, so `next build` works without the key.
let resend: Resend | null = null;
function getResend(): Resend | null {
    const key = process.env.RESEND_API_KEY;
    if (!key) return null;
    resend ??= new Resend(key);
    return resend;
}

const field = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: NextRequest) {
    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    // Silently drop bot submissions
    if (body.honeypot) {
        return NextResponse.json({ success: true });
    }

    // Single-line fields can't carry newlines into the email subject/headers.
    const name = field(body.name, 100).replace(/[\r\n]+/g, ' ');
    const email = field(body.email, 254);
    const message = field(body.message, 5000);

    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
        return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const to = process.env.CONTACT_EMAIL_TO;
    const client = getResend();
    if (!to || !client) {
        return NextResponse.json({ error: 'Contact email not configured' }, { status: 503 });
    }

    const { error } = await client.emails.send({
        from: 'Highdrinx Contact <contact@highdrinx.com>',
        to,
        replyTo: email,
        subject: `New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
    if (error) {
        console.error('resend failed', error);
        return NextResponse.json({ error: 'Could not send message' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
}
