import React from 'react';
import { Users, Building, Briefcase, Award } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    { num: '5,000+', label: 'Students Trained', icon: Users, color: 'text-pp-blue' },
    { num: '500+', label: 'Hiring Partners', icon: Building, color: 'text-pp-maroon' },
    { num: '100+', label: 'Corporate Clients', icon: Briefcase, color: 'text-pp-blue' },
    { num: '15+', label: 'Years Experience', icon: Award, color: 'text-pp-maroon' },
  ];

  return (
    <section className="bg-white border-b border-pp-border py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 sm:gap-4 p-3 sm:p-4 rounded-xl bg-pp-bg/60 border border-pp-border/70 hover:border-pp-border transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 border border-pp-border">
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <div className={`text-2xl sm:text-3xl font-extrabold ${stat.color} tracking-tight`}>
                    {stat.num}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-pp-text-muted mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
