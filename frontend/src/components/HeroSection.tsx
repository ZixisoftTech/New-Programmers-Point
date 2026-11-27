'use client';

import React from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  CalendarCheck,
  Headphones,
  ShieldCheck,
  Building2,
  Briefcase,
  Smile,
  Star,
} from 'lucide-react';

export default function HeroSection() {
  const openModal = (course = 'Full Stack MERN Development') => {
    window.dispatchEvent(
      new CustomEvent('open-lead-modal', {
        detail: { title: 'Book Your Free Demo Class', course, intention: 'demo' },
      })
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFF] via-white to-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-pp-border">
      {/* Decorative background radial gradients */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-red-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content (7 cols on lg) */}
          <div className="lg:col-span-7 text-left">
            {/* Top Verified Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-pp-blue-pale text-pp-blue font-bold text-xs sm:text-sm px-3.5 py-1.5 rounded-full mb-5 border border-blue-200">
              <ShieldCheck className="w-4 h-4 text-pp-blue" />
              <span>India’s Leading IT Training Institute in Indore</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-pp-text tracking-tight mb-4 leading-tight">
              Build Industry Ready Skills.{' '}
              <span className="text-pp-maroon underline decoration-pp-maroon/30 decoration-wavy decoration-2">
                Work On Real Projects.
              </span>{' '}
              Get Top Tech Placements.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-pp-text-muted mb-6 leading-relaxed max-w-2xl">
              Learn from working industry architects in Indore. Master MERN Stack, Python, Java, Data Science, AI/ML, and Software Testing with 15+ live capstones and 100% placement support.
            </p>

            {/* 4 Feature Bullet Points in 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-pp-text">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Live Industry Client Projects</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-pp-text">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>100% Placement Assistance</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-pp-text">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Expert Tech Leads as Trainers</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-pp-text">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Globally Recognized Certification</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={() => openModal()}
                className="btn-touch bg-pp-maroon hover:bg-pp-maroon-dark text-white font-bold text-base px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 active:scale-95"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book Free Demo Class</span>
              </button>

              <a
                href="tel:+919340785115"
                className="btn-touch border-2 border-pp-blue text-pp-blue hover:bg-pp-blue hover:text-white font-bold text-base px-5 py-3 rounded-xl transition-all flex items-center gap-2 active:scale-95"
              >
                <Headphones className="w-5 h-5" />
                <span>Talk To Counsellor</span>
              </a>
            </div>

            {/* Student Social Proof Bar */}
            <div className="flex items-center gap-4 pt-2 border-t border-pp-border max-w-md">
              <div className="flex -space-x-2">
                <div className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <Image src="/images/student-01.jpg" alt="Student" fill sizes="40px" className="object-cover" />
                </div>
                <div className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <Image src="/images/student-02.jpg" alt="Student" fill sizes="40px" className="object-cover" />
                </div>
                <div className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <Image src="/images/student-03.jpg" alt="Student" fill sizes="40px" className="object-cover" />
                </div>
                <div className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <Image src="/images/student-04.jpg" alt="Student" fill sizes="40px" className="object-cover" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="font-bold text-slate-800 ml-1">4.9 / 5</span>
                </div>
                <p className="text-xs text-pp-text-muted font-medium mt-0.5">
                  Trusted by <strong>5,000+ Placed Students</strong> in Indore
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Image & Floating Badges (5 cols on lg) */}
          <div className="lg:col-span-5 relative flex justify-center mt-6 lg:mt-0">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <Image
                src="/images/hero-student.jpg"
                alt="Programmers Point Student with Laptop in Indore"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Achievement Card 1 (Top Left) */}
            <div className="hidden sm:flex absolute -left-4 sm:left-2 top-8 bg-white/95 backdrop-blur-md border border-pp-border rounded-xl p-3 shadow-pp-card items-center gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Smile className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-pp-text leading-tight">95% Student</div>
                <div className="text-[11px] text-pp-text-muted">Satisfaction Rate</div>
              </div>
            </div>

            {/* Floating Achievement Card 2 (Bottom Right) */}
            <div className="hidden sm:flex absolute -right-2 sm:right-2 bottom-10 bg-white/95 backdrop-blur-md border border-pp-border rounded-xl p-3 shadow-pp-card items-center gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-lg bg-pp-maroon-pale text-pp-maroon flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-pp-text leading-tight">500+ Hiring</div>
                <div className="text-[11px] text-pp-text-muted">MNC Partners</div>
              </div>
            </div>

            {/* Floating Achievement Card 3 (Bottom Left) */}
            <div className="hidden sm:flex absolute left-4 -bottom-4 bg-white/95 backdrop-blur-md border border-pp-border rounded-xl p-2.5 shadow-pp-card items-center gap-2.5 animate-fade-in">
              <div className="w-8 h-8 rounded-lg bg-pp-blue-pale text-pp-blue flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-pp-text leading-tight">1000+ Placements</div>
                <div className="text-[10px] text-pp-text-muted">Assisted in IT</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
