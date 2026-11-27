/**
 * Standard URL slug generator for Programmers Point CMS
 * Converts any title or string into a clean, SEO-friendly URL slug.
 */
export const slugify = (text: string): string => {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')     // Remove all non-word chars (except spaces and dashes)
    .replace(/[\s_-]+/g, '-')     // Replace spaces, underscores, multiple dashes with single dash
    .replace(/^-+|-+$/g, '');     // Trim dashes from start and end
};
