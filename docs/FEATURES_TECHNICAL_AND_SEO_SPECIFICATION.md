# Programmers Point — Platform Features, Technical Architecture & SEO Specification (V2)

> **Purpose of This Document:** Complete technical, functional, database, and SEO reference for the Programmers Point dynamic web platform and multi-city SEO CMS (`V2-SEO-Optimized`). Designed for engineering handover and external architecture/SEO review (e.g., ChatGPT / Gemini) to audit the current system and recommend V3 improvements.

---

## 1. System Overview & Technology Stack

| Layer | Technology / Version | Architecture Notes |
|---|---|---|
| **Frontend Framework** | Next.js `14.2.35` (App Router) | Hybrid SSR / SSG (`revalidate = 60`) + dynamic sitemap route handlers + Edge/Node middleware |
| **UI Runtime** | React `18.3.1`, TypeScript `5.6.3` | Responsive mobile-first layout tested across 23 viewports (`320px`–`2560px`) |
| **Styling** | Tailwind CSS `3.4.14` | Custom Stitch design tokens (`primary: #00468E`, `brand-red`, `surface`, `Plus Jakarta Sans` & `Inter`) |
| **Forms & Validation** | `react-hook-form` `7.53.0`, `@hookform/resolvers` `3.9.0`, `zod` `4.6.7` | Client & server parity validation |
| **Backend Framework** | Express `5.3.0`, TypeScript `7.0.2` (`NodeNext` ESM) | Modular REST API (`/api/v1/*`) running on port `5001` |
| **Database & ODM** | MongoDB + Mongoose `9.12.2` | Relational ObjectId references + strict unique/compound indexes |
| **Security** | Helmet `8.3.0`, CORS, `express-rate-limit` `8.7.4`, `bcryptjs` `3.0.3`, `jsonwebtoken` `9.0.3` | OWASP ASVS 5.0 headers, honeypot & duplicate-lead defense, JWT RBAC |
| **Automated QA** | `puppeteer-core`, custom Node ESM test suites | `test-seo.mjs` (83 checks), `test-security.mjs` (18 checks), `test-responsive.mjs` (230 checks), `test-multicity.mjs` (26 checks) |

---

## 2. Core Features & Functionalities

### A. Public Website Routes & Modules
| Route Pattern | Purpose | Rendering Mode |
|---|---|---|
| `/` | Homepage (Hero, Trust Metrics, Courses Hub, Course Finder, Why Choose, Learning Engine, Capstones, Testimonials, Batches, Campuses + Active Cities, Corporate Banner, Tech Blogs, FAQs, Final CTA) | Server Component (`revalidate = 60`) + interactive client blocks |
| `/courses` | Course catalog with category filters and search | Dynamic/SSR + client filter |
| `/courses/[slug]` | Master Course Detail Page (18 dynamic Stitch-approved sections + available cities internal linking) | Hybrid SSG/ISR (`revalidate = 60`) |
| `/courses/preview/[id]` | Token-authenticated CMS draft preview page | Dynamic (`no-store`) |
| `/[citySlug]` | Dynamic City Landing Page (city intro, delivery modes, available courses with category filter, genuine physical centres, local batches/trainers/reviews, FAQs, enquiry form) | Hybrid SSG/ISR (`revalidate = 60`) |
| `/[citySlug]/[courseSlug]` | Dynamic Course-City Detail Page (inherits master curriculum/projects/pedagogy, applies city-specific overrides & local delivery rules) | Hybrid SSG/ISR (`revalidate = 60`) |
| `/about`, `/centers`, `/contact`, `/corporate-training`, `/placements` | Core institute informational pages | Static / SSR |
| `/blogs`, `/blogs/[slug]` | Engineering career blog archive & article pages | Static / SSG |
| `/sitemap.xml`, `/sitemap-index.xml`, `/sitemap-courses.xml`, `/sitemap-cities.xml`, `/sitemap-city-courses.xml`, `/robots.txt` | Dynamic XML sitemaps and crawler directives | Dynamic (`force-dynamic`) |

