'use client';

import React, { useRef } from 'react';
import Image from 'next/image';

interface CourseCardData {
  title: string;
  badge: string;
  badgeColor?: string;
  rating: string;
  reviews: string;
  image: string;
  duration: string;
  mode: string;
  tags: string[];
  packageRange: string;
}

interface TrackData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  courses: CourseCardData[];
}

export default function StitchCoursesHub() {
  const tracks: TrackData[] = [
    {
      id: 'master-programs',
      title: 'Master Program Courses in Indore',
      subtitle: 'Complete 0-to-1 engineering programs designed for freshers, college graduates, and non-IT switchers.',
      badge: 'CAREER TRACKS',
      courses: [
        {
          title: 'Freshers IT Master Program',
          badge: 'Bestseller',
          badgeColor: 'bg-brand-red text-white',
          rating: '5.0',
          reviews: '420',
          image: '/images/stitch/img_9720a1daa1db.jpg',
          duration: '6 Months',
          mode: 'Classroom & Online',
          tags: ['Python / Java', 'Data Structures', 'Full Stack', 'Cloud Deploy'],
          packageRange: '₹4.5 – ₹9.0 LPA',
        },
        {
          title: 'Full Stack Web Development Master Program',
          badge: 'High Placement',
          badgeColor: 'bg-primary text-white',
          rating: '4.9',
          reviews: '610',
          image: '/images/stitch/img_d40acf11831e.jpg',
          duration: '5 Months',
          mode: 'Bhawarkua & Vijay Nagar',
          tags: ['React 19', 'Next.js 14', 'Node & Express', 'MongoDB & SQL'],
          packageRange: '₹5.5 – ₹14.0 LPA',
        },
        {
          title: 'Business Intelligence & Analytics Master',
          badge: 'Corporate Fav',
          badgeColor: 'bg-emerald-700 text-white',
          rating: '4.9',
          reviews: '380',
          image: '/images/stitch/img_0502dfae9f88.jpg',
          duration: '4 Months',
          mode: 'Classroom & Hybrid',
          tags: ['Power BI', 'Advanced SQL', 'Python Analytics', 'Tableau Pro'],
          packageRange: '₹5.0 – ₹11.5 LPA',
        },
        {
          title: 'Software Testing & QA Automation Master',
          badge: 'Fast Track',
          badgeColor: 'bg-amber-600 text-white',
          rating: '4.8',
          reviews: '290',
          image: '/images/stitch/img_47a83db3fc2b.jpg',
          duration: '3.5 Months',
          mode: 'Offline + Remote Lab',
          tags: ['Selenium WebDriver', 'Java / Python', 'Playwright', 'Jira & CI/CD'],
          packageRange: '₹4.2 – ₹8.5 LPA',
        },
        {
          title: 'Cloud Architecture & DevOps Master',
          badge: 'High CTC',
          badgeColor: 'bg-indigo-700 text-white',
          rating: '5.0',
          reviews: '340',
          image: '/images/stitch/img_37910e2302f8.jpg',
          duration: '5 Months',
          mode: 'Classroom & Live Hands-on',
          tags: ['AWS Multi-Account', 'Docker & K8s', 'Terraform IaC', 'Jenkins & GitOps'],
          packageRange: '₹7.5 – ₹18.0 LPA',
        },
      ],
    },
    {
      id: 'emerging-tech',
      title: 'Online Software Training Courses',
      subtitle: 'Live interactive mentor-led evening & weekend batches with dedicated sandboxed cloud labs.',
      badge: 'LIVE HYBRID TRACKS',
      courses: [
        {
          title: 'Full Stack Developer Online Training & Certification',
          badge: 'Live Interactive',
          badgeColor: 'bg-primary text-white',
          rating: '4.9',
          reviews: '510',
          image: '/images/stitch/img_9720a1daa1db.jpg',
          duration: '4.5 Months',
          mode: 'Live Evening Online',
          tags: ['TypeScript', 'MERN Stack', 'Microservices', 'Docker Containers'],
          packageRange: '₹5.0 – ₹12.0 LPA',
        },
        {
          title: 'Cloud Computing & AWS Online Training',
          badge: 'AWS Certified',
          badgeColor: 'bg-amber-700 text-white',
          rating: '4.9',
          reviews: '320',
          image: '/images/stitch/img_47a83db3fc2b.jpg',
          duration: '3.5 Months',
          mode: 'Live Weekend Cohort',
          tags: ['AWS Solutions Architect', 'EC2, S3 & Lambda', 'VPC Networking', 'IAM Security'],
          packageRange: '₹6.5 – ₹15.0 LPA',
        },
        {
          title: 'Data Science & Machine Learning Online',
          badge: 'AI Labs',
          badgeColor: 'bg-purple-700 text-white',
          rating: '5.0',
          reviews: '410',
          image: '/images/stitch/img_ea0fbc9b0245.jpg',
          duration: '5 Months',
          mode: 'Live Online + Mentorship',
          tags: ['Python', 'Pandas & NumPy', 'Scikit-Learn', 'Deep Learning PyTorch'],
          packageRange: '₹6.0 – ₹16.0 LPA',
        },
        {
          title: 'Software Testing Online Masterclass',
          badge: '100% Practical',
          badgeColor: 'bg-emerald-600 text-white',
          rating: '4.8',
          reviews: '230',
          image: '/images/stitch/img_37910e2302f8.jpg',
          duration: '3 Months',
          mode: 'Live Online Drills',
          tags: ['Manual Testing', 'API Automation Postman', 'Cucumber BDD', 'Cypress Automation'],
          packageRange: '₹4.0 – ₹7.5 LPA',
        },
      ],
    },
    {
      id: 'job-oriented',
      title: 'Job-Oriented Software Training in Indore',
      subtitle: 'Rigorous campus bootcamps with 1-on-1 resume reviews, mock interviews, and guaranteed placement drives.',
      badge: 'PLACEMENT INTENSIVE',
      courses: [
        {
          title: 'Full Stack Developer Placement Course in Indore',
          badge: '100% Placement Support',
          badgeColor: 'bg-brand-red text-white',
          rating: '5.0',
          reviews: '720',
          image: '/images/stitch/img_d40acf11831e.jpg',
          duration: '6 Months',
          mode: 'Bhawarkua (HQ) Intensive',
          tags: ['Complete MERN / Java', 'System Design Basics', 'LeetCode Drills', 'Client Capstone'],
          packageRange: '₹5.0 – ₹13.5 LPA',
        },
        {
          title: 'Data Analytics Course in Indore',
          badge: 'Classroom Batch',
          badgeColor: 'bg-primary text-white',
          rating: '4.9',
          reviews: '430',
          image: '/images/stitch/img_fd8ac77d9ee0.jpg',
          duration: '3.5 Months',
          mode: 'Vijay Nagar & Bhawarkua',
          tags: ['Excel to SQL', 'Power BI DAX', 'Tableau Storytelling', 'Live Business Cases'],
          packageRange: '₹4.5 – ₹10.0 LPA',
        },
        {
          title: 'Cloud Computing & DevOps in Indore',
          badge: 'High CTC',
          badgeColor: 'bg-indigo-700 text-white',
          rating: '4.9',
          reviews: '310',
          image: '/images/stitch/img_47a83db3fc2b.jpg',
          duration: '4 Months',
          mode: 'Indore Lab & Cloud Console',
          tags: ['Linux Shell', 'AWS Cloud Architecture', 'Kubernetes Helm', 'GitHub Actions'],
          packageRange: '₹7.0 – ₹16.5 LPA',
        },
        {
          title: 'Data Science & AI Classroom Bootcamp',
          badge: 'Bhawarkua & Vijay Nagar',
          badgeColor: 'bg-emerald-700 text-white',
          rating: '5.0',
          reviews: '360',
          image: '/images/stitch/img_ea0fbc9b0245.jpg',
          duration: '5 Months',
          mode: 'Dual Indore Campuses',
          tags: ['Python Machine Learning', 'Computer Vision OpenCV', 'NLP & Transformers', 'Model Deployment'],
          packageRange: '₹6.0 – ₹15.0 LPA',
        },
      ],
    },
    {
      id: 'emerging-ai-tracks',
      title: 'Trending Emerging Tech & Fast-Track Upskilling',
      subtitle: 'Advance into senior salary tiers with production GenAI, cloud automation, and cybersecurity skillsets.',
      badge: 'CUTTING-EDGE 2025',
      courses: [
        {
          title: 'Generative AI & LLM Engineering',
          badge: 'Cutting Edge',
          badgeColor: 'bg-purple-700 text-white',
          rating: '5.0',
          reviews: '280',
          image: '/images/stitch/img_ea0fbc9b0245.jpg',
          duration: '3 Months',
          mode: 'Weekend Masterclass',
          tags: ['LangChain & LlamaIndex', 'RAG Pipelines', 'Fine-Tuning LoRA', 'Vector DBs (Pinecone)'],
          packageRange: '₹10.0 – ₹24.0 LPA',
        },
        {
          title: 'Power BI & Executive Dashboarding',
          badge: 'High Demand',
          badgeColor: 'bg-amber-600 text-white',
          rating: '4.8',
          reviews: '190',
          image: '/images/stitch/img_0502dfae9f88.jpg',
          duration: '2 Months',
          mode: 'Fast-Track Weekend',
          tags: ['Complex DAX Formulations', 'Power Query M Code', 'KPI Dashboards', 'Data Modeling'],
          packageRange: '₹5.0 – ₹9.5 LPA',
        },
        {
          title: 'Cybersecurity, SOC & Ethical Hacking',
          badge: 'Global Standard',
          badgeColor: 'bg-rose-700 text-white',
          rating: '4.9',
          reviews: '220',
          image: '/images/stitch/img_37910e2302f8.jpg',
          duration: '4 Months',
          mode: 'Hands-on Red/Blue Lab',
          tags: ['Network Pentesting', 'Wireshark & Kali Linux', 'SIEM & SOC Analysis', 'OWASP Top 10'],
          packageRange: '₹5.5 – ₹13.0 LPA',
        },
        {
          title: 'Java Full Stack Enterprise Engineering',
          badge: 'Enterprise MNC',
          badgeColor: 'bg-primary text-white',
          rating: '4.9',
          reviews: '480',
          image: '/images/stitch/img_47a83db3fc2b.jpg',
          duration: '5 Months',
          mode: 'Classroom & Live Online',
          tags: ['Core Java & OOP', 'Spring Boot 3', 'Microservices Architecture', 'React Frontend'],
          packageRange: '₹5.5 – ₹12.5 LPA',
        },
      ],
    },
  ];

  const scrollTrack = (trackId: string, direction: 'left' | 'right') => {
    const el = document.getElementById(`scroll-track-${trackId}`);
    if (el) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const openEnquiry = (courseName: string, detailType = 'Course Enquiry') => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-modal', {
          detail: {
            title: `${detailType}: ${courseName}`,
            course: courseName,
            intention: 'demo',
          },
        })
      );
    }
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10 bg-surface" id="popular-courses">
      <div className="max-w-[1240px] mx-auto px-gutter space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-label-badge text-[11px] uppercase tracking-wider font-bold">
            <span className="material-symbols-outlined text-[15px]">school</span>
            <span>PROGRAMMERS POINT CURRICULUM</span>
          </div>
          <h2 className="font-headline-lg text-xl sm:text-2xl lg:text-3xl text-primary font-bold">
            Explore Our Specialised IT Programs &amp; Training Tracks
          </h2>
          <p className="font-body-md text-xs sm:text-sm text-text-muted leading-relaxed">
            Practical, project-centric curriculum designed to take you from foundational syntax to enterprise production readiness.
          </p>
        </div>

        {/* Course Tracks */}
        {tracks.map((track) => (
          <div key={track.id} id={track.id} className="space-y-3 scroll-mt-28">
            {/* Track Header with Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 border-b border-subtle pb-2">
              <div>
                <span className="font-label-badge text-[11px] uppercase tracking-wider text-brand-red font-bold">
                  {track.badge}
                </span>
                <h3 className="font-headline-md text-base sm:text-lg lg:text-xl text-primary font-bold mt-0.5">
                  {track.title}
                </h3>
                <p className="font-body-sm text-[11px] sm:text-xs text-text-muted mt-0.5">
                  {track.subtitle}
                </p>
              </div>

              {/* Desktop Scroll Arrows */}
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <button
                  aria-label={`Scroll ${track.title} left`}
                  onClick={() => scrollTrack(track.id, 'left')}
                  className="w-8 h-8 rounded-full bg-surface-white border border-subtle flex items-center justify-center text-on-surface hover:bg-surface-container hover:text-primary transition-colors shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <button
                  aria-label={`Scroll ${track.title} right`}
                  onClick={() => scrollTrack(track.id, 'right')}
                  className="w-8 h-8 rounded-full bg-surface-white border border-subtle flex items-center justify-center text-on-surface hover:bg-surface-container hover:text-primary transition-colors shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Horizontal Scroll Carousel */}
            <div
              id={`scroll-track-${track.id}`}
              className="flex gap-3.5 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar -mx-gutter px-gutter"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {track.courses.map((course, cIdx) => (
                <div
                  key={cIdx}
                  className="w-[270px] xs:w-[290px] sm:w-[320px] shrink-0 bg-surface-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 group border border-subtle snap-start flex flex-col justify-between overflow-hidden"
                >
                  {/* Top Thumbnail Image */}
                  <div>
                    <div className="h-36 sm:h-40 w-full overflow-hidden relative bg-slate-100">
                      <Image
                        src={course.image}
                        alt={course.title}
                        width={320}
                        height={160}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Badge */}
                      <span
                        className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-label-badge uppercase tracking-wider font-bold shadow-2xs ${
                          course.badgeColor || 'bg-brand-red text-white'
                        }`}
                      >
                        {course.badge}
                      </span>
                      {/* Rating pill */}
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-slate-900/75 backdrop-blur-xs text-white font-label-badge text-[10px] flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-amber-400 text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        <span>{course.rating} ({course.reviews})</span>
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-3 sm:p-3.5 space-y-2">
                      <h4 className="font-title-lg text-sm sm:text-base text-primary font-bold group-hover:text-secondary transition-colors line-clamp-2 min-h-[40px]">
                        {course.title}
                      </h4>

                      {/* Meta Info */}
                      <div className="flex items-center gap-2.5 text-[11px] text-text-muted">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px] text-primary">schedule</span>
                          <span>{course.duration}</span>
                        </div>
                        <div className="h-2.5 w-px bg-slate-200" />
                        <div className="flex items-center gap-1 truncate">
                          <span className="material-symbols-outlined text-[14px] text-accent-green">verified</span>
                          <span className="truncate">{course.mode}</span>
                        </div>
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {course.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-label-badge text-[9px] px-1.5 py-0.5 rounded bg-surface-container text-primary font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: CTC & Actions */}
                  <div className="p-3 pt-2 border-t border-subtle bg-surface-container-low/50 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted text-[11px]">Salary Target:</span>
                      <span className="font-bold text-accent-green text-xs sm:text-sm">{course.packageRange}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEnquiry(course.title, 'Syllabus Download')}
                        className="py-1.5 px-2 rounded-lg border border-subtle bg-surface-white text-primary text-xs font-semibold hover:bg-surface-container text-center transition-colors cursor-pointer"
                      >
                        Syllabus PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => openEnquiry(course.title, 'Course Enquiry')}
                        className="py-1.5 px-2 rounded-lg bg-primary-container text-on-primary text-xs font-bold hover:bg-secondary text-center transition-colors shadow-2xs cursor-pointer"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
