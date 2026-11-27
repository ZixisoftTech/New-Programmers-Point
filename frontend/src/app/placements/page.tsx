import React from 'react';
import type { Metadata } from 'next';
import { fetchPlacements, fetchPartners } from '@/lib/api';
import PlacementSection from '@/components/PlacementSection';
import HiringPartners from '@/components/HiringPartners';
import LeadBanner from '@/components/LeadBanner';
import { Award, TrendingUp, Users, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'IT Placement Records in Indore | 1000+ Placed Students',
  description:
    'Check our proven placement records at Programmers Point Indore. Freshers and working professionals placed at Novartis, Infosys, TCS, Wipro, and 500+ recruitment partners.',
  alternates: {
    canonical: '/placements',
  },
};

export const revalidate = 60;

export default async function PlacementsPage() {
  const [placements, partners] = await Promise.all([
    fetchPlacements(),
    fetchPartners(),
  ]);

  return (
    <div className="pt-6">
      {/* Hero Strip */}
      <div className="bg-gradient-to-r from-pp-blue to-pp-blue-dark text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-widest bg-white/20 text-yellow-300 px-3.5 py-1 rounded-full mb-4">
          Proven Career Outcomes
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Our Placement Record</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto mb-8">
          We don&apos;t just teach code; we launch tech careers. Over 1,000+ students from our Indore campus are now thriving at top MNCs across India.
        </p>

        {/* 4 Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">1200+</div>
            <div className="text-xs text-blue-200 mt-1">Placements Assisted</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl sm:text-3xl font-extrabold text-yellow-300">500+</div>
            <div className="text-xs text-blue-200 mt-1">Hiring Partners</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">₹18 LPA</div>
            <div className="text-xs text-blue-200 mt-1">Highest Package</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">₹5.8 LPA</div>
            <div className="text-xs text-blue-200 mt-1">Average Package</div>
          </div>
        </div>
      </div>

      <PlacementSection placements={placements} />
      <HiringPartners partners={partners} />
      <LeadBanner />
    </div>
  );
}
