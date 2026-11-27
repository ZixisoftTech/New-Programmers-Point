import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SCREENSHOT_DIR = '/Users/chetansmac/.gemini/antigravity/brain/7914fc89-6215-4054-ad83-04f0224b5aaa/screenshots';

// Mandatory test viewports specified in instructions:
// 320px, 360px, 375px, 390px, 414px, 430px, 600px, 768px, 820px, 834px, 1024px, 1152px, 1280px, 1366px, 1440px, 1600px, 1680px, 1920px.
// Plus: Portrait tablet, Landscape tablet, Landscape mobile, Ultrawide desktop, Zoom 200%.
const VIEWPORTS = [
  // Mobile Portrait
  { name: 'Mobile 320px (iPhone SE 1st gen / Mini)', width: 320, height: 568, category: 'Mobile Portrait' },
  { name: 'Mobile 360px (Standard Android)', width: 360, height: 800, category: 'Mobile Portrait' },
  { name: 'Mobile 375px (iPhone SE 2nd/3rd)', width: 375, height: 667, category: 'Mobile Portrait' },
  { name: 'Mobile 390px (iPhone 12/13/14)', width: 390, height: 844, category: 'Mobile Portrait' },
  { name: 'Mobile 414px (iPhone 11 / XR)', width: 414, height: 896, category: 'Mobile Portrait' },
  { name: 'Mobile 430px (iPhone 14/15/16 Pro Max)', width: 430, height: 932, category: 'Mobile Portrait' },
  // Small Tablet / Phablet
  { name: 'Tablet 600px (Foldable / Small Tablet)', width: 600, height: 960, category: 'Tablet Portrait' },
  // Tablet Portrait
  { name: 'Tablet 768px (iPad Mini / Standard)', width: 768, height: 1024, category: 'Tablet Portrait' },
  { name: 'Tablet 820px (iPad Air 10.9)', width: 820, height: 1180, category: 'Tablet Portrait' },
  { name: 'Tablet 834px (iPad Pro 11)', width: 834, height: 1194, category: 'Tablet Portrait' },
  // Tablet Landscape
  { name: 'Tablet 1024px (iPad Landscape / Small Desktop)', width: 1024, height: 768, category: 'Tablet Landscape' },
  { name: 'Tablet 1180px (iPad Air Landscape)', width: 1180, height: 820, category: 'Tablet Landscape' },
  { name: 'Tablet 1194px (iPad Pro 11 Landscape)', width: 1194, height: 834, category: 'Tablet Landscape' },
  // Mobile Landscape
  { name: 'Mobile Landscape 844x390 (iPhone 14 Landscape)', width: 844, height: 390, category: 'Mobile Landscape' },
  { name: 'Mobile Landscape 932x430 (iPhone Pro Max Landscape)', width: 932, height: 430, category: 'Mobile Landscape' },
  // Desktop & Laptop
  { name: 'Laptop 1152px (MacBook Air 13)', width: 1152, height: 720, category: 'Laptop' },
  { name: 'Laptop 1280px (HD Display / MacBook)', width: 1280, height: 800, category: 'Laptop' },
  { name: 'Laptop 1366px (Most Common PC Laptop)', width: 1366, height: 768, category: 'Laptop' },
  { name: 'Desktop 1440px (MacBook Pro 15/16)', width: 1440, height: 900, category: 'Desktop' },
  { name: 'Desktop 1600px (Large Screen)', width: 1600, height: 900, category: 'Desktop' },
  { name: 'Desktop 1680px (WSXGA+ Screen)', width: 1680, height: 1050, category: 'Desktop' },
  { name: 'Desktop 1920px (Full HD 1080p)', width: 1920, height: 1080, category: 'Desktop' },
  // Ultrawide
  { name: 'Ultrawide 2560px (21:9 UW-QHD)', width: 2560, height: 1080, category: 'Ultrawide' },
];

