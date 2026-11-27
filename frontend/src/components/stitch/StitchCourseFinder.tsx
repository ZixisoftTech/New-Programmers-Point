'use client';

import React, { useState } from 'react';

export default function StitchCourseFinder() {
  const [background, setBackground] = useState<'fresher' | 'non-it' | 'pro' | 'student'>('fresher');
  const [interest, setInterest] = useState<'ai' | 'web' | 'data' | 'cyber'>('web');

  // Logic to determine recommended track
  const getRecommendation = () => {
    if (background === 'non-it') {
      if (interest === 'data') {
        return {
          badge: 'Fastest Non-IT Transition Pathway',
          title: 'Business Intelligence & Data Analytics Master',
          duration: '4 Months Duration',
          package: '₹4.5 – ₹8.5 LPA',
          reason: 'No heavy programming or math required. Excel to SQL, Power BI storytelling, and corporate dashboards offer the highest hiring ratio for non-tech graduates in Indore.',
        };
      }
      return {
        badge: 'Zero-Code to Tech Career',
        title: 'Software QA Automation & Manual Testing Track',
        duration: '3.5 Months Duration',
        package: '₹4.2 – ₹7.5 LPA',
        reason: 'Fastest entry point without advanced calculus. Daily step-by-step code guidance, Selenium automation, SQL databases, and guaranteed mock interviews.',
      };
    }

    if (background === 'pro') {
      if (interest === 'ai') {
        return {
          badge: 'Executive Upskilling Track',
          title: 'Generative AI & LLM Systems Architect',
          duration: '3 Months (Weekend Cohort)',
          package: '₹12.0 – ₹24.0 LPA',
          reason: 'Weekend schedules for working developers. Master LangChain, RAG microservices, Vector DBs, and fine-tuning to transition into senior architect compensation bands.',
        };
      }
      return {
        badge: 'High-Growth Enterprise Track',
        title: 'Cloud Architecture, DevOps & Kubernetes Master',
        duration: '4 Months (Weekend Cohort)',
        package: '₹9.0 – ₹18.0 LPA',
        reason: 'Terraform IaC, Docker Swarm, AWS multi-account setups, and GitOps pipelines tailored for software engineers seeking rapid salary elevation.',
      };
    }

    // Fresher or Student
    if (interest === 'ai') {
      return {
        badge: 'Highest 2025 Placement Fit',
        title: 'AI, Machine Learning & Data Science Track',
        duration: '6 Months Duration',
        package: '₹5.5 – ₹14.0 LPA',
        reason: 'Based on Indore and Pune hiring patterns, this track yields high conversion for B.Tech & BCA graduates with Python, Deep Learning, and end-to-end models.',
      };
    }

    if (interest === 'data') {
      return {
        badge: 'High Demand Analytical Track',
        title: 'Business Intelligence & Data Science Bootcamp',
        duration: '4.5 Months Duration',
        package: '₹5.0 – ₹11.0 LPA',
        reason: 'Combines Power BI, Python analytics, statistical modeling, and database architecture for strong corporate roles.',
      };
    }

    if (interest === 'cyber') {
      return {
        badge: 'Global Cyber Defence Track',
        title: 'Cybersecurity, SOC Analyst & Ethical Hacking',
        duration: '4 Months Duration',
        package: '₹5.0 – ₹12.5 LPA',
        reason: 'Hands-on offensive/defensive lab simulations, Wireshark, SIEM tools, and network security compliance for high-demand infosec roles.',
      };
    }

    return {
      badge: 'Premier Campus-to-Corporate Program',
      title: 'Full Stack Web Development Master (MERN / Java)',
      duration: '5 Months Duration',
      package: '₹5.5 – ₹13.5 LPA',
      reason: 'Our #1 placed engineering track in Indore. Master React 19, Next.js, Node.js, Spring Boot, and cloud deployment with live client capstones.',
    };
  };

  const rec = getRecommendation();

  const openEnquiry = (courseName: string, detailType = 'Personalized Roadmap') => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `${detailType}: ${courseName}`,
            course: courseName,
            intention: 'counselling',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface-white border-y border-subtle" id="course-finder">
      <div className="max-w-[1240px] mx-auto px-gutter">
        <div className="bg-surface-container-low rounded-2xl p-3.5 sm:p-5 lg:p-6 shadow-md border border-subtle">
          {/* Header */}
          <div className="max-w-2xl mx-auto text-center space-y-1 mb-4 sm:mb-5">
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
              SMART CAREER ROADMAP GENERATOR
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
              Not Sure Which Course Is Right for You?
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
              Answer 2 quick questions to discover your ideal learning track and average starting package in Indore.
            </p>
          </div>

          {/* Mobile Profile Quick Selector */}
          <div className="lg:hidden mb-4">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Your Profile:
            </div>
            <div className="grid grid-cols-3 gap-1 bg-surface-container p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setBackground('non-it');
                  setInterest('data');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
                  background === 'non-it'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-primary'
                }`}
              >
                Non-IT Switch
              </button>
              <button
                type="button"
                onClick={() => {
                  setBackground('fresher');
                  setInterest('web');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
                  background === 'fresher' || background === 'student'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-primary'
                }`}
              >
                CS / BCA Grad
              </button>
              <button
                type="button"
                onClick={() => {
                  setBackground('pro');
                  setInterest('ai');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
                  background === 'pro'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-primary'
                }`}
              >
                Working Pro
              </button>
            </div>
          </div>

          {/* 3 Step Question Flow */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-stretch">
            {/* Step 1: Background */}
            <div className="bg-surface-white p-space-md rounded-xl shadow-sm space-y-space-sm border border-subtle flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-space-xs mb-3">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-bold flex items-center justify-center font-label-md text-label-md">
                    1
                  </span>
                  <h4 className="font-title-lg text-base sm:text-title-lg text-on-surface font-bold">
                    Your Background
                  </h4>
                </div>

                <div className="space-y-2">
                  <label
                    onClick={() => setBackground('fresher')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      background === 'fresher'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-bg"
                      checked={background === 'fresher'}
                      onChange={() => setBackground('fresher')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">BCA / B.Tech / BE Fresher</span>
                  </label>

                  <label
                    onClick={() => setBackground('non-it')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      background === 'non-it'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-bg"
                      checked={background === 'non-it'}
                      onChange={() => setBackground('non-it')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Non-IT Switcher (B.Com/BA/Sales)</span>
                  </label>

                  <label
                    onClick={() => setBackground('pro')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      background === 'pro'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-bg"
                      checked={background === 'pro'}
                      onChange={() => setBackground('pro')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Working Professional (Upskilling)</span>
                  </label>

                  <label
                    onClick={() => setBackground('student')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      background === 'student'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-bg"
                      checked={background === 'student'}
                      onChange={() => setBackground('student')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">College Student (Final Year)</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Step 2: Tech Interest */}
            <div className="bg-surface-white p-space-md rounded-xl shadow-sm space-y-space-sm border border-subtle flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-space-xs mb-3">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-bold flex items-center justify-center font-label-md text-label-md">
                    2
                  </span>
                  <h4 className="font-title-lg text-base sm:text-title-lg text-on-surface font-bold">
                    Tech Interest
                  </h4>
                </div>

                <div className="space-y-2">
                  <label
                    onClick={() => setInterest('web')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      interest === 'web'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-interest"
                      checked={interest === 'web'}
                      onChange={() => setInterest('web')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Full Stack Web &amp; App Development</span>
                  </label>

                  <label
                    onClick={() => setInterest('ai')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      interest === 'ai'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-interest"
                      checked={interest === 'ai'}
                      onChange={() => setInterest('ai')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Artificial Intelligence &amp; Machine Learning</span>
                  </label>

                  <label
                    onClick={() => setInterest('data')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      interest === 'data'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-interest"
                      checked={interest === 'data'}
                      onChange={() => setInterest('data')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Data Analytics &amp; Visual Dashboards</span>
                  </label>

                  <label
                    onClick={() => setInterest('cyber')}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all border ${
                      interest === 'cyber'
                        ? 'bg-surface-container border-primary/40 font-semibold text-primary'
                        : 'bg-surface border-transparent hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <input
                      type="radio"
                      name="finder-interest"
                      checked={interest === 'cyber'}
                      onChange={() => setInterest('cyber')}
                      className="text-primary-container"
                    />
                    <span className="ml-3 font-body-sm text-sm">Cybersecurity &amp; Ethical Hacking</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Step 3: Recommendation Output Card */}
            <div className="bg-primary p-space-md rounded-xl text-on-primary shadow-md flex flex-col justify-between space-y-space-sm">
              <div>
                <div className="flex items-center gap-space-xs mb-3">
                  <span className="w-7 h-7 rounded-full bg-surface-white text-primary font-bold flex items-center justify-center font-label-md text-label-md">
                    3
                  </span>
                  <h4 className="font-title-lg text-base sm:text-title-lg text-on-primary font-bold">
                    Recommended Trajectory
                  </h4>
                </div>

                <div className="bg-surface-white/10 p-3 rounded-xl space-y-1.5 mb-3 backdrop-blur-xs border border-white/10">
                  <div className="font-label-badge text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                    {rec.badge}
                  </div>
                  <div className="font-headline-sm text-lg sm:text-headline-sm font-bold text-white">
                    {rec.title}
                  </div>
                  <div className="font-body-sm text-xs text-white/90">
                    Est. Salary: <strong className="text-amber-300">{rec.package}</strong> • {rec.duration}
                  </div>
                </div>

                <p className="font-body-sm text-xs text-slate-200 leading-relaxed">
                  {rec.reason}
                </p>
              </div>

              <div className="space-y-2 pt-3">
                <button
                  type="button"
                  onClick={() => openEnquiry(rec.title, 'Personalized Career Roadmap')}
                  className="w-full py-3 rounded-lg bg-brand-red text-white font-label-lg text-sm font-bold hover:brightness-110 transition-all shadow-md cursor-pointer"
                >
                  GET FREE CAREER COUNSELLING
                </button>
                <a
                  className="w-full py-2 rounded-lg bg-surface-white/10 text-white font-label-md text-xs hover:bg-surface-white/20 transition-all text-center block"
                  href="tel:+919340785115"
                >
                  Talk to Senior Mentor (+91 93407 85115)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
