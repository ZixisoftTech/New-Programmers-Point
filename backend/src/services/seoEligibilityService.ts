import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { User } from '../models/User.js';

export type IndexingState = 'draft' | 'published_index' | 'published_noindex' | 'archived';
export type PreviewResourceType = 'course' | 'city' | 'course_city';

export interface PreviewTokenPayload {
  purpose: 'preview';
  resourceType: PreviewResourceType;
  resourceId: string;
  courseId?: string;
  cityId?: string;
}

export interface SeoEligibilityResult {
  canPublish: boolean;
  canIndex: boolean;
  isPubliclyVisible: boolean;
  includeInSitemap: boolean;
  includeInInternalLinks: boolean;
  publishBlockers: string[];
  indexBlockers: string[];
  warnings: string[];
  effectiveIndexingState: IndexingState;
  robots: string;
  canonicalUrl: string;
  completenessScore: number;
}

export const RESERVED_CITY_SLUGS = new Set([
  'admin',
  'courses',
  'locations',
  'api',
  'assets',
  'uploads',
  'blogs',
  'placements',
  'corporate-training',
  'privacy-policy',
  'terms-and-conditions',
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-pages.xml',
  'sitemap-courses.xml',
  'sitemap-cities.xml',
  'sitemap-city-courses.xml',
  'sitemap-blogs.xml',
  'robots.txt',
  'favicon.ico',
  '_next',
  '_internal',
]);

export function getCanonicalSiteUrl(override?: string): string {
  const raw = (override || ENV.SITE_URL || 'https://programmerspoint.in').trim();
  return raw.replace(/\/+$/, '');
}

export function signPreviewToken(params: {
  resourceType: PreviewResourceType;
  resourceId: string;
  courseId?: string;
  cityId?: string;
}): string {
  const payload: PreviewTokenPayload = {
    purpose: 'preview',
    resourceType: params.resourceType,
    resourceId: String(params.resourceId),
    ...(params.courseId ? { courseId: String(params.courseId) } : {}),
    ...(params.cityId ? { cityId: String(params.cityId) } : {}),
  };
  return jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: '2h' });
}

export function verifyPreviewToken(
  token: unknown,
  expected: { resourceType: PreviewResourceType; resourceId: string }
): boolean {
  if (!token || typeof token !== 'string' || !expected.resourceId) {
    return false;
  }
  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET) as Partial<PreviewTokenPayload> & {
      type?: string;
      courseId?: string;
    };
    return (
      decoded.purpose === 'preview' &&
      decoded.resourceType === expected.resourceType &&
      String(decoded.resourceId) === String(expected.resourceId)
    );
  } catch {
    return false;
  }
}

export async function verifyAdminBearer(authHeader?: string): Promise<boolean> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const bearer = authHeader.split(' ')[1];
  if (!bearer) return false;
  try {
    const decoded = jwt.verify(bearer, ENV.JWT_SECRET) as {
      id?: string;
      role?: string;
      purpose?: string;
      type?: string;
    };
    if (!decoded?.id || decoded.purpose === 'preview' || decoded.type === 'course_preview') {
      return false;
    }
    const user = await User.findById(decoded.id).select('role status').lean();
    return Boolean(user && user.status === 'active' && user.role === 'admin');
  } catch {
    return false;
  }
}

function hasGenuineCentreData(centre: any): boolean {
  if (!centre || centre.status !== 'active') return false;
  const name = String(centre.name || '').trim();
  const address = String(centre.addressLine || '').trim();
  if (!name || !address) return false;
  // Guard against placeholder/fabricated values
  const placeholderPattern = /^(tbd|todo|placeholder|dummy|fake|n\/a|na|test address)$/i;
  if (placeholderPattern.test(name) || placeholderPattern.test(address)) return false;
  return true;
}

