import { UserProfile } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function AccountPage() {
    const { userId } = await auth();
    if (!userId) redirect('/login');

    return (
        <main className="px-8 md:px-16 py-16">
            <p className="text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted mb-8">
                Account
            </p>
            <UserProfile
                appearance={{
                    elements: {
                        card: 'bg-surface shadow-none border border-text-muted/20',
                        headerTitle: 'font-display text-text',
                        headerSubtitle: 'text-text-muted',
                        formFieldLabel: 'text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted',
                        formFieldInput: 'bg-raised border-b border-text-muted/40 rounded-none text-text',
                        formButtonPrimary: 'bg-text text-bg rounded-none hover:bg-accent tracking-[0.08em] uppercase text-[0.75rem] font-medium',
                        navbarButton: 'text-text-muted hover:text-text',
                        navbarButtonActive: 'text-text',
                    },
                }}
            />
        </main>
    );
}
