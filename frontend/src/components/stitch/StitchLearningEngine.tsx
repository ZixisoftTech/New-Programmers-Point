import React from 'react';

export default function StitchLearningEngine() {
  const steps = [
    {
      num: '01',
      stage: 'FOUNDATION',
      stageColor: 'text-brand-red',
      title: 'LEARN',
      description: 'Grasp core paradigms, system architecture, memory models, and algorithmic thinking with zero fluff.',
    },
    {
      num: '02',
      stage: 'EXECUTION',
      stageColor: 'text-primary',
      title: 'PRACTISE',
      description: 'Daily IDE coding sprints, terminal debug sessions, and automated unit test writing under senior guidance.',
    },
    {
      num: '03',
      stage: 'ENTERPRISE',
      stageColor: 'text-indigo-600',
      title: 'BUILD',
      description: 'Construct full-scale microservices, data pipelines, or automation harnesses deployed to live cloud infrastructure.',
    },
    {
      num: '04',
      stage: 'PLACEMENT',
      stageColor: 'text-accent-green',
      title: 'DEPLOY',
      description: 'Multi-tier mock interviews, system design drills, resume optimization, and direct corporate placement rounds.',
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface-white border-y border-subtle" id="learning-engine">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
            OUR PEDAGOGY
          </span>
          <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
            A Battle-Tested 4-Step Learning Engine
          </h2>
          <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
            How we turn absolute beginners and confused engineers into self-reliant, production-ready engineers.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="bg-surface p-3.5 sm:p-4 rounded-xl space-y-1 relative border border-subtle shadow-2xs hover:shadow-md transition-shadow"
            >
              <div className="font-display-hero text-3xl sm:text-4xl text-primary/10 font-black leading-none select-none">
                {s.num}
              </div>
              <div className={`font-label-badge text-[11px] uppercase tracking-wider font-bold ${s.stageColor}`}>
                {s.stage}
              </div>
              <h3 className="font-headline-sm text-sm sm:text-base text-primary font-bold">
                {s.title}
              </h3>
              <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
