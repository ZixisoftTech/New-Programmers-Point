import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Building2, CheckCircle2, Award, Users, ShieldCheck, Mail, Phone } from 'lucide-react';
import LeadForm from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Corporate IT Training & Campus Hiring in Indore | Programmers Point',
  description:
    'Custom tech bootcamps, employee upskilling in MERN, Java, Python, AI/ML, and direct hiring pipelines of job-ready software engineering graduates in Indore.',
  alternates: {
    canonical: '/corporate-training',
  },
};

export default function CorporateTrainingPage() {
  const benefits = [
    {
      title: 'Custom Tech Bootcamps',
      desc: 'Tailored technology curriculum mapped precisely to your company’s internal engineering stack (e.g. Next.js, Spring Boot, Microservices, Python ML).',
    },
    {
      title: 'Hire Pre-Trained Freshers',
      desc: 'Direct access to pre-vetted, project-tested engineering talent trained by industry architects. Zero recruitment fees for partner employers.',
    },
    {
      title: 'On-Premise & Remote Delivery',
      desc: 'Our senior corporate instructors deliver training at your office campus in Indore or via interactive live online bootcamps.',
    },
    {
      title: 'Post-Training Skill Verification',
      desc: 'Granular assessment scorecards, code quality reviews, and individual employee technical capability benchmarking.',
    },
  ];

  return (
    <div className="pt-6">
      <div className="bg-gradient-to-r from-pp-blue to-pp-blue-dark text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest bg-white/20 text-yellow-300 px-3.5 py-1 rounded-full mb-4">
          Enterprise &amp; Campus Solutions
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Corporate Training &amp; Hiring</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
          Partner with Programmers Point to upskill your tech workforce or build a predictable hiring pipeline of work-ready engineers.
        </p>
      </div>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3 inline-block">
                For HR Leaders &amp; CTOs
              </span>
              <h2 className="text-3xl font-extrabold text-pp-text mb-4">
                Fast-Track Your Technical Capability
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                With technology stacks evolving rapidly, traditional training programs take too long. Programmers Point builds accelerated 2-to-8 week hands-on technical bootcamps that enable your developers to write production-grade code quickly.
              </p>

              <div className="space-y-4">
                {benefits.map((b, i) => (
                  <div key={i} className="p-4 rounded-xl bg-pp-bg border border-pp-border">
                    <h3 className="text-base font-bold text-pp-text mb-1 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{b.title}</span>
                    </h3>
                    <p className="text-xs text-pp-text-muted leading-relaxed pl-6">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-pp-bg border border-pp-border rounded-3xl p-6 sm:p-10 shadow-lg text-left">
                <h3 className="text-2xl font-bold text-pp-text mb-2">Request Corporate Proposal</h3>
                <p className="text-xs sm:text-sm text-pp-text-muted mb-6">
                  Fill in your organization details to receive a customized curriculum proposal and trainer profiles.
                </p>

                <LeadForm
                  initialCourse="Custom Corporate Training & Bootcamps"
                  intention="corporate"
                  buttonText="Submit Corporate Request"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
