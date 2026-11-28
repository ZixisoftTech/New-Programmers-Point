export const RESERVED_CITY_SLUGS = new Set([
  'admin',
  'courses',
  'course',
  'locations',
  'location',
  'blogs',
  'blog',
  'about',
  'contact',
  'placements',
  'placement',
  'api',
  'centers',
  'center',
  'corporate-training',
  'uploads',
  'images',
  'downloads',
  'sitemap',
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-courses.xml',
  'sitemap-cities.xml',
  'sitemap-city-courses.xml',
  'robots.txt',
  'favicon.ico',
  '_next',
]);

export function normalizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function isReservedCitySlug(slug: string): boolean {
  const normalized = normalizeSlug(slug);
  return RESERVED_CITY_SLUGS.has(normalized);
}
