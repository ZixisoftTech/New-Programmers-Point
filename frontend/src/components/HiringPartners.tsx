import React from 'react';
import { IPartner } from '@/lib/types';

interface HiringPartnersProps {
  partners: IPartner[];
}

export default function HiringPartners({ partners }: HiringPartnersProps) {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-pp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pp-blue bg-pp-blue-pale px-3 py-1 rounded-full mb-3">
          Our Network
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text mb-3">
          Our Students Work At <span className="text-pp-maroon">Top Tech Companies</span>
        </h2>
        <p className="text-sm text-pp-text-muted max-w-xl mx-auto mb-10">
          Over 500+ global MNCs, enterprises, and high-growth product startups hire software engineers directly from Programmers Point.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="h-20 bg-pp-bg border border-pp-border rounded-xl flex items-center justify-center p-3 hover:border-pp-blue/40 hover:shadow-sm hover:bg-white transition-all group"
            >
              <span className="text-base sm:text-lg font-extrabold text-slate-700 group-hover:text-pp-blue tracking-tight transition-colors">
                {partner.logoText || partner.companyName}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