### B. 18-Section Course Detail Template (`CoursePageTemplate.tsx`)
Each published course (and course-city page) renders a consistent conversion-focused layout:
1. **Hero (`CourseHero.tsx`)**: Dynamic eyebrow badge, H1 + highlighted suffix, tagline/local intro, 4 trust metric cards, Free Demo CTA, **Enquiry-Gated Syllabus PDF Download CTA**, Fee anchor link, and inline **Reserve Your Spot** lead form + WhatsApp quick action.
2. **Sticky Course Sub-Nav (`CourseSubNav.tsx`)**: Section scroll spy + gated Syllabus button + Enquire CTA.
3. **Quick Facts & Overview (`CourseOverview.tsx`)**: 6 fact cards + Dual Campus Hub card & Flexible Learning Modes card (dynamically switches to city centres or live-online-only labs on city pages).
4. **Batches & Fees (`CourseBatchesFees.tsx`)**: Upcoming batch cards, interactive 3/6/9/12-month EMI calculator, fee structure (`exact`, `startingFrom`, `enquiryOnly`), payment plans, and WhatsApp fee/syllabus share.
5. **Why Learn (`CourseWhyLearn.tsx`)**: Industry macro trends header & 4 ROI stat cards.
6. **Technologies (`CourseTechnologies.tsx`)**: Categorized tech stack pulled from master or global `Technology` references.
7. **Learning Roadmap (`CourseLearningRoadmap.tsx`)**: 6-stage transformation timeline.
8. **Nested Curriculum (`CourseCurriculum.tsx`)**: Expand/Collapse All module accordion (`module` -> `coreSyllabus`, `handsOnLab`, `toolsUsed`, `topics` -> `subtopics`) + gated Syllabus PDF button.
9. **Capstone Projects (`CourseProjects.tsx`)**: Portfolio projects with architecture highlights, tech tags, and code/demo modals.
10. **Certification (`CourseCertification.tsx`)**: Supports admin-uploaded custom certificate image OR dynamic CSS certificate preview with credential ID and accredited body.
11. **Target Audience (`CourseAudience.tsx`)**: Eligibility & learner personas.
12. **Training Methodology (`CoursePedagogy.tsx`)**: 4-stage pedagogy cards.
13. **Lead Trainer (`CourseTrainer.tsx`)**: Linked dynamically from global `Trainer` collection (overridable per city).
14. **Placement Cell & Hiring Partners (`CoursePlacementCell.tsx`)**: Career roles + dynamically filtered partner logos (`companyIds` renders strictly the admin-selected companies).
15. **Corporate & Group Offers (`CourseCorporateBanner.tsx`)**: Enterprise training & student group discount cards.
16. **Reviews (`CourseReviews.tsx`)**: Linked dynamically from global `Review` collection (overridable per city).
17. **FAQs (`CourseFAQ.tsx`)** + **Multi-City & Resource Internal Links**: Merges city local FAQs + master FAQs; links master course <-> city pages <-> related courses <-> blogs.
18. **Final CTA (`CourseFinalCTA.tsx`)** + **Mobile Sticky Bar (`CourseStickyMobileBar.tsx`)**: Bottom lead capture form and mobile quick actions.

### C. Enquiry-Gated Syllabus PDF Workflow
- **Admin Upload**: Admins upload a `.pdf` (up to 25 MB) via Base64 JSON upload (`/api/v1/admin/upload`, saved to `backend/public/uploads` & `frontend/public/uploads`) in **Tab 2 (Hero)** or **Tab 5 (Curriculum)** of `CourseEditor.tsx`, stored on `Course.syllabusPdfUrl` and `Course.hero.brochurePdfUrl`.
- **Frontend Gating**: Clicking *Download Syllabus (PDF)* in Hero, SubNav, Curriculum, or Sticky Mobile Bar triggers `open-lead-modal` with `intention: 'syllabus'`.
- **Auto-Download on Submit**: Submitting `LeadForm.tsx` persists the enquiry in MongoDB (`intention: 'syllabus'`), triggers an automatic PDF download in the browser, and renders a manual fallback download link.

### D. Lead Capture & Attribution
- All enquiry surfaces (`LeadForm`, `LeadModal`, `CourseHero`, `CourseFinalCTA`, `CityLandingTemplate`) capture:
  - Standard fields: `fullName`, `mobile` (`^[6-9]\d{9}$`), optional `email`, `course`, `intention` (`demo | fees | counselling | corporate | general | syllabus`), `learningMode` (`classroom | online | hybrid`), `graduationYear`, UTM params, `honeypot`.
  - Multi-city attribution fields: `courseId`, `cityId`, `courseCityMappingId`, `trainingCentreId`, `deliveryMode`, `sourceUrl`, `landingPage`.
