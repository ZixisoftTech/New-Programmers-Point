import React from 'react';

export default function StitchTestimonials() {
  const reviews = [
    {
      name: 'Rahul Patidar',
      role: 'Software Engineer @ Cognizant',
      courseTag: 'Python Full Stack',
      initials: 'RP',
      avatarBg: 'bg-primary-container text-on-primary',
      quote:
        'Switching from a non-CS mechanical background to Python Full Stack was intimidating, but the hands-on project labs and 1-on-1 mentor guidance at the Bhawarkua campus made all the difference. Got placed with a 6.8 LPA package within 45 days of completing my capstone.',
    },
    {
      name: 'Pooja Sharma',
      role: 'Associate Data Analyst @ Tech Mahindra',
      courseTag: 'Data Analytics & BI',
      initials: 'PS',
      avatarBg: 'bg-secondary text-on-secondary',
      quote:
        'The real-world business intelligence dashboards and SQL querying modules gave me the confidence to crack three technical interview rounds. Programmers Point provides authentic industry mentorship, not just theory.',
    },
    {
      name: 'Aman Agrawal',
      role: 'Full Stack Developer @ Appsmith',
      courseTag: 'MERN Stack',
      initials: 'AA',
      avatarBg: 'bg-accent-green text-white',
      quote:
        'The mock technical drills and live code reviews simulated real enterprise sprint workflows. Building production microservices gave me a tangible GitHub portfolio that employers actually reviewed in Pune.',
    },
    {
      name: 'Divya Verma',
      role: 'Junior AI Engineer @ Persistent Systems',
      courseTag: 'AI & GenAI',
      initials: 'DV',
      avatarBg: 'bg-brand-red text-white',
      quote:
        'Deep learning and Generative AI concepts were broken down step-by-step with PyTorch and LangChain projects. The placement cell scheduled mock interviews until I was completely prepared.',
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface border-t border-subtle" id="student-testimonials">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
            STUDENT TESTIMONIALS &amp; PLACEMENT OUTCOMES
          </span>
          <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
            Hear From Students Who Transformed Their IT Careers
          </h2>
          <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
            Real reviews and success stories from Indore graduates working at top product and IT services companies.
          </p>
          <div className="pt-1.5 flex justify-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-label-md text-xs font-semibold shadow-2xs">
              <div className="flex text-amber-500">
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              </div>
              <span className="text-[11px] sm:text-xs">4.9/5 Rating across 1,800+ Verified Reviews</span>
            </div>
          </div>
        </div>

        {/* 4 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="bg-surface-white p-3.5 sm:p-4 rounded-xl shadow-xs space-y-2 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 border border-subtle"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label-badge text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-surface-container-high text-primary font-bold">
                    {r.courseTag}
                  </span>
                  <div className="flex text-amber-500">
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  </div>
                </div>

                <p className="font-body-sm text-sm text-on-surface-variant italic leading-relaxed pt-1">
                  “{r.quote}”
                </p>
              </div>

              <div className="pt-space-xs flex items-center gap-space-sm border-t border-subtle">
                <div
                  className={`w-10 h-10 rounded-full ${r.avatarBg} font-bold flex items-center justify-center font-label-md text-sm shrink-0`}
                >
                  {r.initials}
                </div>
                <div>
                  <div className="font-label-lg text-sm text-on-surface font-semibold">{r.name}</div>
                  <div className="font-body-sm text-xs text-text-muted">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
