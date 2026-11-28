import { MetadataRoute } from 'next';
import { fetchCourses, fetchBlogs, fetchSitemapData } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [sitemapData, courses, blogs] = await Promise.all([
    fetchSitemapData(),
    fetchCourses(),
    fetchBlogs(),
  ]);

  const staticUpdated = sitemapData?.meta?.generatedAt
    ? new Date(sitemapData.meta.generatedAt)
    : new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: staticUpdated, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/courses`, lastModified: staticUpdated, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/placements`, lastModified: staticUpdated, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/centers`, lastModified: staticUpdated, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: staticUpdated, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: staticUpdated, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/corporate-training`, lastModified: staticUpdated, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/blogs`, lastModified: staticUpdated, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const courseRoutes: MetadataRoute.Sitemap = (sitemapData?.courses || courses).map((course: any) => ({
    url: `${SITE_URL}/courses/${course.slug}`,
    lastModified: course.updatedAt ? new Date(course.updatedAt) : staticUpdated,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const cityRoutes: MetadataRoute.Sitemap = (sitemapData?.cities || []).map((city) => ({
    url: `${SITE_URL}/${city.slug}`,
    lastModified: city.updatedAt ? new Date(city.updatedAt) : staticUpdated,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const cityCourseRoutes: MetadataRoute.Sitemap = (sitemapData?.cityCourses || []).map((cc) => ({
    url: `${SITE_URL}/${cc.citySlug}/${cc.courseSlug}`,
    lastModified: cc.updatedAt ? new Date(cc.updatedAt) : staticUpdated,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = (sitemapData?.blogs || blogs).map((blog: any) => ({
    url: `${SITE_URL}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt ? new Date(blog.updatedAt) : staticUpdated,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  const seenUrls = new Set<string>();
  const combined = [
    ...staticRoutes,
    ...courseRoutes,
    ...cityRoutes,
    ...cityCourseRoutes,
    ...blogRoutes,
  ].filter((entry) => {
    if (seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });

  return combined;
}
