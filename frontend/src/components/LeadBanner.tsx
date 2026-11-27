import React from 'react';
import Image from 'next/image';
import LeadForm from './LeadForm';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function LeadBanner() {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-pp-border" id="cta">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#FDECEA] via-white to-[#EEF4FC] rounded-3xl border border-pp-border shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Photo & Badges (5 cols on lg) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-pp-blue to-pp-blue-dark text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full text-yellow-300 mb-4">
                  <Award className="w-4 h-4" /> Earning Trust in IT Education
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-tight">
                  Get Free Career Counselling &amp; Demo Class
                </h2>
                <p className="text-sm text-blue-100 mb-6 leading-relaxed">
                  Confused about which tech stack offers the highest placement rate for your profile? Talk directly to our senior mentors.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-blue-50 mb-8">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free Live Demo with Senior Tech Architects</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Complete Syllabus &amp; Capstone Project Breakdown</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Fee Structure &amp; 0% Interest EMI Guidance</span>
                  </li>
                </ul>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/20 shadow-lg">
                <Image
                  src="/images/cta-students.jpg"
                  alt="Programmers Point Students in Classroom"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Form Section (7 cols on lg) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="max-w-xl mx-auto w-full text-left">
                <span className="text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3 inline-block">
                  Quick Enrollment
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-pp-text mb-2">
                  Take the First Step to <span className="text-pp-maroon">Your New Career</span>
                </h3>
                <p className="text-xs sm:text-sm text-pp-text-muted mb-6">
                  Fill in your details below. We guarantee a prompt callback within 30 minutes.
                </p>

                <LeadForm
                  initialCourse="Full Stack MERN Development"
                  intention="demo"
                  buttonText="Book Free Demo Session"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
