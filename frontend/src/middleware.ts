import { NextRequest, NextResponse } from 'next/server';
import { API_BASE_URL } from '@/lib/config';

interface CachedRedirectRule {
  toPath: string | null;
  statusCode: number;
}

const CACHE_TTL_MS = 60_000;
const INTERNAL_REVALIDATE_SECRET =
  process.env.INTERNAL_REVALIDATE_SECRET || 'pp_internal_revalidate_secret_2026';

let redirectCache: Map<string, CachedRedirectRule> | null = null;
let cacheLoadedAt = 0;

function normalizePath(rawPath: string): string {
  const lower = rawPath.trim().toLowerCase();
  return lower.length > 1 && lower.endsWith('/') ? lower.slice(0, -1) : lower;
}

async function getCachedRedirectMap(): Promise<Map<string, CachedRedirectRule>> {
  const now = Date.now();
  if (redirectCache && now - cacheLoadedAt < CACHE_TTL_MS) {
    return redirectCache;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 800);
    const res = await fetch(`${API_BASE_URL}/redirects/active`, {
      signal: controller.signal,
      cache: 'no-store',
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      const nextMap = new Map<string, CachedRedirectRule>();
      if (Array.isArray(json?.data)) {
        for (const r of json.data) {
          if (r?.fromPath) {
            nextMap.set(normalizePath(String(r.fromPath)), {
              toPath: r.toPath || null,
              statusCode: Number(r.statusCode) || 301,
            });
          }
        }
      }
      redirectCache = nextMap;
      cacheLoadedAt = now;
      return redirectCache;
    }
  } catch {
    // Keep prior cache or empty map on transient backend unavailability
  }

  return redirectCache || new Map();
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow backend to invalidate Edge redirect cache immediately after redirect/slug mutations
  if (pathname === '/_internal/invalidate-redirects' && request.method === 'POST') {
    const secret = request.headers.get('x-internal-secret');
    if (secret !== INTERNAL_REVALIDATE_SECRET) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }
    redirectCache = null;
    cacheLoadedAt = 0;
    return NextResponse.json({ success: true, cleared: true });
  }

  // Skip internal, admin, API, sitemap, and static asset routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/_internal') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/uploads') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/downloads') ||
    pathname === '/sitemap.xml' ||
    pathname === '/sitemap-index.xml' ||
    pathname === '/sitemap-pages.xml' ||
    pathname === '/sitemap-courses.xml' ||
    pathname === '/sitemap-cities.xml' ||
    pathname === '/sitemap-city-courses.xml' ||
    pathname === '/sitemap-blogs.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/favicon.ico' ||
    /\.[a-zA-Z0-9]{2,5}$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const normalized = normalizePath(pathname);
  const rules = await getCachedRedirectMap();
  const match = rules.get(normalized);

  if (match) {
    // Non-blocking hit counter update only when an active rule actually matches
    fetch(`${API_BASE_URL}/redirects/check?path=${encodeURIComponent(normalized)}`, {
      cache: 'no-store',
    }).catch(() => {});

    if (match.statusCode === 410) {
      return new NextResponse(
        '<!DOCTYPE html><html><head><title>410 Gone</title></head><body style="font-family:sans-serif;padding:40px;text-align:center;"><h1>410 — Page Permanently Removed</h1><p>This resource is no longer available.</p><a href="/">Return Home</a></body></html>',
        {
          status: 410,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        }
      );
    }

    if (match.toPath) {
      const destination = match.toPath.startsWith('http')
        ? match.toPath
        : new URL(match.toPath, request.url);
      return NextResponse.redirect(destination, match.statusCode === 302 ? 302 : 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
