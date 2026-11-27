import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import LeadBanner from '@/components/LeadBanner';

export const metadata: Metadata = {
  title: 'About Us | Programmers Point Indore — Leaders in IT Training',
  description:
    'Learn about Programmers Point Indore, founded in 2011 by Amit Rathore & Chetan Rathore. Empowering thousands with practical software engineering education.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  const leadership = [
    {
      name: 'Amit Rathore',
      role: 'Founder & Principal AI Architect',
      exp: '15+ Years Industry Experience',
      bio: 'Senior Technical Lead and AI Researcher with extensive experience architecting enterprise distributed software and machine learning pipelines.',
      photo: '/images/amit_rathore.png',
    },
    {
      name: 'Chetan Rathore',
      role: 'Co-Founder & Full Stack Architect',
      exp: '12+ Years Industry Experience',
      bio: 'Cloud Architect and Full Stack Engineering Mentor specializing in React, Next.js, high-throughput Node.js microservices, and database tuning.',
      photo: '/images/chetan_rathore.png',
    },
  ];

  return (
    <div className="pt-6">
      {/* Hero Strip */}
      <div className="bg-pp-blue text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest bg-white/20 text-yellow-300 px-3.5 py-1 rounded-full mb-4">
          Established in 2011 in Indore
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
          About Programmers Point
        </h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Founded with a singular mission: To eliminate the gap between theoretical college syllabi and real-world software engineering demands.
        </p>
      </div>

      {/* Story & Vision */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3 inline-block">
                Our Story
              </span>
              <h2 className="text-3xl font-extrabold text-pp-text mb-4">
                15+ Years of Trust in Technology Education
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                Programmers Point began as an intimate coding academy in Indore focused on deep computer science fundamentals. Over the last decade and a half, we have grown into one of Central India’s most respected tech training hubs, training over 5,000+ engineers.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                Unlike mass-market coaching centers, every batch at Programmers Point is mentored by actual working technical leads who build real software daily. Our students don&apos;t just memorize syntax—they design architectures, build portfolio-ready products, and prepare for high-growth tech careers.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <div className="text-2xl font-extrabold text-pp-blue">5,000+</div>
                  <div className="text-xs text-pp-text-muted mt-1">Alumni Placed</div>
                </div>
                <div className="p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <div className="text-2xl font-extrabold text-pp-maroon">500+</div>
                  <div className="text-xs text-pp-text-muted mt-1">Hiring MNC Partners</div>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-pp-border bg-slate-100">
              <Image
                src="/images/indore_center.png"
                alt="Programmers Point Indore Campus"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Trainers */}
      <section className="py-16 sm:py-20 bg-pp-bg border-t border-b border-pp-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-pp-blue bg-pp-blue-pale px-3 py-1 rounded-full mb-3 inline-block">
            Leadership Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text mb-4">
            Meet the Mentors Behind Your Success
          </h2>
          <p className="text-sm text-pp-text-muted max-w-2xl mx-auto mb-12">
            Learn directly from industry veterans who have architected enterprise systems and mentored thousands of programmers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {leadership.map((leader, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-36 h-36 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-pp-blue shadow-md bg-slate-100">
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      fill
                      sizes="144px"
                      className="object-cover object-top"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-pp-text text-center">{leader.name}</h3>
                  <div className="text-xs font-bold text-pp-maroon text-center mb-1">
                    {leader.role}
                  </div>
                  <div className="text-xs text-pp-text-muted text-center mb-4">{leader.exp}</div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadBanner />
    </div>
  );
}
