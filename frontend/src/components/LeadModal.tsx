'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, CheckCircle2, Flame, Award, ShieldCheck } from 'lucide-react';
import LeadForm from './LeadForm';

export default function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Book Your Free Demo Session');
  const [modalSubtitle, setModalSubtitle] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState('Full Stack MERN Development');
  const [modalIntention, setModalIntention] = useState<'demo' | 'fees' | 'counselling' | 'corporate' | 'general' | 'syllabus'>('demo');
  const [syllabusUrl, setSyllabusUrl] = useState<string | null>(null);
  const [customButtonText, setCustomButtonText] = useState<string | null>(null);
  const [leadMeta, setLeadMeta] = useState<{
    courseId?: string;
    cityId?: string;
    courseCityMappingId?: string;
    trainingCentreId?: string;
    cityName?: string;
    offlineAvailable?: boolean;
  }>({});

  useEffect(() => {
    const handleOpenEvent = (e: any) => {
      if (e.detail) {
        setModalTitle(e.detail.title || (e.detail.intention === 'syllabus' ? 'Download Course Syllabus (PDF)' : 'Book Your Free Demo Session'));
        setModalSubtitle(e.detail.subtitle || null);
        setSelectedCourse(e.detail.course || e.detail.courseName || 'Full Stack MERN Development');
        setModalIntention(e.detail.intention || 'demo');
        setSyllabusUrl(e.detail.syllabusUrl || null);
        setCustomButtonText(e.detail.buttonText || null);
        setLeadMeta({
          courseId: e.detail.courseId,
          cityId: e.detail.cityId,
          courseCityMappingId: e.detail.courseCityMappingId,
          trainingCentreId: e.detail.trainingCentreId,
          cityName: e.detail.cityName,
          offlineAvailable: e.detail.offlineAvailable !== undefined ? Boolean(e.detail.offlineAvailable) : true,
        });
      }
      setIsOpen(true);
    };

    window.addEventListener('open-lead-modal', handleOpenEvent);

    (window as any).openEnquiryModal = (courseName?: string, detailType?: string) => {
      setModalTitle(detailType ? `${detailType}: ${courseName || 'General'}` : `Enquire: ${courseName || 'General Tech'}`);
      setSelectedCourse(courseName || 'Full Stack Web Development Master');
      setIsOpen(true);
    };

    (window as any).closeEnquiryModal = () => {
      handleClose();
    };

    // Auto-popup trigger after 25s if not already opened in this session
    const timer = setTimeout(() => {
      const alreadyShown = sessionStorage.getItem('pp_popup_dismissed');
      if (!alreadyShown) {
        setIsOpen(true);
      }
    }, 25000);

    return () => {
      window.removeEventListener('open-lead-modal', handleOpenEvent);
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('pp_popup_dismissed', 'true');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-pp-border overflow-hidden grid grid-cols-1 md:grid-cols-5 max-h-[92vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-3.5 top-3.5 z-20 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Visual Col (2 cols on md) */}
        <div className="hidden md:flex md:col-span-2 bg-gradient-to-br from-pp-blue to-pp-blue-dark text-white p-6 flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full text-yellow-300 mb-4">
              <Award className="w-3.5 h-3.5" /> {modalIntention === 'syllabus' ? 'Official Course Curriculum' : 'India’s Trusted Institute'}
            </span>
            <h3 className="text-xl font-bold text-white mb-2 leading-snug">
              {modalIntention === 'syllabus'
                ? 'Comprehensive Syllabus & Transformation Roadmap'
                : 'Launch Your Career in Software Engineering'}
            </h3>
            <p className="text-xs text-blue-100 leading-relaxed mb-6">
              {modalIntention === 'syllabus'
                ? 'Get instant access to complete module breakdowns, hands-on lab exercises, and capstone project architectures.'
                : 'Get personalized 1-on-1 counseling, course syllabus, fee structures, and scholarship options.'}
            </p>

            <ul className="space-y-3 text-xs text-blue-50">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{modalIntention === 'syllabus' ? 'Full 24-Week Interactive Curriculum' : 'Learn from 10+ Yr Industry Tech Leads'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{modalIntention === 'syllabus' ? '15+ Industry Production Capstones' : '15+ Real Industry Capstone Projects'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{modalIntention === 'syllabus' ? 'Detailed Tools & Tech Stack Guide' : '100% Placement Assistance Cell'}</span>
              </li>
            </ul>
          </div>

          <div className="pt-6">
            <div className="relative h-36 w-full rounded-xl overflow-hidden border border-white/20">
              <Image
                src="/images/cta-students.jpg"
                alt="Programmers Point Classroom"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>
            <p className="text-[11px] text-blue-200 mt-2 text-center">
              📍 Bhawarkua Main Road, Tower Square, Indore
            </p>
          </div>
        </div>

        {/* Right Form Col (3 cols on md) */}
        <div className="md:col-span-3 p-5 sm:p-7 overflow-y-auto max-h-[85vh]">
          <div className="mb-4">
            <div className="inline-flex items-center gap-1.5 text-xs text-pp-maroon bg-pp-maroon-pale font-bold px-2.5 py-1 rounded-md mb-2">
              <Flame className="w-3.5 h-3.5 text-pp-maroon animate-pulse" />
              <span>
                {modalIntention === 'syllabus'
                  ? 'Instant PDF Download Available'
                  : 'Limited Demo Seats in Current Batch'}
              </span>
            </div>
            <h3 id="modal-title" className="text-xl font-bold text-pp-text">
              {modalTitle}
            </h3>
            <p className="text-xs text-pp-text-muted mt-1">
              {modalSubtitle || (modalIntention === 'syllabus'
                ? 'Fill details below to download the official course syllabus PDF immediately.'
                : 'Enter your details to reserve your seat and get instant curriculum access.')}
            </p>
          </div>

          <LeadForm
            initialCourse={selectedCourse}
            intention={modalIntention}
            syllabusUrl={syllabusUrl}
            buttonText={customButtonText || (modalIntention === 'syllabus' ? 'Download Syllabus Now (PDF)' : 'Submit & Reserve Seat')}
            onSuccess={handleClose}
            courseId={leadMeta.courseId}
            cityId={leadMeta.cityId}
            courseCityMappingId={leadMeta.courseCityMappingId}
            trainingCentreId={leadMeta.trainingCentreId}
            cityName={leadMeta.cityName}
            offlineAvailable={leadMeta.offlineAvailable}
          />
        </div>
      </div>
    </div>
  );
}
