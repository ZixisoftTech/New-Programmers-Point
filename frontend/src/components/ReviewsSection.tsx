import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const reviews = [
    {
      name: 'Rahul Patel',
      role: 'Full Stack MERN Student',
      company: 'Placed at TCS',
      text: 'The trainers explain every concept with real-world examples. I went from zero coding knowledge to cracking my first IT job as a full stack engineer in 6 months.',
      stars: 5,
    },
    {
      name: 'Sneha Sharma',
      role: 'Python & Data Science Graduate',
      company: 'Placed at Infosys',
      text: 'The placement cell is genuinely supportive. Resume reviews, mock interview simulations, and direct interview calls were provided without any delays.',
      stars: 5,
    },
    {
      name: 'Ankit Kumar',
      role: 'Data Analytics Student',
      company: 'Placed at Wipro',
      text: 'Working on real client datasets pushed me out of my comfort zone. The portfolio of Power BI dashboards I built here is what got me shortlisted immediately.',
      stars: 5,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-pp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
            Student Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pp-text">
            Loved By <span className="text-pp-maroon">5,000+ Learners</span>
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-slate-800 font-extrabold text-sm ml-2">4.9 / 5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-pp-bg border border-pp-border shadow-pp-sm hover:shadow-pp-hover transition-all flex flex-col justify-between text-left"
            >
              <div>
                <Quote className="w-8 h-8 text-pp-blue/20 mb-3" />
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-6 italic">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-pp-border/80">
                <div className="w-10 h-10 rounded-full bg-pp-blue text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {rev.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-pp-text">{rev.name}</h4>
                  <p className="text-xs text-pp-maroon font-semibold">{rev.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
