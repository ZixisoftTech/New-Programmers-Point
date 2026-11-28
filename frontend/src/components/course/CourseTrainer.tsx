'use client';

import React from 'react';
import Image from 'next/image';
import { TrainerData } from '@/data/fullStackCourseData';

interface CourseTrainerProps {
  trainer: TrainerData | null;
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseTrainer({ trainer, onOpenEnquiryModal }: CourseTrainerProps) {
  const [imgSrc, setImgSrc] = React.useState(trainer?.image || '/images/chetan_rathore.png');

  React.useEffect(() => {
    if (trainer?.image) {
      setImgSrc(trainer.image);
    }
  }, [trainer?.image]);

  if (!trainer) {
    return null;
  }
  return (
    <section id="trainer" className="w-full py-6 sm:py-8 lg:py-10 bg-surface border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        {/* Section Header */}
        <div className="max-w-3xl space-y-1">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            MENTORSHIP THAT MATTERS
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
            Learn From Seasoned Engineers, Not Academic Lecturers
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
            Direct classroom mentorship led by senior practitioners who have architected and deployed enterprise
            software systems at scale.
          </p>
        </div>

        {/* Lead Architect Card */}
        <div className="p-3.5 sm:p-5 rounded-xl bg-surface-white border border-subtle shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Trainer Image & Badges */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-2">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden border-2 border-surface shadow-2xs">
                <Image
                  src={imgSrc}
                  alt={trainer.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 144px, 144px"
                  unoptimized={imgSrc.startsWith('/uploads') || imgSrc.startsWith('http') || imgSrc.startsWith('data:')}
                  onError={() => setImgSrc('/images/chetan_rathore.png')}
                />
              </div>
              <div>
                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary text-white uppercase mb-0.5">
                  {trainer.badge}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-primary">
                  {trainer.name}
                </h3>
                <p className="text-xs font-semibold text-secondary">
                  {trainer.role}
                </p>
                <p className="text-[11px] text-text-muted mt-0.5">
                  {trainer.experience}
                </p>
              </div>
            </div>

            {/* Trainer Quote & Stats */}
            <div className="lg:col-span-8 space-y-3 border-t lg:border-t-0 lg:border-l border-subtle pt-3 lg:pt-0 lg:pl-5">
              <div className="relative p-3 rounded-xl bg-surface border border-subtle">
                <span className="material-symbols-outlined text-primary/20 text-[36px] absolute top-1 right-2 pointer-events-none">
                  format_quote
                </span>
                <p className="text-xs sm:text-sm text-on-surface leading-relaxed italic relative z-10 pr-6">
                  {trainer.quote}
                </p>
              </div>

              {/* Metrics (only render when real stats exist) */}
              {trainer.stats && trainer.stats.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {trainer.stats.map((st, sIdx) => (
                    <div key={sIdx} className="p-2 sm:p-2.5 rounded-lg bg-surface-white border border-subtle text-center">
                      <span className="block text-base sm:text-lg font-extrabold text-primary">
                        {st.value}
                      </span>
                      <span className="block text-[10px] sm:text-[11px] text-text-muted mt-0.5">
                        {st.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Guidance CTA */}
              <div className="pt-0.5 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onOpenEnquiryModal(`1-on-1 Guidance with ${trainer.name}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[16px]">support_agent</span>
                  Book a 1-on-1 Guidance Call with {trainer.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
