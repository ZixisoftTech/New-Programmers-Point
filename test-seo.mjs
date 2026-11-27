import puppeteer from 'puppeteer-core';
import fs from 'fs';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'http://localhost:3000';

const PAGES = [
  { path: '/', name: 'Homepage' },
  { path: '/courses', name: 'Course Catalog' },
  { path: '/courses/full-stack-mern-development', name: 'Course Detail (MERN)' },
  { path: '/placements', name: 'Placements' },
  { path: '/about', name: 'About Us' },
  { path: '/contact', name: 'Contact' },
  { path: '/centers', name: 'Centers' },
  { path: '/corporate-training', name: 'Corporate Training' },
  { path: '/blogs', name: 'Blog Archive' },
  { path: '/blogs/how-to-become-a-full-stack-developer-in-2026', name: 'Blog Detail' },
];

async function runSeoAudit() {
  console.log('================================================================');
  console.log('🚀 TECHNICAL SEO AUDIT & VERIFICATION SUITE');
  console.log('Google Search Essentials & Google Search Central Guidelines');
  console.log('================================================================\n');

  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;

  function report(testName, passed, details = '') {
    totalChecks++;
    if (passed) {
      passedChecks++;
      console.log(`  ✅ PASS: ${testName} ${details ? '(' + details + ')' : ''}`);
    } else {
      failedChecks++;
      console.log(`  ❌ FAIL: ${testName} ${details ? '— ' + details : ''}`);
    }
  }

  // 1. Robots.txt and Sitemap.xml verification
  console.log('🤖 1. Crawlability & Indexing Infrastructure...');
  try {
    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    const robotsText = await robotsRes.text();
    report('robots.txt returns HTTP 200', robotsRes.status === 200);
    report('robots.txt allows public crawling', robotsText.includes('Allow: /'));
    report('robots.txt links to sitemap', robotsText.includes('sitemap.xml'));

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    const sitemapText = await sitemapRes.text();
    report('sitemap.xml returns HTTP 200', sitemapRes.status === 200);
    report('sitemap.xml is valid XML urlset', sitemapText.includes('<urlset') && sitemapText.includes('</urlset>'));
    report('sitemap.xml contains core course routes', sitemapText.includes('/courses/full-stack-mern-development'));
    report('sitemap.xml contains blog routes', sitemapText.includes('/blogs/how-to-become-a-full-stack-developer-in-2026'));
  } catch (err) {
    report('Robots/Sitemap accessible', false, err.message);
  }

  // 2. Server-Side Rendering (SSR) & Raw HTML verification
  console.log('\n📄 2. Server-Side Rendering & Raw HTML Crawler Verification...');
  for (const p of PAGES.slice(0, 4)) {
    try {
      const rawRes = await fetch(`${BASE_URL}${p.path}`);
      const rawHtml = await rawRes.text();
      report(`${p.name} returns HTTP 200`, rawRes.status === 200);
      report(`${p.name} raw HTML contains H1 before JS execution`, rawHtml.includes('<h1'));
      report(`${p.name} raw HTML contains canonical tag`, rawHtml.includes('rel="canonical"') || rawHtml.includes("rel='canonical'"));
      report(`${p.name} raw HTML contains meta description`, rawHtml.includes('name="description"'));
    } catch (err) {
      report(`Raw HTML fetch for ${p.name}`, false, err.message);
    }
  }

  // 3. In-Depth DOM SEO Audit with Headless Chrome
  console.log('\n🔍 3. Headless Browser DOM, Headings, Meta & JSON-LD Audit...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  for (const p of PAGES) {
    console.log(`\nTesting Page: ${p.name} (${p.path})`);
    await page.goto(`${BASE_URL}${p.path}`, { waitUntil: 'domcontentloaded' });

    const audit = await page.evaluate(() => {
      // Title
      const title = document.title || '';
      
      // Meta description
      const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';

      // Canonical URL
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';

      // Headings
      const h1s = Array.from(document.querySelectorAll('h1')).map((h) => h.innerText.trim());
      const h2s = Array.from(document.querySelectorAll('h2')).map((h) => h.innerText.trim());

      // Images missing alt
      const images = Array.from(document.querySelectorAll('img'));
      const missingAltImages = images
        .filter((img) => !img.hasAttribute('alt') || img.getAttribute('alt') === '')
        .map((img) => img.src);

      // JSON-LD scripts
      const jsonLdScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      const jsonLdData = jsonLdScripts.map((s) => {
        try {
          return JSON.parse(s.innerHTML);
        } catch (e) {
          return null;
        }
      }).filter(Boolean);

      // Internal Links
      const links = Array.from(document.querySelectorAll('a[href]'));
      const emptyLinks = links.filter((a) => {
        const href = a.getAttribute('href');
        return !href || href === '#' || href === 'javascript:void(0)';
      }).length;

      return {
        title,
        metaDesc,
        canonical,
        h1Count: h1s.length,
        h1Text: h1s[0] || '',
        h2Count: h2s.length,
        missingAltCount: missingAltImages.length,
        missingAltImages,
        jsonLdCount: jsonLdData.length,
        jsonLdTypes: jsonLdData.map((d) => d['@type']),
        emptyLinks,
      };
    });

    report(`${p.name} Title tag present`, !!audit.title && audit.title.length >= 10, `Title: "${audit.title}"`);
    report(`${p.name} Meta description present`, !!audit.metaDesc && audit.metaDesc.length >= 20, `Length: ${audit.metaDesc.length}`);
    report(`${p.name} Exactly one H1 heading`, audit.h1Count === 1, `H1: "${audit.h1Text.slice(0, 50)}..."`);
    report(`${p.name} Has H2 subheadings`, audit.h2Count >= 1, `H2 Count: ${audit.h2Count}`);
    report(`${p.name} All images have descriptive alt text`, audit.missingAltCount === 0, `Missing: ${audit.missingAltCount}`);
    report(`${p.name} Valid structured data (JSON-LD)`, audit.jsonLdCount >= 1, `Types: ${audit.jsonLdTypes.join(', ')}`);
  }

  await browser.close();

  console.log('\n================================================================');
  console.log('🏁 TECHNICAL SEO AUDIT SUMMARY');
  console.log(`Total Checks: ${totalChecks}`);
  console.log(`Passed: ${passedChecks} (${Math.round((passedChecks / totalChecks) * 100)}%)`);
  console.log(`Failed: ${failedChecks}`);
  console.log('================================================================\n');

  if (failedChecks > 0) process.exit(1);
}

runSeoAudit().catch((e) => {
  console.error('Fatal SEO audit error:', e);
  process.exit(1);
});
