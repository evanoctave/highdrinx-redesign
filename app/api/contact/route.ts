import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
    const { name, email, message, honeypot } = await req.json();

    // Silently drop bot submissions
    if (honeypot) {
        return NextResponse.json({ success: true });
    }

    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const to = process.env.CONTACT_EMAIL_TO;
    if (!to) {
        return NextResponse.json({ error: 'Contact email not configured' }, { status: 500 });
    }

    await resend.emails.send({
        from: 'Highdrinx Contact <contact@highdrinx.com>',
        to,
        replyTo: email,
        subject: `New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ success: true });
}
