'use client';

import React from 'react';
import Image from 'next/image';

interface CourseCertificationProps {
  certification: {
    badge?: string;
    title: string;
    description: string;
    features: string[];
    buttonText?: string;
    certificateImage?: string;
    isoText: string;
    certificateRole?: string;
    credentialId?: string;
    accreditedBody?: string;
  };
  onOpenEnquiryModal: (context?: string) => void;
}

export default function CourseCertification({
  certification,
  onOpenEnquiryModal,
}: CourseCertificationProps) {
  const badge = certification.badge || 'INDUSTRY-RECOGNIZED CREDENTIAL';
  const buttonText = certification.buttonText || 'Inspect Sample Certificate & Scorecard';
  const certificateRole = certification.certificateRole || 'Full Stack & AI Software Engineer';
  const credentialId = certification.credentialId || 'PP-FSD-2025-IND-8849';
  const accreditedBody = certification.accreditedBody || 'Academic Advisory Council';

  return (
    <section id="certification" className="w-full py-6 sm:py-8 lg:py-10 bg-surface-white border-b border-subtle">
      <div className="max-w-[1440px] mx-auto px-space-md sm:px-space-lg lg:px-space-xl space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-space-lg items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
            <span className="text-xs font-bold text-accent-green uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              {badge}
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight">
              {certification.title}
            </h2>

            <p className="text-xs sm:text-sm text-on-surface-variant leading-normal">
              {certification.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {certification.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-surface border border-subtle">
                  <span className="material-symbols-outlined text-accent-green text-[18px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span className="text-xs text-on-surface font-semibold leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onOpenEnquiryModal('Certificate Sample Verification')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-2xs"
              >
                {buttonText}
              </button>
            </div>
          </div>

          {/* Right Visual Certificate (Uploaded Image or CSS Mockup) */}
          <div className="lg:col-span-5">
            {certification.certificateImage ? (
              <div className="p-2 sm:p-3 rounded-xl bg-surface border-2 border-primary/20 shadow-md overflow-hidden flex flex-col items-center">
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-surface-container flex items-center justify-center">
                  <img
                    src={certification.certificateImage}
                    alt={certification.title || 'Course Certificate'}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-full pt-2.5 px-2 flex items-center justify-between text-left border-t border-subtle mt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase">
                    {certification.isoText || 'ISO 9001:2015 Verified'}
                  </span>
                  <span className="text-[10px] font-bold text-primary">
                    Verified Credential
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-surface to-surface-container-low border-2 border-primary/20 shadow-md relative overflow-hidden space-y-3">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />

                <div className="flex items-center justify-between pb-4 border-b border-subtle">
                  <div>
                    <span className="text-title-md font-extrabold text-primary tracking-wider uppercase block">
                      Programmers Point
                    </span>
                    <span className="text-[11px] font-bold text-text-muted uppercase">
                      Earning Trust In Education
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-accent-green/10 text-accent-green border border-accent-green/20">
                    ISO 9001:2015
                  </span>
                </div>

                <div className="text-center py-2 space-y-1.5">
                  <span className="text-[12px] font-bold text-secondary uppercase tracking-widest block">
                    Certificate of Professional Excellence
                  </span>
                  <h3 className="font-title-lg text-[20px] sm:text-[22px] font-extrabold text-primary">
                    {certificateRole}
                  </h3>
                  <p className="text-body-sm text-text-muted text-[12px] italic max-w-sm mx-auto">
                    Demonstrating verified mastery across React 19, Node.js, Python FastAPI, PostgreSQL, AWS Docker, and LangChain RAG.
                  </p>
                </div>

                <div className="pt-4 border-t border-subtle flex items-center justify-between text-left">
                  <div>
                    <span className="block text-[10px] font-bold text-text-muted uppercase">Credential Verification ID</span>
                    <span className="font-mono text-body-sm font-bold text-primary">{credentialId}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-bold text-text-muted uppercase">Accredited Body</span>
                    <span className="text-body-sm font-bold text-accent-green">{accreditedBody}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
