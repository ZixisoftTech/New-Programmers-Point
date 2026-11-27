import React from 'react';

export default function StitchWhyChoose() {
  const differentiators = [
    {
      icon: 'code_blocks',
      title: 'Quarterly Updated Syllabus',
      description:
        'Our coursework is reviewed every 90 days with software architects in Indore, Pune, and Bengaluru to eliminate obsolete tech.',
    },
    {
      icon: 'laptop_chromebook',
      title: 'Corporate Lead Mentors',
      description:
        'Learn directly from engineers with 10–15 years in enterprise architecture, DevOps, and full stack microservices.',
    },
    {
      icon: 'apartment',
      title: 'Indore Practical Coding Labs',
      description:
        'Dual high-spec campus hubs (Bhawarkua & Vijay Nagar) with high-speed internet, collaborative pods, and dedicated mentor desks.',
    },
    {
      icon: 'handshake',
      title: '350+ Hiring Tie-Ups',
      description:
        'Direct recruitment channels with MNCs, product firms, and tech startups across Indore Super Corridor, Pune, and Bengaluru.',
    },
    {
      icon: 'cloud_sync',
      title: 'Cloud Sandbox & Tools Access',
      description:
        'Free access to AWS sandboxes, Docker environments, Git workflows, and AI coding assistants throughout your enrollment.',
    },
    {
      icon: 'devices',
      title: 'Flexible Hybrid Model',
      description:
        'Attend offline lab drills at Bhawarkua or Vijay Nagar, or tune into live interactive classes with recordings and revision batches.',
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface" id="why-choose">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
            THE REGIONAL BENCHMARK
          </span>
          <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
            Why Choose Programmers Point Indore?
          </h2>
          <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
            Built for candidates who want genuine technical depth, zero superficial slide reading, and verified placement support.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {differentiators.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface-white p-3.5 sm:p-4.5 rounded-xl shadow-xs hover:shadow-md transition-shadow space-y-2 border border-subtle"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              </div>
              <h3 className="font-title-lg text-sm sm:text-base text-primary font-bold">
                {item.title}
              </h3>
              <p className="font-body-md text-xs sm:text-[13px] text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
