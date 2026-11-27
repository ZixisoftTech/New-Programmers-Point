'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is Programmers Point good for beginners with zero coding background?',
      answer:
        'Absolutely. Over 70% of our enrolled students come from non-computer science or beginner backgrounds. Our courses start from core computer science and logical fundamentals, gradually progressing to enterprise application architectures with personalized mentor assistance.',
    },
    {
      question: 'Do you provide 100% placement support in Indore?',
      answer:
        'Yes, we provide 100% placement assistance. Our dedicated corporate relations cell organizes mock technical interviews, resume polishing sessions, GitHub portfolio reviews, and direct interview drives with our 500+ recruitment partner companies across India.',
    },
    {
      question: 'What is the mode of training — classroom in Indore or online?',
      answer:
        'Both modes are available! You can join offline classroom batches at our Indore center (Bhawarkua Tower Square) or attend interactive live online sessions with real-time screen sharing and dedicated doubt-solving labs.',
    },
    {
      question: 'Will I get an industry-recognized certificate?',
      answer:
        'Yes. Upon completing your course and successfully presenting your capstone project, you receive a Programmers Point Certified Software Engineer credential, recognized by hiring managers and recruitment partners.',
    },
    {
      question: 'Can I attend a free demo class before paying fees?',
      answer:
        'Yes! We encourage every prospective student to attend a free live demo session with our senior trainer. You can evaluate the teaching style, curriculum depth, and interact directly with instructors before making an enrollment decision.',
    },
    {
      question: 'What is the average salary package students receive?',
      answer:
        'Freshers typically secure packages ranging between ₹3.5 LPA to ₹7.5 LPA, while experienced professionals transitioning into full-stack or AI tracks have secured packages exceeding ₹15 LPA depending on skill mastery.',
    },
    {
      question: 'Do you offer 0% EMI or fee installment options?',
      answer:
        'Yes, we offer flexible 0% interest EMI options up to 12 months in partnership with student education finance partners, ensuring high-quality education is financially accessible.',
    },
    {
      question: 'Will I build real portfolio projects during the course?',
      answer:
        'Yes. Every course mandates between 6 to 15 end-to-end production capstones (e.g. e-commerce platforms, real-time collaboration tools, AI diagnostic systems) deployed live on AWS or Vercel with GitHub documentation.',
    },
    {
      question: 'Who are the trainers at Programmers Point?',
      answer:
        'Classes are led by senior technical leads and industry architects (including Amit Rathore and Chetan Rathore) who bring over 15+ years of software industry experience into the classroom.',
    },
    {
      question: 'How do I contact Programmers Point Indore?',
      answer:
        'You can call our admissions desk at +91 93407 85115, email us at info@programmerspoint.in, or visit our physical campus at Bhawarkua Main Road, Near Tower Square, Indore.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-24 bg-pp-bg border-b border-pp-border" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-pp-blue bg-pp-blue-pale px-3 py-1 rounded-full mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">
            Frequently Asked <span className="text-pp-maroon">Questions</span>
          </h2>
          <p className="text-base text-pp-text-muted mt-2">
            Clear, straightforward answers about our training, batch timings, placement drives, and fees.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-pp-border overflow-hidden transition-colors shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold text-pp-text hover:text-pp-blue transition-colors gap-4"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-pp-maroon shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-pp-blue' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-pp-text-muted leading-relaxed border-t border-pp-border/50 pt-3 animate-fade-in text-left">
                    {faq.answer}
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
