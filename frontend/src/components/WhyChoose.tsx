import React from 'react';
import {
  UserCheck,
  Briefcase,
  Code2,
  Award,
  Compass,
  Laptop,
} from 'lucide-react';

export default function WhyChoose() {
  const reasons = [
    {
      title: 'Industry Trainers',
      desc: 'Learn directly from senior technical architects and software engineers with 10+ years of real-world production experience.',
      icon: UserCheck,
    },
    {
      title: 'Placement Assistance',
      desc: 'Dedicated placement department, 1-on-1 resume optimization, GitHub profile building, and mock technical interview rounds.',
      icon: Briefcase,
    },
    {
      title: 'Live Client Projects',
      desc: 'Work on actual live enterprise software capstones instead of generic clones. Build a demonstrable portfolio recruiters notice.',
      icon: Code2,
    },
    {
      title: 'Industry Certification',
      desc: 'Earn a recognized Programmers Point certificate upon capstone review, plus comprehensive prep for global AWS/Java/Azure credentials.',
      icon: Award,
    },
    {
      title: '1-on-1 Career Mentorship',
      desc: 'Individual guidance on career roadmaps, salary expectations, tech stack selection, and personalized doubt clearance sessions.',
      icon: Compass,
    },
    {
      title: 'Flexible Batches',
      desc: 'Choose from in-person classroom batches at our Indore center, interactive live online evening batches, or weekend tracks.',
      icon: Laptop,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-pp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3">
            Why Programmers Point
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">
            Everything You Need To <span className="text-pp-maroon">Launch Your Tech Career</span>
          </h2>
          <p className="text-base text-pp-text-muted mt-3">
            Six foundational pillars why thousands of students and career switchers in Indore choose Programmers Point as their career launchpad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-pp-bg border border-pp-border hover:border-pp-blue/30 hover:bg-white hover:shadow-pp-hover transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-pp-blue text-pp-blue group-hover:text-white border border-pp-border flex items-center justify-center mb-5 transition-colors shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-pp-text mb-2 group-hover:text-pp-blue transition-colors">
                  {r.title}
                </h3>
                <p className="text-sm text-pp-text-muted leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
