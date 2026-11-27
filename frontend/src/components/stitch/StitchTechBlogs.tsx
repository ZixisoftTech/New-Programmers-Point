'use client';

import React from 'react';

export default function StitchTechBlogs() {
  const articles = [
    {
      category: 'Career Shift',
      categoryColor: 'text-brand-red',
      title: 'How Non-IT Graduates Can Transition into High-Paying Data Analytics Roles',
      description:
        'Step-by-step roadmap from mastering Excel fundamentals to intermediate SQL, Power BI storytelling, and portfolio presentation.',
      readTime: '5 Min Read',
    },
    {
      category: 'AI Engineering',
      categoryColor: 'text-primary',
      title: 'Why Traditional Full Stack Developers Must Learn LLM Architecture in 2025',
      description:
        'How modern engineering teams in Pune and Bengaluru integrate LangChain, vector retrieval, and RAG pipelines into standard MERN/Java apps.',
      readTime: '6 Min Read',
    },
    {
      category: 'QA Automation',
      categoryColor: 'text-accent-green',
      title: 'The 2025 Software QA Automation Roadmap: Beyond Selenium Basics',
      description:
        'Why combining Playwright, Cypress, CI/CD pipeline tests, and API testing with Postman yields 40% higher starting packages for freshers.',
      readTime: '4 Min Read',
    },
  ];

  const openEnquiry = (articleTitle: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `Download Career Guide: ${articleTitle}`,
            course: articleTitle,
            intention: 'counselling',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface" id="tech-blogs">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div>
            <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
              INDUSTRY KNOWLEDGE
            </span>
            <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold mt-0.5">
              Latest Tech Career Guides &amp; Insights
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-text-muted mt-1 max-w-2xl leading-relaxed">
              Practical articles by our mentors on tech hiring shifts, salary benchmarks, and roadmap tips for 2025.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiry('All Career Guides & Whitepapers')}
            className="text-primary font-label-lg text-xs sm:text-sm font-bold hover:underline self-start md:self-auto cursor-pointer"
          >
            Explore all articles →
          </button>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {articles.map((art, idx) => (
            <div
              key={idx}
              className="bg-surface-white rounded-xl shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow border border-subtle"
            >
              <div className="p-3.5 sm:p-4 space-y-1.5">
                <span className={`font-label-badge text-xs uppercase tracking-wider font-bold ${art.categoryColor}`}>
                  {art.category}
                </span>
                <h3 className="font-title-lg text-base sm:text-title-lg text-primary font-bold leading-snug">
                  {art.title}
                </h3>
                <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {art.description}
                </p>
              </div>

              <div className="p-space-md pt-0 font-label-md text-xs text-text-muted flex items-center justify-between border-t border-subtle/50 mt-2">
                <span>{art.readTime}</span>
                <button
                  type="button"
                  onClick={() => openEnquiry(art.title)}
                  className="text-primary font-semibold hover:underline cursor-pointer"
                >
                  Read Guide →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
