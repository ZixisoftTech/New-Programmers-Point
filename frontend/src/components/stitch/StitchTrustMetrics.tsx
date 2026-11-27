import React from 'react';

export default function StitchTrustMetrics() {
  const metrics = [
    {
      icon: 'terminal',
      title: '100% Practical',
      desktopSub: 'Live coding labs & projects',
      mobileSub: 'Zero boring slides. Real live coding on professional IDEs daily.',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      icon: 'workspace_premium',
      title: '12+ Yrs Mentors',
      desktopSub: 'Lead engineers from top tech',
      mobileSub: 'Learn directly from veteran architects & principal engineers.',
      iconBg: 'bg-accent-green/10',
      iconColor: 'text-accent-green',
    },
    {
      icon: 'layers',
      title: '35+ Capstones',
      desktopSub: 'Production-grade repositories',
      mobileSub: 'Full-scale apps, microservices & live cloud deployments on AWS.',
      iconBg: 'bg-brand-red/10',
      iconColor: 'text-brand-red',
    },
    {
      icon: 'groups',
      title: 'Placement Cell',
      desktopSub: 'Mock drills & hiring network',
      mobileSub: 'Resume polishing, mock rounds, and referrals in top IT companies.',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
    },
  ];

  return (
    <section className="bg-surface-white py-space-md shadow-sm border-y border-subtle">
      <div className="max-w-[1240px] mx-auto px-gutter">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-space-md">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-space-sm p-3 sm:p-space-sm rounded-xl bg-surface-container-low border border-subtle sm:border-transparent hover:border-subtle transition-all"
            >
              <div
                className={`w-9 h-9 sm:w-12 sm:h-12 rounded-lg ${m.iconBg} ${m.iconColor} flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]">{m.icon}</span>
              </div>
              <div>
                <div className="font-headline-sm text-sm sm:text-headline-sm text-primary font-bold leading-tight">
                  {m.title}
                </div>
                <div className="font-body-sm text-[11px] sm:text-body-sm text-text-muted mt-0.5 leading-snug">
                  <span className="hidden sm:inline">{m.desktopSub}</span>
                  <span className="sm:hidden">{m.mobileSub}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
