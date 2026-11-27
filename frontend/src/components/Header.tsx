'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  CalendarCheck,
  Search,
  Grid,
  ChevronDown,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Cloud,
} from 'lucide-react';

export default function Header() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const triggerLeadModal = (title = 'Book Free Demo', course = 'Full Stack MERN Development') => {
    window.dispatchEvent(
      new CustomEvent('open-lead-modal', {
        detail: { title, course, intention: 'demo' },
      })
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 border-b border-pp-border ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      {/* Top Announcement Bar */}
      <div className="bg-pp-blue-dark text-white text-xs py-1.5 px-4 text-center font-medium">
        <span>
          🎓 Admissions Open for 2026 Batches | 100% Placement Assistance | Indore Campus & Online |{' '}
          <button
            onClick={() => triggerLeadModal('Book Free Demo')}
            className="underline font-bold hover:text-yellow-300 ml-1 transition-colors"
          >
            Claim Free Demo Seat →
          </button>
        </span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Brand Logo & Mega Menu Trigger */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center focus:outline-none">
            <Image
              src="/images/logo.png"
              alt="Programmers Point Logo"
              width={180}
              height={34}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* All Courses Button with Mega Menu Dropdown */}
          <div className="relative hidden xl:block">
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              onMouseEnter={() => setMegaMenuOpen(true)}
              className="flex items-center gap-2 bg-pp-bg hover:bg-pp-blue-pale text-pp-text hover:text-pp-blue font-semibold px-3.5 py-2 rounded-lg text-sm transition-all border border-pp-border"
            >
              <Grid className="w-4 h-4 text-pp-maroon" />
              <span>All Courses</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Desktop Mega Menu Dropdown */}
            {megaMenuOpen && (
              <div
                onMouseLeave={() => setMegaMenuOpen(false)}
                className="absolute left-0 top-full mt-2 w-[780px] bg-white rounded-xl shadow-2xl border border-pp-border p-6 z-50 grid grid-cols-4 gap-6 animate-fade-in"
              >
                <div>
                  <div className="flex items-center gap-2 font-bold text-pp-maroon text-xs uppercase tracking-wider mb-3">
                    <Code2 className="w-4 h-4" />
                    <span>Programming</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <Link
                        href="/courses/full-stack-mern-development"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Full Stack MERN
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/python-full-stack-with-data-science-ai"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Python Full Stack
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/java-full-stack-development"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Java Full Stack
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses?category=programming"
                        className="text-pp-text-muted hover:text-pp-blue text-xs block py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        C, C++ & Core Java →
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-bold text-pp-maroon text-xs uppercase tracking-wider mb-3">
                    <Cpu className="w-4 h-4" />
                    <span>Data & AI</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <Link
                        href="/courses/ai-machine-learning-pro"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        AI & Machine Learning
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/data-analytics-with-power-bi"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Data Analytics & Power BI
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/python-full-stack-with-data-science-ai"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Data Science with Python
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses?category=ai"
                        className="text-pp-text-muted hover:text-pp-blue text-xs block py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Generative AI & LLMs →
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-bold text-pp-maroon text-xs uppercase tracking-wider mb-3">
                    <Cloud className="w-4 h-4" />
                    <span>Cloud & QA</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <Link
                        href="/courses/cloud-computing-aws-devops"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        AWS Cloud & DevOps
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/manual-automation-software-testing"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Software Testing (Manual + Auto)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses?category=cloud"
                        className="text-pp-text-muted hover:text-pp-blue text-xs block py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Kubernetes & Docker →
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-bold text-pp-maroon text-xs uppercase tracking-wider mb-3">
                    <Database className="w-4 h-4" />
                    <span>Specialized</span>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <Link
                        href="/courses/corporate-training-bootcamps"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1 font-semibold text-pp-blue"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Corporate Training
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/placements"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Placement Records
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/centers"
                        className="text-pp-text hover:text-pp-blue block transition-colors py-1"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Indore Centers
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Search Bar (Shown on XL screens) */}
          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block w-64">
            <Search className="w-4 h-4 text-pp-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Search Courses (e.g. MERN, Python)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-pp-bg border border-pp-border rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:border-pp-blue focus:bg-white transition-colors"
            />
          </form>
        </div>

        {/* Center / Right: Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          <Link href="/courses" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            Courses
          </Link>
          <Link href="/placements" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            Placements
          </Link>
          <Link href="/centers" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            Centers
          </Link>
          <Link href="/blogs" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            Blog
          </Link>
          <Link href="/about" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="text-xs xl:text-sm font-semibold text-pp-text hover:text-pp-blue transition-colors">
            Contact
          </Link>

          {/* Contact & CTA Buttons */}
          <div className="flex items-center gap-2 xl:gap-3">
            <a
              href="tel:+919340785115"
              className="hidden 2xl:inline-flex items-center gap-2 border border-pp-blue text-pp-blue hover:bg-pp-blue hover:text-white font-bold text-xs xl:text-sm px-3.5 py-2 rounded-lg transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>93407 85115</span>
            </a>
            <button
              onClick={() => triggerLeadModal('Book Free Demo')}
              className="inline-flex items-center gap-1.5 xl:gap-2 bg-pp-maroon hover:bg-pp-maroon-dark text-white font-bold text-xs xl:text-sm px-3.5 py-2 rounded-lg shadow-sm transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Demo</span>
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => triggerLeadModal('Book Demo')}
            className="bg-pp-maroon text-white text-xs font-bold px-3 py-1.5 rounded-md"
          >
            Demo
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2 text-pp-text hover:text-pp-blue focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-50 overflow-y-auto p-6 flex flex-col justify-between border-t border-pp-border animate-fade-in">
          <div>
            {/* Search Input for Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative mb-6">
              <Search className="w-4 h-4 text-pp-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                placeholder="Search Courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-pp-bg border border-pp-border rounded-lg pl-9 pr-3 py-2 text-base focus:outline-none focus:border-pp-blue"
              />
            </form>

            {/* Navigation Links */}
            <div className="space-y-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>All Courses</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/placements"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>Placements Record</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/centers"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>Indore Centers</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/blogs"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>Technical Blog</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>About Us</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-text py-2 border-b border-pp-border"
              >
                <span>Contact Us</span>
                <ChevronRight className="w-4 h-4 text-pp-text-muted" />
              </Link>
              <Link
                href="/corporate-training"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-pp-blue py-2 border-b border-pp-border"
              >
                <span>Corporate Training & Campus</span>
                <ChevronRight className="w-4 h-4 text-pp-blue" />
              </Link>
            </div>
          </div>

          {/* Bottom Mobile Action Buttons */}
          <div className="pt-6 space-y-3 safe-bottom">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                triggerLeadModal('Book Free Demo');
              }}
              className="w-full bg-pp-maroon text-white font-bold py-3 rounded-lg text-center flex items-center justify-center gap-2 shadow"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Book Free Demo</span>
            </button>
            <a
              href="tel:+919340785115"
              className="w-full border border-pp-blue text-pp-blue font-bold py-3 rounded-lg text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call: +91 93407 85115</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
