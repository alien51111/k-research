import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware to add performance-enhancing headers for media assets
 * 
 * This extends the caching on Payload CMS media files from the default 1 minute
 * to longer periods to improve repeat visit performance and reduce LCP.
 */
export function middleware(request: NextRequest) {
    const response = NextResponse.next();
    const pathname = request.nextUrl.pathname;

    // Add long-term caching for media files from Payload CMS
    if (pathname.startsWith('/api/media/')) {
        // Cache media files for 1 year with immutable flag
        response.headers.set(
            'Cache-Control',
            'public, max-age=31536000, immutable'
        );
    }

    // Add caching for optimized images from Next.js
    if (pathname.startsWith('/_next/image')) {
        // These are already handled by Next.js, but ensure long TTL
        response.headers.set(
            'Cache-Control',
            'public, max-age=31536000, immutable'
        );
    }

    return response;
}

// Only run middleware on specific paths for performance
export const config = {
    matcher: [
        '/api/media/:path*',
        '/_next/image',
    ],
};
