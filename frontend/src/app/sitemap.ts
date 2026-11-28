import { MetadataRoute } from 'next';
import { fetchCourses, fetchBlogs, fetchSitemapData } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://programmerspoint.in';

  const [sitemapData, courses, blogs] = await Promise.all([
    fetchSitemapData(),
    fetchCourses(),
    fetchBlogs(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/courses`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/placements`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/centers`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/corporate-training`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blogs`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  ];

  const courseRoutes: MetadataRoute.Sitemap = (sitemapData?.courses || courses).map((course: any) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: course.updatedAt ? new Date(course.updatedAt) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const cityRoutes: MetadataRoute.Sitemap = (sitemapData?.cities || []).map((city) => ({
    url: `${baseUrl}/${city.slug}`,
    lastModified: city.updatedAt ? new Date(city.updatedAt) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const cityCourseRoutes: MetadataRoute.Sitemap = (sitemapData?.cityCourses || []).map((cc) => ({
    url: `${baseUrl}/${cc.citySlug}/${cc.courseSlug}`,
    lastModified: cc.updatedAt ? new Date(cc.updatedAt) : new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = (sitemapData?.blogs || blogs).map((blog: any) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt ? new Date(blog.updatedAt) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...courseRoutes, ...cityRoutes, ...cityCourseRoutes, ...blogRoutes];
}
