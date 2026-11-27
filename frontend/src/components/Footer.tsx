import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D1B36] text-slate-300 pt-16 pb-12 border-t border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 xl:gap-10">
          {/* Col 1: Brand & About (2 cols on xl) */}
          <div className="md:col-span-2 lg:col-span-1 xl:col-span-2">
            <Link href="/" className="inline-block bg-white p-2.5 rounded-lg mb-4">
              <Image
                src="/images/logo.png"
                alt="Programmers Point Logo"
                width={170}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 mb-5 leading-relaxed max-w-sm">
              India’s trusted IT training institute in Indore. Empowering students, freshers, and working professionals with industry-grade coding skills, live client projects, and 100% placement support.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919340785115"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-pp-blue text-white flex items-center justify-center transition-colors"
              >
                <span className="font-bold text-xs">in</span>
              </a>
              <a
                href="https://www.youtube.com/@programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-pp-maroon text-white flex items-center justify-center transition-colors"
              >
                <span className="font-bold text-xs">YT</span>
              </a>
              <a
                href="https://www.instagram.com/programmerspoint"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-pink-600 text-white flex items-center justify-center transition-colors"
              >
                <span className="font-bold text-xs">IG</span>
              </a>
            </div>
          </div>

          {/* Col 2: Top Programs */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide">Career Courses</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/courses/full-stack-mern-development" className="hover:text-white transition-colors">
                  MERN Full Stack
                </Link>
              </li>
              <li>
                <Link href="/courses/python-full-stack-with-data-science-ai" className="hover:text-white transition-colors">
                  Python + Data Science
                </Link>
              </li>
              <li>
                <Link href="/courses/java-full-stack-development" className="hover:text-white transition-colors">
                  Java Full Stack
                </Link>
              </li>
              <li>
                <Link href="/courses/ai-machine-learning-pro" className="hover:text-white transition-colors">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link href="/courses/data-analytics-with-power-bi" className="hover:text-white transition-colors">
                  Power BI & Analytics
                </Link>
              </li>
              <li>
                <Link href="/courses/cloud-computing-aws-devops" className="hover:text-white transition-colors">
                  AWS Cloud & DevOps
                </Link>
              </li>
              <li>
                <Link href="/courses/manual-automation-software-testing" className="hover:text-white transition-colors">
                  Software Testing
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/placements" className="hover:text-white transition-colors">
                  Placement Reports
                </Link>
              </li>
              <li>
                <Link href="/centers" className="hover:text-white transition-colors">
                  Indore Centers
                </Link>
              </li>
              <li>
                <Link href="/corporate-training" className="hover:text-white transition-colors">
                  For Business / Hiring
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition-colors">
                  Technical Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Indore Campus & Contact */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide">Indore Campus</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-pp-maroon shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Bhawarkua Main Road, Near Tower Square, Indore, Madhya Pradesh 452001
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+919340785115" className="hover:text-white font-semibold">
                  +91 93407 85115
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:info@programmerspoint.in" className="hover:text-white break-all">
                  info@programmerspoint.in
                </a>
              </li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Batches: Classroom & Online Live
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular Tags Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-400">
          <p className="mb-2">
            <strong className="text-slate-300">Popular Searches:</strong>{' '}
            IT Training Institute in Indore · Python Course Indore · Full Stack Developer Training Indore · Data Science Institute Bhawarkua · MERN Stack Classes Indore · Java Spring Boot Training · Power BI Classes Indore · Software Testing Course Indore.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {currentYear} Programmers Point Education Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Earning Trust in IT Education</span>
            <span className="text-pp-maroon">❤</span>
            <span>Since 2011</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