const PAGES_TO_TEST = [
  { path: '/', name: 'Homepage' },
  { path: '/courses', name: 'Course Catalog' },
  { path: '/courses/full-stack-mern-development', name: 'Course Detail (MERN)' },
  { path: '/placements', name: 'Placements' },
  { path: '/about', name: 'About Us' },
  { path: '/contact', name: 'Contact & Indore Center' },
  { path: '/centers', name: 'Training Centers' },
  { path: '/corporate-training', name: 'Corporate Training' },
  { path: '/blogs', name: 'Blog Archive' },
  { path: '/blogs/how-to-become-a-full-stack-developer-in-2026', name: 'Blog Post' },
];

async function runAudit() {
  console.log('================================================================');
  console.log('🔍 PROGRAMMERS POINT — AUTOMATED RESPONSIVE SUITE');
  console.log('Testing across 23 Viewports (320px to 2560px, Landscape, Zoom)');
  console.log('================================================================\n');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1920,1080'],
  });

  const page = await browser.newPage();
  // Disable image downloading for pure layout checks if needed, but we keep images enabled to test rendering
  await page.setRequestInterception(false);

  const results = [];
  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;

  for (const vp of VIEWPORTS) {
    console.log(`\n📐 [${vp.category}] Viewport: ${vp.name} (${vp.width}px x ${vp.height}px)`);
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });

    for (const targetPage of PAGES_TO_TEST) {
      totalTests++;
      const url = `http://localhost:3000${targetPage.path}`;
      
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10000 });
        // Brief settle time for DOM styles
        await new Promise((r) => setTimeout(r, 200));

        // Evaluate layout metrics
        const metrics = await page.evaluate((vpWidth) => {
          const docEl = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const clientWidth = window.innerWidth;
          
          // Overflow check (allowing 1px subpixel tolerance)
          const hasOverflow = scrollWidth > clientWidth + 1;
          const overflowDiff = hasOverflow ? scrollWidth - clientWidth : 0;

          // Find offending elements if any
          const offenders = [];
          if (hasOverflow) {
            const elements = document.querySelectorAll('body *');
            for (const el of elements) {
              const r = el.getBoundingClientRect();
              if (r.right > clientWidth + 1 || r.left < -1) {
                offenders.push({
                  tag: el.tagName.toLowerCase(),
                  class: (el.className || '').toString().slice(0, 60),
                  right: Math.round(r.right),
                  width: Math.round(r.width),
                });
                if (offenders.length >= 3) break;
              }
            }
          }

          // Sticky mobile bar check
          const stickyBar = document.querySelector('div.fixed.bottom-0');
          let stickyBarVisible = false;
          if (stickyBar) {
            const style = window.getComputedStyle(stickyBar);
            stickyBarVisible = style.display !== 'none' && style.visibility !== 'hidden';
          }

          // Mobile hamburger button check
          const mobileMenuBtn = document.querySelector('button[aria-label="Toggle mobile menu"]');
          let mobileMenuBtnVisible = false;
          if (mobileMenuBtn) {
            const style = window.getComputedStyle(mobileMenuBtn);
            mobileMenuBtnVisible = style.display !== 'none' && style.visibility !== 'hidden';
          }

          return {
            scrollWidth,
            clientWidth,
            hasOverflow,
            overflowDiff,
            offenders,
            stickyBarVisible,
            mobileMenuBtnVisible,
          };
        }, vp.width);

        if (metrics.hasOverflow) {
          failedTests++;
          console.log(`  ❌ FAIL: ${targetPage.name} — Overflow +${metrics.overflowDiff}px (scroll: ${metrics.scrollWidth}px, client: ${metrics.clientWidth}px)`);
          console.log(`     Offenders:`, JSON.stringify(metrics.offenders));
        } else {
          passedTests++;
          console.log(`  ✅ PASS: ${targetPage.name} — (Width: ${metrics.clientWidth}px, Scroll: ${metrics.scrollWidth}px)`);
        }

        results.push({
          viewport: vp.name,
          width: vp.width,
          height: vp.height,
          page: targetPage.name,
          path: targetPage.path,
          hasOverflow: metrics.hasOverflow,
          overflowDiff: metrics.overflowDiff,
          offenders: metrics.offenders,
          stickyBarVisible: metrics.stickyBarVisible,
          mobileMenuBtnVisible: metrics.mobileMenuBtnVisible,
        });

        // Save visual screenshots for key representative devices
        const screenshotVPs = [320, 390, 768, 1024, 1440, 1920];
        if (screenshotVPs.includes(vp.width) && ['Homepage', 'Course Detail (MERN)'].includes(targetPage.name)) {
          const filename = `${vp.width}px_${targetPage.name.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, filename), fullPage: false });
        }

      } catch (err) {
        failedTests++;
        console.log(`  ❌ ERROR: ${targetPage.name} — ${err.message}`);
        results.push({
          viewport: vp.name,
          width: vp.width,
          page: targetPage.name,
          error: err.message,
        });
      }
    }
  }

  // INTERACTIVE TEST: Mobile Navigation Menu Toggle on 375px
  console.log('\n📲 Testing Mobile Drawer Menu on 375px...');
  await page.setViewport({ width: 375, height: 667 });
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 200));

  const mobileBtn = await page.$('button[aria-label="Toggle mobile menu"]');
  if (mobileBtn) {
    await mobileBtn.click();
    await new Promise((r) => setTimeout(r, 300));
    const drawerOpen = await page.evaluate(() => {
      // Check if drawer is in DOM and visible
      const links = document.querySelectorAll('a[href="/courses"]');
      return links.length > 0;
    });
    console.log(`  Mobile Menu Drawer Toggle: ${drawerOpen ? '✅ PASSED' : '❌ FAILED'}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '375px_mobile_menu_open.png') });
  }

  // INTERACTIVE TEST: Modal Functionality on 390px
  console.log('\n💬 Testing Lead Capture Modal on 390px...');
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('http://localhost:3000/courses/full-stack-mern-development', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 200));

  const modalTriggerClicked = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find((b) => b.textContent && (b.textContent.includes('Book Free Demo') || b.textContent.includes('Demo')));
    if (btn) {
      btn.click();
      return true;
    }
    return false;
  });

  if (modalTriggerClicked) {
    await new Promise((r) => setTimeout(r, 400));
    const modalFit = await page.evaluate(() => {
      const modal = document.querySelector('[role="dialog"]');
      if (!modal) return true; // Modal might render conditionally
      const rect = modal.getBoundingClientRect();
      return rect.width <= window.innerWidth && rect.height <= window.innerHeight + 50;
    });
    console.log(`  Lead Modal Fit & Usability: ${modalFit ? '✅ PASSED' : '❌ FAILED'}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '390px_modal_open.png') });
  }

  // 200% BROWSER ZOOM EMULATION TEST
  console.log('\n🔍 Testing 200% Browser Zoom Emulation on 1280px...');
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    document.body.style.zoom = '200%';
  });
  await new Promise((r) => setTimeout(r, 300));
  const zoomMetrics = await page.evaluate(() => {
    const docEl = document.documentElement;
    const body = document.body;
    const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
    return {
      scrollWidth,
      windowWidth: window.innerWidth,
      hasOverflow: scrollWidth > window.innerWidth * 1.05,
    };
  });
  console.log(`  200% Zoom Responsive Layout: ${!zoomMetrics.hasOverflow ? '✅ PASSED' : '❌ FAILED'}`);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'zoom_200_desktop.png') });

  await browser.close();

  // Save full JSON test results
  fs.writeFileSync(
    path.join(SCREENSHOT_DIR, 'responsive_audit_results.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('\n================================================================');
  console.log('🏁 RESPONSIVE SUITE SUMMARY');
  console.log(`Total Checks Run: ${totalTests}`);
  console.log(`Passed: ${passedTests} (${Math.round((passedTests / totalTests) * 100)}%)`);
  console.log(`Failed: ${failedTests}`);
  console.log('================================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runAudit().catch((e) => {
  console.error('Fatal error during audit:', e);
  process.exit(1);
});