export function evaluateCityEligibility(params: {
  city: any;
  centres?: any[];
  siteUrl?: string;
}): SeoEligibilityResult {
  const { city, centres = [], siteUrl } = params;
  const baseUrl = getCanonicalSiteUrl(siteUrl);

  const publishBlockers: string[] = [];
  const indexBlockers: string[] = [];
  const warnings: string[] = [];

  if (!city) {
    return {
      canPublish: false,
      canIndex: false,
      isPubliclyVisible: false,
      includeInSitemap: false,
      includeInInternalLinks: false,
      publishBlockers: ['City record not found'],
      indexBlockers: ['City record not found'],
      warnings: [],
      effectiveIndexingState: 'draft',
      robots: 'noindex, nofollow',
      canonicalUrl: baseUrl,
      completenessScore: 0,
    };
  }

  const slug = String(city.slug || '').trim().toLowerCase();
  const name = String(city.name || '').trim();
  const state = String(city.state || '').trim();
  const intro = String(city.introduction || '').trim();
  const metaTitle = String(city.seo?.metaTitle || '').trim();
  const metaDescription = String(city.seo?.metaDescription || '').trim();
  const h1 = String(city.seo?.h1 || '').trim();

  if (!name) publishBlockers.push('City name is required.');
  if (!state) publishBlockers.push('State is required.');
  if (!slug || RESERVED_CITY_SLUGS.has(slug)) {
    publishBlockers.push(`City slug "${slug || '(empty)'}" is invalid or reserved.`);
  }
  if (!city.onlineAvailable && !city.offlineAvailable) {
    publishBlockers.push('At least one delivery mode (Online or Offline) must be enabled.');
  }

  const activeCentres = (centres || []).filter(hasGenuineCentreData);
  if (city.offlineAvailable && activeCentres.length === 0) {
    publishBlockers.push(
      'Offline availability requires at least one genuine active Training Centre for this city.'
    );
  }
  if (!intro || intro.length < 30) {
    publishBlockers.push('A meaningful city introduction (minimum 30 characters) is required before publishing.');
  }

  if (city.status !== 'published') {
    indexBlockers.push(`City status is "${city.status}", not "published".`);
  }
  if (city.seo?.indexingState !== 'published_index') {
    indexBlockers.push('City indexing approval is set to noindex/draft (explicit published_index approval required).');
  }
  if (!metaTitle) {
    indexBlockers.push('City SEO Meta Title is missing for indexing approval.');
  }
  if (!metaDescription) {
    indexBlockers.push('City SEO Meta Description is missing for indexing approval.');
  }
  if (intro.length < 100) {
    indexBlockers.push('City introduction needs substantive local copy (at least 100 characters) to be indexable.');
  }
  if (!h1) warnings.push('Custom City H1 is empty (will fall back to city headline).');
  if (city.offlineAvailable && activeCentres.length > 0 && activeCentres.some((c) => !c.phone && !c.pincode)) {
    warnings.push('One or more active centres are missing phone or pincode metadata.');
  }

  const canPublish = publishBlockers.length === 0;
  const isArchived = city.status === 'archived';
  const isPublished = city.status === 'published' && canPublish;
  const canIndex = isPublished && indexBlockers.length === 0 && publishBlockers.length === 0;

  let effectiveIndexingState: IndexingState = 'draft';
  if (isArchived) {
    effectiveIndexingState = 'archived';
  } else if (!isPublished) {
    effectiveIndexingState = city.status === 'published' ? 'published_noindex' : 'draft';
  } else if (canIndex) {
    effectiveIndexingState = 'published_index';
  } else {
    effectiveIndexingState = 'published_noindex';
  }

  const robots =
    effectiveIndexingState === 'published_index'
      ? 'index, follow'
      : effectiveIndexingState === 'published_noindex'
        ? 'noindex, follow'
        : 'noindex, nofollow';

  const canonicalUrl =
    String(city.seo?.canonicalUrl || '').trim() || `${baseUrl}/${slug}`;

  let score = 0;
  if (name && state && slug) score += 15;
  if (city.onlineAvailable || city.offlineAvailable) score += 15;
  if (!city.offlineAvailable || activeCentres.length > 0) score += 20;
  if (intro.length >= 100) score += 20;
  else if (intro.length >= 30) score += 10;
  if (metaTitle) score += 15;
  if (metaDescription) score += 15;

  return {
    canPublish,
    canIndex,
    isPubliclyVisible: isPublished,
    includeInSitemap: canIndex,
    includeInInternalLinks: canIndex,
    publishBlockers,
    indexBlockers: [...publishBlockers, ...indexBlockers],
    warnings,
    effectiveIndexingState,
    robots,
    canonicalUrl,
    completenessScore: Math.min(100, score),
  };
}

