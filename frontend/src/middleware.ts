import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip internal, admin, API, and static file routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/uploads') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/downloads') ||
    pathname === '/sitemap.xml' ||
    pathname === '/sitemap-index.xml' ||
    pathname === '/sitemap-courses.xml' ||
    pathname === '/sitemap-cities.xml' ||
    pathname === '/sitemap-city-courses.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/favicon.ico' ||
    /\.[a-zA-Z0-9]{2,5}$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 800);
    const res = await fetch(
      `${API_BASE_URL}/redirects/check?path=${encodeURIComponent(pathname)}`,
      { signal: controller.signal, cache: 'no-store' }
    );
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      if (data?.match) {
        if (Number(data.statusCode) === 410) {
          return new NextResponse(
            '<!DOCTYPE html><html><head><title>410 Gone</title></head><body style="font-family:sans-serif;padding:40px;text-align:center;"><h1>410 — Page Permanently Removed</h1><p>This resource is no longer available.</p><a href="/">Return Home</a></body></html>',
            {
              status: 410,
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            }
          );
        }
        if (data.toPath) {
          const destination = data.toPath.startsWith('http')
            ? data.toPath
            : new URL(data.toPath, request.url);
          return NextResponse.redirect(destination, Number(data.statusCode) === 302 ? 302 : 301);
        }
      }
    }
  } catch {
    // Fail open if redirect service is unreachable
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