- Server-side protections: sequential `LD-YYYY-NNNN` IDs, honeypot check, 10-minute duplicate submission guard per `(mobile, course)`, async Nodemailer notification, IP/User-Agent logging.

### E. Admin CMS (`/admin/*`)
Protected by JWT auth (`pp_admin_token`) and `requireAdmin` middleware:
- **Course CMS (`/admin/courses`, `/admin/courses/new`, `/admin/courses/[id]`)**:
  - 17-tab structured editor (`CourseEditor.tsx` + `CourseLocationsTab.tsx`) with sticky **Save Draft / Publish Live / Draft Preview** header and sticky **Previouse / Next / Save Draft / Publish Live** footer.
  - Draft validation lock prevents publishing until core required fields are populated.
  - Auto-generated editable URL slugs across entities.
  - Duplicate, Archive, Draft/Publish toggle, and Signed Preview Tokens (`/courses/preview/:id?token=...`).
- **Tab 17 — Locations & Availability (`CourseLocationsTab.tsx`)**:
  - Assign a single master `Course` document to multiple cities via `CourseCityMapping` (without duplicating course or curriculum records).
  - Per-city configuration: delivery mode (`online`, `offline`, `hybrid`), genuine centre multi-select, city batch overrides, custom fee overrides, local intro/delivery/CTA/trainer/review/FAQ overrides, SEO metadata, indexing state, and live URL preview.
- **Global Management Modules**:
  - **Cities & Centres (`/admin/cities`)**: City CRUD, state selector, auto-slug with reserved-path guard, online/offline flags, city intro/highlights/FAQs, inline genuine **Training Centre** CRUD per city, SEO & indexing control.
  - **SEO Redirects (`/admin/redirects`)**: `301`, `302`, and `410` rule management with active toggle and hit counter.
  - **Batches (`/admin/batches`)**: Batch name, flexible weekday selector, timing slot, date picker `startDate`, campus, mode, seats status.
  - **Trainers (`/admin/trainers`)**: Name, photo upload, tech stack, experience, bio/quote, rating, stats.
  - **Reviews (`/admin/reviews`)**: Student review, star rating, designation, optional course tagging.
  - **Technologies (`/admin/technologies`)**: Name, category, uploaded icon/image, active/inactive toggle.
  - **Categories (`/admin/categories`)**: Dynamic Categories + nested Subcategories with optional direct course linking (`attachedCourseId` / `directCourseLink`).
  - **Hiring Partners (`/admin/partners`)**: Company name, uploaded logo, tier (`top_tier` / `regular`), optional course tagging.
  - **Leads (`/admin/leads`)**: Searchable CRM lead table.

---

## 3. MongoDB Database Architecture

