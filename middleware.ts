/* import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher(['/account(.*)']);

export default clerkMiddleware(async (auth, req) => {
    if (isProtectedRoute(req)) {
        await auth.protect();
    }
});

export const config = {
    matcher: [
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jte?|ttf|woff2?|ico|gif|svg|png|jpg|jpeg|webp|avif|pdf)).*)',
        '/(api|trpc)(.*)',
    ],
};
*/
import { NextResponse } from 'next/server';

export default function middleware() {
    return NextResponse.next();
}