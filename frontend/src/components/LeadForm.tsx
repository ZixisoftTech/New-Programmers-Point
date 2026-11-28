'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema, LeadFormValues } from '@/lib/schema';
import { submitLeadEnquiry } from '@/lib/api';
import { CheckCircle2, AlertCircle, Loader2, CalendarCheck, ShieldCheck } from 'lucide-react';

interface LeadFormProps {
  initialCourse?: string;
  intention?: 'demo' | 'fees' | 'counselling' | 'corporate' | 'general' | 'syllabus';
  syllabusUrl?: string | null;
  buttonText?: string;
  onSuccess?: () => void;
  compact?: boolean;
  courseId?: string;
  cityId?: string;
  courseCityMappingId?: string;
  trainingCentreId?: string;
  cityName?: string;
  offlineAvailable?: boolean;
}

export default function LeadForm({
  initialCourse = 'Full Stack MERN Development',
  intention = 'demo',
  syllabusUrl = null,
  buttonText = 'Book Free Demo Session',
  onSuccess,
  compact = false,
  courseId,
  cityId,
  courseCityMappingId,
  trainingCentreId,
  cityName,
  offlineAvailable = true,
}: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      course: initialCourse,
      intention,
      learningMode: offlineAvailable ? 'classroom' : 'online',
      landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
      const enrichedPayload: LeadFormValues = {
        ...values,
        courseId: courseId || undefined,
        cityId: cityId || undefined,
        courseCityMappingId: courseCityMappingId || undefined,
        trainingCentreId: trainingCentreId || undefined,
        deliveryMode: values.learningMode,
        sourceUrl: currentPath,
        landingPage: currentPath,
      };
      const res = await submitLeadEnquiry(enrichedPayload);
      setSubmitSuccess(res.message);
      reset();

      // Automatically trigger syllabus PDF download if intention is syllabus or syllabusUrl provided
      if (values.intention === 'syllabus' || syllabusUrl) {
        const fileToDownload = syllabusUrl || '/downloads/full-stack-web-development-syllabus.pdf';
        try {
          const link = document.createElement('a');
          link.href = fileToDownload;
          link.download = `${values.course.replace(/[^a-zA-Z0-9_-]/g, '-')}-Syllabus.pdf`;
          link.target = '_blank';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (e) {
          console.error('Auto download trigger error:', e);
        }
      }

      if (onSuccess) {
        setTimeout(onSuccess, (values.intention === 'syllabus' || syllabusUrl) ? 4500 : 3000);
      }
    } catch (err: any) {
      setErrorMessage(
        err.message || 'Unable to submit enquiry. Please call us directly on +91 93407 85115.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    const isSyllabus = intention === 'syllabus' || Boolean(syllabusUrl);
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-fade-in">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h4 className="text-emerald-900 font-bold text-lg mb-1">
          {isSyllabus ? 'Syllabus Download Started!' : 'Enquiry Successfully Submitted!'}
        </h4>
        <p className="text-emerald-700 text-sm mb-3 leading-relaxed">{submitSuccess}</p>
        {isSyllabus && (
          <div className="mb-4 p-3 bg-white/90 rounded-lg border border-emerald-300 text-xs text-emerald-900 text-center">
            <span>Your syllabus download should begin automatically. If not, </span>
            <a
              href={syllabusUrl || '/downloads/full-stack-web-development-syllabus.pdf'}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline text-[#00468E] hover:text-[#003870]"
            >
              click here to download manually.
            </a>
          </div>
        )}
        <p className="text-xs text-emerald-800 font-medium">
          Our senior admissions counsellor is reviewing your details and will call you within 30 minutes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-left">
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Hidden Honeypot Field */}
      <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

      {/* Full Name */}
      <div>
        <label className="block text-xs font-bold text-pp-text mb-1">
          Full Name <span className="text-pp-maroon">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Rahul Sharma"
          {...register('fullName')}
          className={`w-full bg-pp-bg border rounded-lg px-3.5 py-2.5 text-sm text-pp-text focus:outline-none focus:bg-white transition-colors ${
            errors.fullName ? 'border-red-500' : 'border-pp-border focus:border-pp-blue'
          }`}
        />
        {errors.fullName && <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName.message}</p>}
      </div>

      {/* Mobile Number with India Prefix */}
      <div>
        <label className="block text-xs font-bold text-pp-text mb-1">
          Mobile Number <span className="text-pp-maroon">*</span>
        </label>
        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-pp-border bg-slate-100 text-slate-600 font-semibold text-xs">
            +91
          </span>
          <input
            type="tel"
            maxLength={10}
            placeholder="10-digit number"
            {...register('mobile')}
            className={`w-full bg-pp-bg border rounded-r-lg px-3.5 py-2.5 text-sm text-pp-text focus:outline-none focus:bg-white transition-colors ${
              errors.mobile ? 'border-red-500' : 'border-pp-border focus:border-pp-blue'
            }`}
          />
        </div>
        {errors.mobile && <p className="text-xs text-red-600 mt-1 font-medium">{errors.mobile.message}</p>}
      </div>

      {/* Email (Optional) */}
      {!compact && (
        <div>
          <label className="block text-xs font-bold text-pp-text mb-1">Email Address (Optional)</label>
          <input
            type="email"
            placeholder="e.g. rahul@gmail.com"
            {...register('email')}
            className={`w-full bg-pp-bg border rounded-lg px-3.5 py-2.5 text-sm text-pp-text focus:outline-none focus:bg-white transition-colors ${
              errors.email ? 'border-red-500' : 'border-pp-border focus:border-pp-blue'
            }`}
          />
          {errors.email && <p className="text-xs text-red-600 mt-1 font-medium">{errors.email.message}</p>}
        </div>
      )}

      {/* Course Selection */}
      <div>
        <label className="block text-xs font-bold text-pp-text mb-1">
          Course Interested In <span className="text-pp-maroon">*</span>
        </label>
        <select
          {...register('course')}
          className={`w-full bg-pp-bg border rounded-lg px-3 py-2.5 text-sm text-pp-text focus:outline-none focus:bg-white transition-colors ${
            errors.course ? 'border-red-500' : 'border-pp-border focus:border-pp-blue'
          }`}
        >
          <option value="Full Stack MERN Development">Full Stack MERN Development</option>
          <option value="Python Full Stack with Data Science & AI">Python Full Stack with Data Science & AI</option>
          <option value="Java Full Stack Development">Java Full Stack Development</option>
          <option value="Artificial Intelligence & Machine Learning Pro">Artificial Intelligence & Machine Learning Pro</option>
          <option value="Data Analytics with Power BI & SQL">Data Analytics with Power BI & SQL</option>
          <option value="Cloud Computing with AWS & DevOps">Cloud Computing with AWS & DevOps</option>
          <option value="Manual + Automation Software Testing">Manual + Automation Software Testing</option>
          <option value="Custom Corporate Training & Bootcamps">Custom Corporate Training & Bootcamps</option>
          {initialCourse &&
            ![
              'Full Stack MERN Development',
              'Python Full Stack with Data Science & AI',
              'Java Full Stack Development',
              'Artificial Intelligence & Machine Learning Pro',
              'Data Analytics with Power BI & SQL',
              'Cloud Computing with AWS & DevOps',
              'Manual + Automation Software Testing',
              'Custom Corporate Training & Bootcamps',
            ].includes(initialCourse) && <option value={initialCourse}>{initialCourse}</option>}
        </select>
        {errors.course && <p className="text-xs text-red-600 mt-1 font-medium">{errors.course.message}</p>}
      </div>

      {/* Mode & Graduation Year Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-pp-text mb-1">Mode</label>
          <select
            {...register('learningMode')}
            className="w-full bg-pp-bg border border-pp-border rounded-lg px-2.5 py-2.5 text-xs text-pp-text focus:outline-none focus:bg-white"
          >
            {offlineAvailable && (
              <option value="classroom">Classroom ({cityName || 'Indore'})</option>
            )}
            <option value="online">Online Live</option>
            {offlineAvailable && <option value="hybrid">Hybrid</option>}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-pp-text mb-1">Grad. Year</label>
          <select
            {...register('graduationYear')}
            className="w-full bg-pp-bg border border-pp-border rounded-lg px-2.5 py-2.5 text-xs text-pp-text focus:outline-none focus:bg-white"
          >
            <option value="">Year</option>
            <option value="2027">2027</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="Working Professional">Working Pro</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-pp-maroon hover:bg-pp-maroon-dark text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed text-sm"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <CalendarCheck className="w-4 h-4" />
            <span>{buttonText}</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-xs text-pp-text-muted pt-1">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>Your data is 100% secure. Zero spam guarantee.</span>
      </div>
    </form>
  );
}
