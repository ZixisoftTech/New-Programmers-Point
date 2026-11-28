import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: [
      'https://programmerspoint.in/sitemap.xml',
      'https://programmerspoint.in/sitemap-index.xml',
    ],
  };
}
