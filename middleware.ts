import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ALLOWED_HOSTS = ['complyvault.co', 'www.complyvault.co', 'app.complyvault.co']
const EXCLUDED_PATHS = ['/api', '/auth', '/app', '/checkout', '/webhook', '/admin', '/studio', '/_next']

// Regional URLs stay accessible in every location, including to search bots.
// A market change only happens when the visitor explicitly selects it.
const REGIONAL_PAGES = [
    { us: '/', uk: '/uk' },
    { us: '/pricing', uk: '/uk/pricing' },
    { us: '/ria-compliance-software', uk: '/uk/fca-compliance-software' },
]
const SHARED_PAGES = [
    '/ria-compliance-software', '/about', '/contact', '/features',
    '/sample-audit-pack', '/privacy', '/terms',
]

function redirect(request: NextRequest, pathname: string, status: 307 | 308, market?: 'uk' | 'us') {
    const url = request.nextUrl.clone()
    url.pathname = pathname
    if (market) url.searchParams.delete('market')
    const response = NextResponse.redirect(url, status)
    response.headers.set('x-mw-ran', '1')
    if (market) {
        response.cookies.set('cv_market', market, {
            maxAge: 90 * 24 * 60 * 60,
            path: '/',
            sameSite: 'lax',
        })
    }
    return response
}

export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl

    // Domain normalization is handled by Vercel Domains: non-www -> www.
    // SITE_URL, canonical tags, robots and sitemap must use that destination.
    if (pathname === '/wp-admin' || pathname.startsWith('/wp-admin/') ||
        pathname === '/wp-login.php' || pathname === '/wp-login') {
        const response = new NextResponse('Not Found', { status: 404 })
        response.headers.set('x-mw-ran', '1')
        return response
    }

    // Preserve redirect-parameter validation before any marketing redirects.
    if (request.method === 'GET') {
        for (const param of ['redirect', 'next', 'return', 'returnTo', 'redirect_uri']) {
            const value = searchParams.get(param)
            if (!value) continue
            if (value.startsWith('/') && !value.startsWith('//')) continue
            try {
                const target = new URL(value, request.url)
                if (ALLOWED_HOSTS.includes(target.hostname.toLowerCase())) continue
            } catch {
                // Invalid URLs fall through to the same rejection below.
            }
            const response = NextResponse.json({ error: 'Invalid redirect parameter' }, { status: 400 })
            response.headers.set('x-mw-ran', '1')
            return response
        }
    }

    if (request.method === 'GET' && !EXCLUDED_PATHS.some(path => pathname.startsWith(path))) {
        const marketParam = searchParams.get('market')
        const market = marketParam === 'uk' || marketParam === 'us' ? marketParam : undefined

        // Repair old UK-prefixed links without inventing regional pages.
        if (pathname.startsWith('/uk/')) {
            const sharedPath = pathname.slice('/uk'.length).replace(/\/$/, '')
            if (SHARED_PAGES.includes(sharedPath)) {
                return redirect(request, sharedPath, 308, market)
            }
        }

        if (pathname === '/fca-compliance-software') {
            return redirect(request, '/uk/fca-compliance-software', 308, market)
        }

        if (market) {
            const pair = REGIONAL_PAGES.find(page => page.us === pathname || page.uk === pathname)
            return redirect(request, pair ? pair[market] : pathname, 307, market)
        }
    }

    const response = NextResponse.next()
    response.headers.set('x-mw-ran', '1')
    return response
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
    ],
}