export function evaluateCourseCityEligibility(params: {
  course: any;
  city: any;
  mapping: any;
  centres?: any[];
  siteUrl?: string;
}): SeoEligibilityResult {
  const { course, city, mapping, centres = [], siteUrl } = params;
  const baseUrl = getCanonicalSiteUrl(siteUrl);

  const publishBlockers: string[] = [];
  const indexBlockers: string[] = [];
  const warnings: string[] = [];

  if (!mapping || !course || !city) {
    return {
      canPublish: false,
      canIndex: false,
      isPubliclyVisible: false,
      includeInSitemap: false,
      includeInInternalLinks: false,
      publishBlockers: ['Course, City, or Mapping record missing.'],
      indexBlockers: ['Course, City, or Mapping record missing.'],
      warnings: [],
      effectiveIndexingState: 'draft',
      robots: 'noindex, nofollow',
      canonicalUrl: baseUrl,
      completenessScore: 0,
    };
  }

  const cityEligibility = evaluateCityEligibility({ city, centres, siteUrl });

  if (course.status !== 'published') {
    publishBlockers.push(`Master course "${course.slug}" is "${course.status}" (must be published).`);
  }
  if (city.status !== 'published') {
    publishBlockers.push(`City "${city.name}" is "${city.status}" (must be published).`);
  }
  if (!cityEligibility.canPublish) {
    publishBlockers.push(...cityEligibility.publishBlockers.map((b) => `City check: ${b}`));
  }

  const mode = mapping.deliveryMode || 'hybrid';
  const wantsOffline = Boolean(
    mapping.offlineAvailable || mode === 'offline' || mode === 'hybrid'
  );
  const wantsOnline = Boolean(
    mapping.onlineAvailable || mode === 'online' || mode === 'hybrid'
  );

  if (!wantsOffline && !wantsOnline) {
    publishBlockers.push('Delivery availability must allow Online, Offline, or Hybrid.');
  }
  if (wantsOffline && !city.offlineAvailable) {
    publishBlockers.push(`City "${city.name}" does not allow offline training.`);
  }
  if (wantsOnline && !city.onlineAvailable) {
    publishBlockers.push(`City "${city.name}" does not allow online training.`);
  }

  const cityIdStr = String(city._id || city.id || '');
  const activeCityCentres = (centres || []).filter(
    (c) => hasGenuineCentreData(c) && (!c.cityId || String(c.cityId) === cityIdStr)
  );

  const assignedCentreIds: string[] = Array.isArray(mapping.centreIds)
    ? mapping.centreIds.map((c: any) => String(c?._id || c))
    : [];

  if (wantsOffline) {
    if (assignedCentreIds.length > 0) {
      const validAssigned = assignedCentreIds.filter((cid) =>
        activeCityCentres.some((c) => String(c._id) === cid)
      );
      if (validAssigned.length === 0) {
        publishBlockers.push(
          'Assigned training centre IDs are inactive or do not belong to this city.'
        );
      } else if (validAssigned.length < assignedCentreIds.length) {
        publishBlockers.push(
          'One or more assigned training centres do not belong to this city or are inactive.'
        );
      }
    } else if (activeCityCentres.length === 0) {
      publishBlockers.push(
        `Offline delivery in ${city.name} requires at least one genuine active Training Centre.`
      );
    }
  }

  // Content validation: require master course overview OR local content
  const localIntro = String(mapping.localIntro || '').trim();
  const localOverview = String(mapping.localOverview || '').trim();
  const masterOverview = String(course.overview || '').trim();
  if (!masterOverview && !localOverview && !localIntro) {
    publishBlockers.push('Course-city page has neither master overview nor local overview content.');
  }

  // Indexing validation (strict Phase 2 rules)
  if (mapping.status !== 'published') {
    indexBlockers.push(`Course-city mapping status is "${mapping.status}", not "published".`);
  }
  if (!cityEligibility.canIndex) {
    indexBlockers.push(
      `Parent city "${city.name}" is not indexable (${cityEligibility.effectiveIndexingState}). A noindex city cannot have independently indexable course-city pages.`
    );
  }
  if (mapping.seo?.indexingState !== 'published_index') {
    indexBlockers.push(
      'Mapping indexing approval is not set to "published_index".'
    );
  }
  if (!localIntro && !localOverview) {
    warnings.push('No city-specific introduction/overview added yet (using master course copy).');
  }
  if (!String(mapping.seo?.metaTitle || '').trim()) {
    warnings.push('No custom SEO Meta Title override set (using city-interpolated course meta title).');
  }
  if (!String(mapping.seo?.metaDescription || '').trim()) {
    warnings.push('No custom SEO Meta Description override set (using city-interpolated description).');
  }
  if (!Array.isArray(mapping.localFaqs) || mapping.localFaqs.length === 0) {
    warnings.push('No local city-specific FAQs configured.');
  }

  const canPublish = publishBlockers.length === 0;
  const isArchived =
    mapping.status === 'archived' || city.status === 'archived' || course.status === 'archived';
  const isPublished = mapping.status === 'published' && canPublish;
  const canIndex = isPublished && indexBlockers.length === 0 && publishBlockers.length === 0;

  let effectiveIndexingState: IndexingState = 'draft';
  if (isArchived) {
    effectiveIndexingState = 'archived';
  } else if (!isPublished) {
    effectiveIndexingState = mapping.status === 'published' ? 'published_noindex' : 'draft';
  } else if (canIndex) {
    effectiveIndexingState = 'published_index';
  } else {
    effectiveIndexingState = 'published_noindex';
  }

  const robots =
    effectiveIndexingState === 'published_index'
      ? 'index, follow'
      : effectiveIndexingState === 'published_noindex'
        ? 'noindex, follow'
        : 'noindex, nofollow';

  const canonicalUrl =
    String(mapping.seo?.canonicalUrl || '').trim() ||
    `${baseUrl}/${city.slug}/${course.slug}`;

  let score = 0;
  if (course.status === 'published' && city.status === 'published') score += 20;
  if (!wantsOffline || activeCityCentres.length > 0) score += 20;
  if (localIntro || localOverview) score += 20;
  if (String(mapping.seo?.metaTitle || '').trim() && String(mapping.seo?.metaDescription || '').trim()) {
    score += 20;
  } else if (String(mapping.seo?.metaTitle || '').trim() || String(mapping.seo?.metaDescription || '').trim()) {
    score += 10;
  }
  if (Array.isArray(mapping.localFaqs) && mapping.localFaqs.length > 0) score += 10;
  if (Array.isArray(mapping.localHighlights) && mapping.localHighlights.length > 0) score += 10;

  return {
    canPublish,
    canIndex,
    isPubliclyVisible: isPublished,
    includeInSitemap: canIndex,
    includeInInternalLinks: canIndex,
    publishBlockers,
    indexBlockers: [...publishBlockers, ...indexBlockers],
    warnings,
    effectiveIndexingState,
    robots,
    canonicalUrl,
    completenessScore: Math.min(100, score),
  };
}
