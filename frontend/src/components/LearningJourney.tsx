import React from 'react';
import { UserCheck, BookOpen, Code2, MessageSquare, Trophy } from 'lucide-react';

export default function LearningJourney() {
  const steps = [
    {
      num: '01',
      title: 'Enroll & Assess',
      desc: 'Attend a free demo session, assess your career goals with our counselors, and pick your track.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'Interactive Learning',
      desc: 'Join live practical classes led by tech architects. Hands-on coding from day one.',
      icon: BookOpen,
    },
    {
      num: '03',
      title: 'Build Live Projects',
      desc: 'Develop 10 to 15 real-world industry capstones deployed to live cloud infrastructure.',
      icon: Code2,
    },
    {
      num: '04',
      title: 'Mock Interviews',
      desc: 'Rigorous technical interviews, live coding challenges, system design, and resume polish.',
      icon: MessageSquare,
    },
    {
      num: '05',
      title: 'Get Placed',
      desc: 'Direct campus and off-campus referrals to our 500+ hiring partners until you get placed.',
      icon: Trophy,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-pp-bg border-b border-pp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pp-blue bg-pp-blue-pale px-3 py-1 rounded-full mb-3">
            Your Career Path
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">
            From Day One To <span className="text-pp-maroon">Your Tech Job</span>
          </h2>
          <p className="text-base text-pp-text-muted mt-3">
            Our structured 5-step roadmap engineered to transform beginners into job-ready software professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-2xl p-6 border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold text-pp-maroon bg-pp-maroon-pale px-2.5 py-1 rounded-md">
                      Step {s.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-pp-blue-pale text-pp-blue flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-pp-text mb-2">{s.title}</h3>
                  <p className="text-xs text-pp-text-muted leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
