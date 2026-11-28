# Programmers Point — Enterprise Course CMS & Multi-City SEO Platform

Full-stack Next.js 14 + Express 5 + MongoDB educational platform featuring a 17-tab Course CMS, global curriculum/faculty/batch/partner management, enquiry-gated syllabus PDF downloads, and multi-city dynamic SEO architecture.

## Documentation
- **[Features, Technical Architecture & SEO Specification (V2)](./docs/FEATURES_TECHNICAL_AND_SEO_SPECIFICATION.md)** — Complete system inventory, MongoDB schemas, API endpoints, technical SEO rules, sitemaps/schema/redirect mechanics, and V3 review checklist for ChatGPT / Gemini analysis.

## Quick Local Run
```bash
# Backend (Port 5001)
cd backend && npm install && npm run build && npm start

# Frontend (Port 3000)
cd frontend && npm install && npm run build && npm start
```

## Automated Verification Suites
```bash
node test-security.mjs    # OWASP ASVS 5.0 headers, CORS, NoSQLi, rate limit, lead rules
node test-seo.mjs         # robots.txt, sitemap.xml, SSR H1/canonicals, JSON-LD, alt text
node test-responsive.mjs  # 23 viewports (320px–2560px), drawer, modal, 200% zoom
```