| Collection | Model File | Key Fields & Relationships | Indexes & Integrity Rules |
|---|---|---|---|
| `courses` | `Course.ts` | Master course identity, `categoryId` (`Category`), `hero`, `quickFacts`, `overviewCards`, `whyLearnHeader`, `whyLearn`, `technologyIds` (`Technology[]`), `roadmapHeader`, `roadmap`, `curriculum` (nested `modules -> topics -> subtopics`), `capstoneProjects`, `certification`, `audienceHeader`, `whoShouldJoin`, `pedagogy`, `trainerIds` (`Trainer[]`), `placement`, `companyIds` (`Partner[]`), `corporateOffers`, `finalCta`, `feesAndEmi`, `batchIds` (`Batch[]`), `reviewIds` (`Review[]`), `faqs`, `seo`, `syllabusPdfUrl`, `status` | Unique `slug`; compound `{ status, isPopular }`, `{ category, status }`; full-text index on `name`, `tagline`, `overview` (`language_override: 'none'`) |
| `cities` | `City.ts` | `name`, `slug`, `state`, `country`, `isPriority`, `displayOrder`, `offlineAvailable`, `onlineAvailable`, `introHeading`, `introduction`, `highlights[]`, `whyLearnHere`, `localTrainerIds[]`, `localReviewIds[]`, `localBatchIds[]`, `faqs[]`, `seo` (`metaTitle`, `metaDescription`, `h1`, `canonicalUrl`, `robots`, `keywords[]`, `indexingState`), `status`, `publishedAt` | Unique `slug` validated against `RESERVED_CITY_SLUGS`; pre-save sync between `status`, `indexingState`, and `robots` (`draft`/`archived` force `noindex, nofollow`; published cities with `<40` char intro default to `published_noindex`); `{ status, isPriority, displayOrder }` index |
| `trainingcentres` | `TrainingCentre.ts` | `cityId` (`City`), `name`, `slug`, `isHQ`, `addressLine`, `landmark`, `pincode`, `phone`, `email`, `timings`, `facilities[]`, `mapUrl`, `image`, `geo { lat, lng }`, `displayOrder`, `status` | Unique `slug`; `{ cityId, status, displayOrder }` index |
| `coursecitymappings` | `CourseCityMapping.ts` | `courseId` (`Course`), `cityId` (`City`), `deliveryMode` (`offline\|online\|hybrid`), `offlineAvailable`, `onlineAvailable`, `centreIds` (`TrainingCentre[]`), `batchIds` (`Batch[]`), `localTrainerIds` (`Trainer[]`), `localReviewIds` (`Review[]`), `localIntroduction`, `deliveryDetails`, `ctaText`, `localFaqs[]`, `useCustomFee`, `feeOverride`, `seo` (including `indexingState`), `status` | **Unique compound index `{ courseId, cityId }`** preventing duplicate mappings; offline delivery requires `city.offlineAvailable === true` and at least one active genuine `TrainingCentre`; online-only clears `centreIds`; `{ status, 'seo.indexingState' }` index |
| `redirects` | `Redirect.ts` | `fromPath`, `toPath`, `statusCode` (`301\|302\|410`), `isActive`, `note`, `hits` | Unique normalized `fromPath`; `isActive` index |
| `enquiries` | `Enquiry.ts` | `leadId`, `fullName`, `mobile`, `email`, `course`, `intention`, `learningMode`, `graduationYear`, `landingPage`, `sourceUrl`, `courseId`, `cityId`, `courseCityMappingId`, `trainingCentreId`, `deliveryMode`, UTM fields, `status` | Unique `leadId`; indexes on `mobile`, `courseId`, `cityId`, `courseCityMappingId`, `{ status, createdAt }` |
| `categories`, `batches`, `trainers`, `reviews`, `partners`, `technologies`, `blogs`, `users` | Global collections | Referenced by ObjectId across courses, cities, and course-city mappings | Unique slugs/names where applicable |

---

## 4. API Architecture (`/api/v1`)

### Public Endpoints
- `GET /health` — API health check
- `POST /auth/login`, `GET /auth/me` — Admin JWT auth
- `POST /enquiries` — Public lead capture (rate-limited + Zod-validated)
- `GET /courses`, `GET /courses/:slug` (returns master course + `availableCities`, `relatedCourses`, `relatedBlogs`), `GET /courses/preview/:id`
- `GET /cities` — Active/published cities with centre and course counts
- `GET /cities/:citySlug` — Resolves city landing page (blocks reserved slugs; omits physical centres if `offlineAvailable === false`; filters mappings to published courses with valid delivery)
- `GET /cities/:citySlug/courses/:courseSlug` — Strict course-city resolver (requires published city + published course + published mapping + valid delivery availability; supports signed preview token; returns sibling city courses, other cities for course, and blogs)
- `GET /seo/sitemap-data` — Returns ONLY `published` + `published_index` courses, cities, city-course pairs, and blogs
- `GET /redirects/check?path=...` — Middleware lookup returning `{ match, statusCode, toPath }`
- `GET /categories`, `GET /placements`, `GET /partners`, `GET /blogs`, `GET /blogs/:slug`

### Admin Protected Endpoints (`authenticate` + `requireAdmin`)
- `GET /enquiries` — List CRM leads
- `POST /admin/upload` — Base64 image (`.png`, `.jpg`, `.svg`, `.webp`, `.gif`) & PDF (`.pdf`) upload handler
- `/admin/courses/*` — List, Create, Get, Update, Delete, Duplicate, Toggle Status, Preview Token
- `/admin/cities/*` — List, Get, Create, Update, Delete (blocks delete if published mappings exist unless `?force=true`; disables offline on mappings if city becomes online-only)
- `/admin/centres/*` — List, Create, Update, Delete genuine physical training centres
- `/admin/course-cities/*` — List (`?courseId=` / `?cityId=`), Create, Update, Delete mappings with strict centre & delivery validation
- `/admin/redirects/*` — CRUD for `301` / `302` / `410` rules
- `/admin/categories/*`, `/admin/technologies/*`, `/admin/trainers/*`, `/admin/batches/*`, `/admin/reviews/*`, `/admin/partners/*`

