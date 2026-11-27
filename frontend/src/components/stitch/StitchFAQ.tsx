'use client';

import React, { useState } from 'react';

export default function StitchFAQ() {
  const faqs = [
    {
      question: 'What are the course fees and payment options?',
      answer:
        'Course fees depend on whether you are opting for a single foundation track or our comprehensive master engineering program. We provide transparent installment plans (pay in 3-4 parts) as well as 0% interest monthly EMI options through verified banking partners. Call our admissions team or submit an enquiry to receive the detailed fee schedule PDF.',
    },
    {
      question: 'Do you provide 100% placement assistance in Indore?',
      answer:
        'Yes. Our dedicated placement cell manages resume transformations, LinkedIn positioning, live mock interviews, and scheduled campus recruitment drives with over 350 hiring partners across Indore Super Corridor, Pune, Bengaluru, and Hyderabad.',
    },
    {
      question: 'Can students from non-IT or non-CS backgrounds learn coding?',
      answer:
        'Absolutely. More than 40% of our successful alumni come from non-computer science backgrounds (B.Com, B.Sc, Mechanical, Civil, BA). Our courses start from absolute zero programming logic and build up through step-by-step hands-on coding labs.',
    },
    {
      question: 'Where are your offline classrooms located in Indore?',
      answer:
        'We operate two fully-equipped tech hubs in Indore: Bhawarkua Campus (Near Tower Square, Opp. Apple Hospital) and Vijay Nagar Campus (Scheme 54, Near Velocity III Mirage Cinema). Both centers feature high-speed coding labs, Wi-Fi, and dedicated mentor desks.',
    },
    {
      question: 'Are demo classes available before paying any fees?',
      answer:
        'Yes! You can attend 2 complimentary trial sessions in your chosen batch. This lets you experience our mentor’s teaching methodology, lab infrastructure, and peer environment before making any financial commitment.',
    },
    {
      question: 'What if I miss a live or offline lecture?',
      answer:
        'Every student gets access to our LMS portal containing session recordings, GitHub code repositories, assignments, and architectural slides. You can also join parallel batches or attend weekend revision clinics at either campus.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface-white border-y border-subtle" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-[840px] mx-auto px-gutter space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-1">
          <span className="font-label-badge text-[11px] uppercase tracking-wider text-primary font-bold">
            GOT QUESTIONS?
          </span>
          <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
            Frequently Asked Questions
          </h2>
          <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
            Clear answers to help you choose the right IT training path with complete certainty.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-2" id="faq-container">
          {faqs.map((f, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-surface rounded-xl overflow-hidden shadow-2xs border border-subtle transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-3 sm:p-3.5 cursor-pointer list-none select-none font-title-lg text-xs sm:text-sm text-primary font-semibold text-left transition-colors hover:bg-surface-container-low"
                >
                  <span className="pr-3">{f.question}</span>
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-3 pb-3 sm:px-3.5 sm:pb-3.5 font-body-md text-xs sm:text-[13px] text-on-surface-variant leading-relaxed animate-fade-in border-t border-subtle/50 pt-2">
                    {f.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
