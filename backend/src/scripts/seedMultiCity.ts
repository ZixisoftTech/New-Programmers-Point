import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { City } from '../models/City.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { Course } from '../models/Course.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Batch } from '../models/Batch.js';
import { Trainer } from '../models/Trainer.js';
import { Review } from '../models/Review.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/programmers_point';

export async function runSafeMultiCitySeed() {
  const existingIndore = await City.findOne({ slug: 'indore' });

  const [batches, trainers, reviews] = await Promise.all([
    Batch.find({ status: 'active' }).select('_id').lean(),
    Trainer.find({ status: 'active' }).select('_id').lean(),
    Review.find({ status: 'active' }).select('_id').lean(),
  ]);

  let indore = existingIndore;
  if (!indore) {
    indore = await City.create({
      name: 'Indore',
      slug: 'indore',
      state: 'Madhya Pradesh',
      country: 'India',
      isPriority: true,
      displayOrder: 1,
      offlineAvailable: true,
      onlineAvailable: true,
      introHeading: 'Industry-Aligned IT Training Institute in Indore (Bhawarkua & Vijay Nagar)',
      introduction:
        'Programmers Point Indore delivers practical, job-oriented software engineering, Full Stack MERN, Python, Java, Data Science, Cloud, and QA Automation training across our two physical campuses in Bhawarkua and Vijay Nagar as well as live interactive hybrid batches.',
      highlights: [
        'Dual Physical Campuses: Bhawarkua HQ & Scheme 54 Vijay Nagar',
        '70% Hands-on Coding Labs with Gigabit Wi-Fi & Architect Mentoring',
        '500+ Active IT Hiring Partners Across Indore, Pune & Bangalore',
        '0% No-Cost EMI & Free 2-Day Classroom Demo Pass',
      ],
      whyLearnHere:
        'Indore’s rapidly growing IT corridor along Vijay Nagar, Crystal IT Park, and Super Corridor creates year-round demand for production-ready full-stack, data, and cloud engineers.',
      localTrainerIds: trainers.map((t) => t._id),
      localReviewIds: reviews.map((r) => r._id),
      localBatchIds: batches.map((b) => b._id),
      faqs: [
        {
          question: 'Where are Programmers Point physical campuses located in Indore?',
          answer:
            'We operate two physical campuses in Indore: our Headquarters at Bhawarkua Main Road (Near Tower Square, Opposite Apple Hospital, 452001) and our Vijay Nagar Campus at Scheme 54, PU4 Complex (Near Velocity III Mirage Cinema, 452010).',
          sequence: 1,
        },
        {
          question: 'Can I attend classroom sessions or switch to online batches in Indore?',
          answer:
            'Yes. Students enrolled in Indore can attend physical classroom lab sessions and access live interactive online backups with HD session recordings.',
          sequence: 2,
        },
      ],
      seo: {
        metaTitle: 'IT Training Institute in Indore | Software Courses & Placement — Programmers Point',
        metaDescription:
          'Join Programmers Point Indore at Bhawarkua & Vijay Nagar for classroom & hybrid courses in MERN Stack, Python, Java, Data Science & AWS with 100% placement support.',
        h1: 'IT Courses & Software Training Institute in Indore',
        canonicalUrl: 'https://programmerspoint.in/indore',
        robots: 'index, follow',
        indexingState: 'published_index',
        keywords: [
          'IT Training Institute in Indore',
          'Software Courses in Indore',
          'Full Stack Course Bhawarkua Indore',
          'Coding Classes Vijay Nagar Indore',
        ],
      },
      status: 'published',
      publishedAt: new Date(),
    });
    console.log('✅ Seeded City: Indore');
  }

  // Ensure the 2 genuine Indore centres from the existing codebase exist cleanly
  let bhawarkua = await TrainingCentre.findOne({ slug: 'indore-bhawarkua-hq' });
  if (!bhawarkua) {
    bhawarkua = await TrainingCentre.create({
      cityId: indore._id,
      name: 'Bhawarkua Campus (HQ Branch)',
      slug: 'indore-bhawarkua-hq',
      isHQ: true,
      addressLine: 'Near Tower Square, Bhawarkua Main Road, Opposite Apple Hospital, Indore, Madhya Pradesh',
      landmark: 'Opposite Apple Hospital, Tower Square',
      pincode: '452001',
      phone: '+91 93407 85115',
      email: 'info@programmerspoint.in',
      timings: 'Mon – Sat: 8:00 AM – 9:00 PM',
      facilities: ['Air-Conditioned Gigabit Coding Pods', 'Dual-Monitor Lab Stations', '1-on-1 Architect Mentor Desks', 'Placement Drive Room'],
      mapUrl: 'https://maps.google.com/?q=Programmers+Point+Bhawarkua+Indore',
      image: '/images/indore_center.png',
      geo: { lat: 22.6934, lng: 75.8679 },
      displayOrder: 1,
      status: 'active',
    });
    console.log('✅ Seeded TrainingCentre: Bhawarkua Campus (HQ Branch)');
  }

  let vijayNagar = await TrainingCentre.findOne({ slug: 'indore-vijay-nagar' });
  if (!vijayNagar) {
    vijayNagar = await TrainingCentre.create({
      cityId: indore._id,
      name: 'Vijay Nagar Campus',
      slug: 'indore-vijay-nagar',
      isHQ: false,
      addressLine: 'Scheme 54, PU4 Complex, Near Velocity III Mirage Cinema, Vijay Nagar, Indore, Madhya Pradesh',
      landmark: 'Near Velocity III Mirage Cinema, Scheme 54',
      pincode: '452010',
      phone: '+91 91118 80898',
      email: 'info@programmerspoint.in',
      timings: 'Mon – Sat: 8:00 AM – 9:00 PM',
      facilities: ['Corporate Tech Corridor Hub', 'High-Speed Coding Lab', 'Dedicated Mock Interview Lounge'],
      mapUrl: 'https://maps.google.com/?q=Programmers+Point+Vijay+Nagar+Indore',
      image: '/images/indore_center.png',
      geo: { lat: 22.7533, lng: 75.8937 },
      displayOrder: 2,
      status: 'active',
    });
    console.log('✅ Seeded TrainingCentre: Vijay Nagar Campus');
  }

  // Safely map published courses to Indore if not already mapped (non-destructive)
  const publishedCourseFilter: Record<string, any> = { status: { $in: ['published', 'active'] } };
  const publishedCourses = await Course.find(publishedCourseFilter).lean();
  let createdMappings = 0;

  for (const course of publishedCourses) {
    const exists = await CourseCityMapping.findOne({ courseId: course._id, cityId: indore._id });
    if (!exists) {
      await CourseCityMapping.create({
        courseId: course._id,
        cityId: indore._id,
        deliveryMode: 'hybrid',
        offlineAvailable: true,
        onlineAvailable: true,
        centreIds: [bhawarkua._id, vijayNagar._id],
        batchIds: batches.map((b) => b._id),
        localTrainerIds: trainers.map((t) => t._id),
        localReviewIds: reviews.map((r) => r._id),
        localIntroduction: `Learn ${course.name} in Indore through hands-on offline lab sessions at our Bhawarkua HQ & Vijay Nagar campuses or live hybrid batches.`,
        deliveryDetails: 'Available in both Classroom (Bhawarkua HQ & Scheme 54 Vijay Nagar) and Live Interactive Online formats.',
        useCustomFee: false,
        seo: {
          metaTitle: `${course.name} in Indore — Classroom & Hybrid Training | Programmers Point`,
          metaDescription: `Master ${course.name} in Indore at Programmers Point (Bhawarkua & Vijay Nagar). Hands-on live projects, 0% EMI, and 100% placement support.`,
          h1: `${course.name} in Indore`,
          canonicalUrl: `https://programmerspoint.in/indore/${course.slug}`,
          robots: 'index, follow',
          indexingState: 'published_index',
          keywords: [`${course.name} in Indore`, `${course.name} Indore`, `Programmers Point ${course.name}`],
        },
        status: 'published',
        publishedAt: new Date(),
      });
      createdMappings++;
    }
  }
  console.log(`✅ Verified Indore CourseCityMappings (created ${createdMappings} missing mappings).`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  (async () => {
    await mongoose.connect(MONGO_URI);
    await runSafeMultiCitySeed();
    await mongoose.disconnect();
    process.exit(0);
  })();
}