---

## 5. Technical SEO & Routing Implementation

### A. URL Structure & Precedence
- **Master Course URL:** `/courses/:courseSlug` (preserved intact)
- **City Landing URL:** `/:citySlug` (`frontend/src/app/[citySlug]/page.tsx`)
- **Course-City URL:** `/:citySlug/:courseSlug` (`frontend/src/app/[citySlug]/[courseSlug]/page.tsx`)
- **Reserved Route Protection:** Next.js static route directories (`/admin`, `/courses`, `/blogs`, `/about`, `/centers`, `/contact`, `/corporate-training`, `/placements`, `/uploads`) take filesystem precedence, backed by `RESERVED_CITY_SLUGS` (`frontend/src/lib/reservedSlugs.ts` & `backend/src/constants/reservedSlugs.ts`) which blocks reserved names in both API city creation and frontend route resolution (`notFound()`).

### B. Redirect & Status Code Engine
- `frontend/src/middleware.ts` inspects incoming public HTML paths against `GET /api/v1/redirects/check`, returning **HTTP 301/302** redirects or **HTTP 410 Gone** responses before page rendering.
- Unmatched or unpublished/invalid city or course-city combinations return **HTTP 404** via Next.js `notFound()`.

### C. Indexing Control & Sitemaps
- **4 Indexing States:** `draft`, `published_index`, `published_noindex`, `archived`.
- **Robots Tag:** `published_index` sets `robots: { index: true, follow: true }`; `published_noindex` sets `robots: { index: false, follow: true }`; drafts/archived force `noindex, nofollow`.
- **Live XML Sitemaps (`force-dynamic`):**
  - `/sitemap.xml` — Full `<urlset>` covering static pages, published courses, `published_index` cities, `published_index` city-course URLs, and published blogs.
  - `/sitemap-index.xml` — `<sitemapindex>` referencing `/sitemap.xml`, `/sitemap-courses.xml`, `/sitemap-cities.xml`, and `/sitemap-city-courses.xml`.
  - `/robots.txt` — Allows `/`, disallows `/api/` and `/admin/`, links to both `sitemap.xml` and `sitemap-index.xml`.

### D. Structured Data (JSON-LD)
- **Global (`layout.tsx`):** `EducationalOrganization` schema.
- **Course Detail (`/courses/[slug]`):** `Course` (with `hasCourseInstance` and `AggregateRating`), `BreadcrumbList`.
- **City Landing (`/[citySlug]`):** `BreadcrumbList` + **`LocalBusiness` strictly conditional** on `city.offlineAvailable && centres.length > 0` (no `LocalBusiness` emitted for online-only cities).
- **Course-City Detail (`/[citySlug]/[courseSlug]`):** `Course` (with conditional `onsite` `CourseInstance` per genuine centre and/or `online` `CourseInstance`), `BreadcrumbList`, and **conditional `LocalBusiness`** only when genuine offline centres exist.

### E. Internal Linking Mesh
- **Header (`StitchHeader.tsx`):** Crawlable links to `/courses`, flagship course, and `/indore`.
- **Homepage (`StitchCampuses.tsx`):** Dynamic crawlable links to all active cities (`/${city.slug}`) + `/courses`.
- **City Landing (`CityLandingTemplate.tsx`):** Links to each city-course (`/${city.slug}/${course.slug}`), category filters (`/courses?category=...`), and blogs (`/blogs/${slug}`).
- **Course Detail (`CoursePageTemplate.tsx`):** Links to available city offerings (`/${city.slug}/${course.slug}`), related courses, and career guides.
- **Course-City Detail (`CoursePageTemplate.tsx`):** Link back to canonical/master course (`/courses/${slug}`), city hub (`/${city.slug}`), sibling courses in the same city (`/${city.slug}/${otherSlug}`), and blogs.
- **Footer (`StitchFooter.tsx`):** Crawlable links to Top Courses, Training Locations (`/${city.slug}`), and `/centers`.

---

