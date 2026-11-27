import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { MapPin, Phone, Laptop, Wifi, Users, Award } from 'lucide-react';
import LeadBanner from '@/components/LeadBanner';

export const metadata: Metadata = {
  title: 'Our Centers | Programmers Point Indore, Bhopal, Bangalore',
  description:
    'Explore Programmers Point campuses. High-tech coding labs, air-conditioned lecture halls, high-speed fiber internet, and 1-on-1 mentor guidance in Indore.',
  alternates: {
    canonical: '/centers',
  },
};

export default function CentersPage() {
  const centers = [
    {
      city: 'Indore (Headquarters)',
      address: 'Bhawarkua Main Road, Near Tower Square, Indore, MP 452001',
      phone: '+91 93407 85115',
      image: '/images/indore_center.png',
      isHQ: true,
      facilities: ['Modern High-Speed Coding Lab', 'Air-Conditioned Theaters', '1-on-1 Mentor Doubt Desks', 'Campus Interview Room'],
    },
    {
      city: 'Bhopal Center',
      address: 'MP Nagar Zone-II, Near Sargam Talkies, Bhopal, MP 462011',
      phone: '+91 93407 85115',
      image: '/images/bhopal_center.png',
      isHQ: false,
      facilities: ['Tech Lab with Dual Displays', 'Offline Batch Desks', 'High-Speed Wi-Fi'],
    },
    {
      city: 'Bangalore Tech Office',
      address: 'Koramangala 5th Block, Bangalore, Karnataka 560095',
      phone: '+91 93407 85115',
      image: '/images/bangalore_center.png',
      isHQ: false,
      facilities: ['Corporate Training Room', 'Placement Partner Liaison', 'Hybrid Pods'],
    },
    {
      city: 'Hyderabad Tech Office',
      address: 'Hitec City, Madhapur, Hyderabad, Telangana 500081',
      phone: '+91 93407 85115',
      image: '/images/hyderabad_center.png',
      isHQ: false,
      facilities: ['Recruitment Drive Hub', 'Online Live Support Room'],
    },
  ];

  return (
    <div className="pt-6">
      {/* Hero */}
      <div className="bg-pp-blue text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">Our Campuses &amp; Centers</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
          State-of-the-art infrastructure designed to foster intense coding, collaboration, and technical breakthroughs.
        </p>
      </div>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {centers.map((center, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all overflow-hidden flex flex-col justify-between text-left"
              >
                <div>
                  <div className="relative w-full h-56 bg-slate-100">
                    <Image
                      src={center.image}
                      alt={center.city}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover"
                    />
                    {center.isHQ && (
                      <span className="absolute top-3 left-3 bg-pp-maroon text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                        Main Campus &amp; Placement Cell
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-pp-text mb-2">{center.city}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-2 mb-4">
                      <MapPin className="w-4 h-4 text-pp-maroon shrink-0 mt-0.5" />
                      <span>{center.address}</span>
                    </p>

                    <div className="text-xs font-semibold text-pp-blue flex items-center gap-2 mb-4">
                      <Phone className="w-4 h-4 text-emerald-600" />
                      <a href={`tel:${center.phone}`} className="hover:underline">
                        {center.phone}
                      </a>
                    </div>

                    <div className="pt-3 border-t border-pp-border">
                      <span className="text-[11px] font-bold text-pp-text-muted uppercase block mb-2">
                        Campus Facilities:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {center.facilities.map((fac, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-pp-blue shrink-0" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-pp-bg border-t border-pp-border text-center">
                  <a
                    href="https://wa.me/919340785115"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-bold text-pp-blue hover:underline"
                  >
                    📍 Schedule a Physical Campus Visit →
                  </a>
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
