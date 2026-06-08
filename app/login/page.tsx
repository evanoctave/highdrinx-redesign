import { SignIn } from '@clerk/nextjs';

export default function LoginPage() {
    return (
        <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-8 py-24">
            <SignIn
                appearance={{
                    elements: {
                        card: 'bg-surface shadow-none border border-text-muted/20',
                        headerTitle: 'font-display text-text',
                        headerSubtitle: 'text-text-muted',
                        formFieldLabel: 'text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-muted',
                        formFieldInput: 'bg-raised border-b border-text-muted/40 rounded-none text-text',
                        formButtonPrimary: 'bg-text text-bg rounded-none hover:bg-accent tracking-[0.08em] uppercase text-[0.75rem] font-medium',
                        footerActionLink: 'text-accent',
                    },
                }}
            />
        </main>
    );
}