## 6. Security & Performance Guardrails
- **Security:** Helmet CSP & HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict CORS allowlist, Zod object/type validation preventing NoSQL injection (`$gt` payloads rejected HTTP 400), rate limiting (`150` req/window on `/api`, dedicated lead limiter), honeypot anti-spam, JWT admin authentication.
- **Performance:** Next.js image optimization (`avif`, `webp`), `font-display: swap`, ISR (`revalidate = 60`) on public catalog/detail pages, MongoDB `.lean()` + `.populate()` queries, 0px horizontal overflow verified from `320px` to `2560px` and `200%` browser zoom.

---

## 7. Current Gaps, Trade-Offs & Recommended Review Points for ChatGPT / Gemini (V3 Roadmap Candidates)

When sharing this document with ChatGPT or Gemini for next-phase SEO and technical upgrades, consider asking them to review these exact implementation areas observed in the current codebase:

1. **Environment URL Portability (`localhost:5001` & Domain Config):**
   - Several client components (`CourseEditor.tsx`, `admin/cities/page.tsx`, `admin/redirects/page.tsx`, `CourseHero.tsx`, `CourseFinalCTA.tsx`, `StitchCampuses.tsx`, `StitchFooter.tsx`) currently call `http://localhost:5001/api/v1/...` directly instead of consistently reading `process.env.NEXT_PUBLIC_API_URL`. Similarly, canonical URLs and sitemaps hardcode `https://programmerspoint.in`. Extracting a unified `NEXT_PUBLIC_SITE_URL` + `NEXT_PUBLIC_API_URL` config is needed before staging/production deployment.
2. **Middleware Network Latency & Redirect Caching:**
   - `frontend/src/middleware.ts` currently makes a live `fetch(..., { cache: 'no-store' })` per unmatched page request (with an 800ms timeout). Caching redirect rules in memory / short-TTL cache or Edge KV would reduce TTFB overhead under high crawl volume.
3. **JSON-LD Completeness & Rich Results Parity:**
   - `CourseFAQ.tsx` renders interactive FAQs, and `[citySlug]` / `[citySlug]/[courseSlug]` emit `Course`, `BreadcrumbList`, and conditional `LocalBusiness`, but explicit `FAQPage` JSON-LD on `CityLandingTemplate` / `CourseCityDetailPage` and `AggregateOffer` / `offers` pricing schema (where `showFee` is enabled) can strengthen rich snippets.
   - `courses/[slug]/page.tsx` currently skips `<meta name="robots">` `noindex` checks for draft preview tokens and still has a fallback `AggregateRating` literal (`4.9` / `850`) on the master page — tying this directly to live `courseDoc.rating` and `reviewCount` (or omitting when zero) improves schema compliance.
4. **On-Demand ISR Revalidation vs 60-Second TTL:**
   - Public pages use `revalidate = 60` while sitemaps use `force-dynamic`. Calling Next.js on-demand revalidation (`revalidatePath`) via an internal webhook when admin updates a course, city, or mapping would give instant updates with full static caching speed.
5. **Thin / Duplicate Content Prevention Scoring in Admin:**
   - `City` currently enforces `introduction.length >= 40` before auto-defaulting to `published_index`. Adding a live **SEO Content Uniqueness & Quality Score** (checking unique word count, local intro presence, FAQ count, H1/meta length limits `50–60` / `140–160` chars) before allowing `published_index` on `CourseCityMapping` would protect against doorway-page penalties when scaling to 20+ cities.
6. **Multi-City Dynamic OG Images & UTM Persistence:**
   - Generating dynamic OpenGraph images (`next/og` / `@vercel/og`) per city and city-course combination, plus persisting UTM query parameters across navigation into `LeadForm` submissions (`sessionStorage` -> payload), would improve social CTR and marketing attribution.
7. **Admin RBAC (`editor` vs `admin`):**
   - `User` schema supports `role: 'admin' | 'editor'`, while `backend/src/routes/index.ts` enforces `requireAdmin` across all CMS endpoints. Granular permission checks would allow SEO editors to edit city/mapping copy without destructive delete rights.
8. **Static Center & Footer Consistency:**
   - `/centers` (`frontend/src/app/centers/page.tsx`) currently displays static center cards (`Indore`, `Bhopal`, `Bangalore`, `Hyderabad`) independently of the `TrainingCentre` MongoDB collection, and `StitchFooter.tsx` still displays the 2 static Indore HQ address boxes alongside the dynamic city links row. Unifying `/centers` with `City` + `TrainingCentre` APIs ensures single source of truth.
