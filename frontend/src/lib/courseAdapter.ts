import { FullStackCoursePageData, fullStackCourseData } from '@/data/fullStackCourseData';

export function adaptCourseData(courseDoc: any, cityPayload?: any): FullStackCoursePageData {
  if (!courseDoc) {
    return fullStackCourseData;
  }

  const city = cityPayload?.city || null;
  const mapping = cityPayload?.mapping || null;
  const cityCentres: any[] = Array.isArray(cityPayload?.centres) ? cityPayload.centres : [];
  const hasCity = Boolean(city && mapping);
  const effectiveOffline = hasCity ? Boolean(cityPayload.effectiveOfflineAvailable) : true;
  const effectiveOnline = hasCity ? Boolean(cityPayload.effectiveOnlineAvailable) : true;

  // Handle populated or raw batches (priority: mapping -> city -> course)
  const rawBatchSource =
    hasCity && Array.isArray(mapping.batchIds) && mapping.batchIds.length > 0 && (mapping.batchIds[0]?.name || mapping.batchIds[0]?.scheduleType)
      ? mapping.batchIds
      : hasCity && Array.isArray(city.localBatchIds) && city.localBatchIds.length > 0 && (city.localBatchIds[0]?.name || city.localBatchIds[0]?.scheduleType)
      ? city.localBatchIds
      : Array.isArray(courseDoc.batchIds) && courseDoc.batchIds.length > 0 && (courseDoc.batchIds[0]?.name || courseDoc.batchIds[0]?.scheduleType)
      ? courseDoc.batchIds
      : null;

  let batches = rawBatchSource
    ? rawBatchSource
        .filter((b: any) => (effectiveOffline ? true : b.mode === 'online' || b.mode === 'hybrid'))
        .map((b: any) => ({
          campus: !effectiveOffline && hasCity ? `${city.name} Live Online Cohort` : b.campus || b.name || 'Campus',
          type: !effectiveOffline ? 'Live Interactive Online' : b.scheduleType || b.type || 'Regular Weekday Track',
          location: !effectiveOffline && hasCity ? `${city.name} (Online Live + Cloud Labs)` : b.location || b.campus || 'Live Online',
          seatsStatus: b.fillingStatus || b.seatsStatus || 'Filling Fast',
          seatsColor: b.fillingStatus === 'Available' ? 'green' : 'amber',
          startDate: b.startDate
            ? /^\d{4}-\d{2}-\d{2}/.test(String(b.startDate))
              ? new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
              : String(b.startDate)
            : 'Upcoming Monday',
          timing: b.timeSlot || b.timing || '08:30 AM – 10:30 AM',
          tag: !effectiveOffline
            ? 'Live Online'
            : b.mode === 'hybrid'
            ? 'Hybrid / Offline'
            : b.mode === 'online'
            ? 'Live Online'
            : 'Classroom',
          note: b.isEnrollmentOpen !== false ? 'Limited seats per batch for personal mentor attention' : 'Waitlist only',
          reserveFee: '₹1,000 to hold seat',
        }))
    : courseDoc.batches && courseDoc.batches.length > 0 && !hasCity
    ? courseDoc.batches
    : fullStackCourseData.batches;

  if (hasCity && !effectiveOffline) {
    batches = batches.filter(
      (b: any) =>
        !String(b.campus).toLowerCase().includes('bhawarkua') &&
        !String(b.campus).toLowerCase().includes('vijay nagar')
    );
    if (batches.length === 0) {
      batches = [
        {
          campus: `${city.name} Morning Live Online`,
          type: 'Live Interactive Online',
          location: `Live Online for ${city.name} Learners`,
          seatsStatus: 'Open Now',
          seatsColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          startDate: 'Upcoming Monday',
          timing: '08:00 AM – 10:00 AM IST',
          tag: 'Live Online',
          note: 'Live 2-way interactive sessions + HD recordings',
          reserveFee: '₹1,000 to hold seat',
        },
        {
          campus: `${city.name} Evening Live Online`,
          type: 'Live Interactive Online',
          location: `Live Online for ${city.name} Learners`,
          seatsStatus: 'Filling Fast',
          seatsColor: 'text-brand-red bg-rose-50 border-rose-200',
          startDate: 'Upcoming Monday',
          timing: '07:30 PM – 09:30 PM IST',
          tag: 'Live Online',
          note: 'Evening schedule for college students & working pros',
          reserveFee: '₹1,000 to hold seat',
        },
        {
          campus: `${city.name} Weekend Live Online`,
          type: 'Live Interactive Online',
          location: `Live Online for ${city.name} Learners`,
          seatsStatus: '4 Seats Left',
          seatsColor: 'text-amber-700 bg-amber-50 border-amber-200',
          startDate: 'Upcoming Saturday',
          timing: '10:00 AM – 01:30 PM IST',
          tag: 'Live Online',
          note: 'Full weekend mentorship + cloud lab sandbox access',
          reserveFee: '₹1,000 to hold seat',
        },
      ];
    }
  } else if (hasCity && effectiveOffline && city.slug !== 'indore' && cityCentres.length > 0) {
    batches = batches.map((b: any, i: number) => ({
      ...b,
      campus:
        b.campus?.toLowerCase().includes('bhawarkua') || b.campus?.toLowerCase().includes('vijay nagar')
          ? cityCentres[i % cityCentres.length].name
          : b.campus,
      location:
        b.location?.toLowerCase().includes('indore') || b.location?.toLowerCase().includes('bhawarkua')
          ? cityCentres[i % cityCentres.length].addressLine
          : b.location,
    }));
  }

  // Handle populated trainer (priority: mapping -> city -> course)
  const leadTrainer =
    hasCity && Array.isArray(mapping.localTrainerIds) && mapping.localTrainerIds.length > 0 && mapping.localTrainerIds[0]?.name
      ? mapping.localTrainerIds[0]
      : hasCity && Array.isArray(city.localTrainerIds) && city.localTrainerIds.length > 0 && city.localTrainerIds[0]?.name
      ? city.localTrainerIds[0]
      : Array.isArray(courseDoc.trainerIds) && courseDoc.trainerIds.length > 0
      ? courseDoc.trainerIds[0]
      : null;

  const trainer = leadTrainer && leadTrainer.name
    ? {
        name: leadTrainer.name,
        role: leadTrainer.role || 'Principal Full Stack Architect',
        experience: leadTrainer.experience || '12+ Years Experience',
        badge: leadTrainer.isLeadTrainer ? 'Lead Technical Mentor' : 'Corporate Trainer',
        quote: leadTrainer.bio || fullStackCourseData.trainer.quote,
        stats: [
          { value: `${leadTrainer.experience || '12+'}`, label: 'Industry Exp' },
          { value: `${leadTrainer.studentsTrained || '10,000'}+`, label: 'Engineers Mentored' },
          { value: `${leadTrainer.rating || '4.95'} / 5`, label: 'Student Rating' },
        ],
        image: leadTrainer.photo || fullStackCourseData.trainer.image,
      }
    : courseDoc.trainer && courseDoc.trainer.name
    ? courseDoc.trainer
    : fullStackCourseData.trainer;

  // Handle reviews (priority: mapping.localReviewIds -> city.localReviewIds -> course.reviewIds)
  const reviewSource =
    hasCity && Array.isArray(mapping.localReviewIds) && mapping.localReviewIds.length > 0 && mapping.localReviewIds[0]?.quote
      ? mapping.localReviewIds
      : hasCity && Array.isArray(city.localReviewIds) && city.localReviewIds.length > 0 && city.localReviewIds[0]?.quote
      ? city.localReviewIds
      : Array.isArray(courseDoc.reviewIds) && courseDoc.reviewIds.length > 0 && courseDoc.reviewIds[0]?.quote
      ? courseDoc.reviewIds
      : null;

  const reviews = reviewSource
    ? reviewSource.map((r: any) => ({
        name: r.name,
        initials: r.initials || r.name.slice(0, 2).toUpperCase(),
        batchAndRole: r.batchAndRole || `${r.placementCompany ? 'Placed at ' + r.placementCompany : 'Alumni'}`,
        quote: r.quote,
        rating: r.rating || 5,
      }))
    : courseDoc.reviews && courseDoc.reviews.length > 0
    ? courseDoc.reviews
    : fullStackCourseData.reviews;

  // Handle hiring partners from populated companyIds
  const populatedPartners = Array.isArray(courseDoc.companyIds) && courseDoc.companyIds.length > 0 && (courseDoc.companyIds[0]?.companyName || courseDoc.companyIds[0]?.name)
    ? courseDoc.companyIds.map((c: any) => ({
        name: c.companyName || c.name,
        src: c.logoUrl || '',
        logoUrl: c.logoUrl || '',
        tier: c.tier || 'regular',
      }))
    : null;

  // City overview & delivery cards override
  const defaultOverviewCards =
    courseDoc.overviewCards?.campusHub?.title || courseDoc.overviewCards?.learningModes?.title
      ? {
          campusHub: {
            badge: courseDoc.overviewCards?.campusHub?.badge || fullStackCourseData.overviewCards?.campusHub?.badge,
            title: courseDoc.overviewCards?.campusHub?.title || fullStackCourseData.overviewCards?.campusHub?.title,
            description: courseDoc.overviewCards?.campusHub?.description || fullStackCourseData.overviewCards?.campusHub?.description,
            features: courseDoc.overviewCards?.campusHub?.features || fullStackCourseData.overviewCards?.campusHub?.features,
          },
          learningModes: {
            badge: courseDoc.overviewCards?.learningModes?.badge || fullStackCourseData.overviewCards?.learningModes?.badge,
            title: courseDoc.overviewCards?.learningModes?.title || fullStackCourseData.overviewCards?.learningModes?.title,
            description: courseDoc.overviewCards?.learningModes?.description || fullStackCourseData.overviewCards?.learningModes?.description,
            counsellorText: courseDoc.overviewCards?.learningModes?.counsellorText || fullStackCourseData.overviewCards?.learningModes?.counsellorText,
          },
        }
      : fullStackCourseData.overviewCards;

  const overviewCards = hasCity
    ? effectiveOffline && cityCentres.length > 0
      ? {
          campusHub: {
            badge: `PHYSICAL TRAINING CENTRES IN ${city.name.toUpperCase()}`,
            title: cityCentres.map((c: any) => c.name).join(' & '),
            description:
              mapping.deliveryDetails ||
              cityCentres.map((c: any) => `${c.name}: ${c.addressLine}${c.pincode ? ' - ' + c.pincode : ''}`).join(' • '),
            features: [
              cityCentres[0]?.timings || 'Mon – Sat: 8 AM – 9 PM',
              cityCentres[0]?.phone || '+91 93407 85115',
            ],
          },
          learningModes: {
            badge: effectiveOnline ? 'HYBRID CLASSROOM + ONLINE' : 'CLASSROOM LAB TRAINING',
            title: effectiveOnline
              ? `Offline Classroom in ${city.name} & Live Online`
              : `In-Person Classroom Labs in ${city.name}`,
            description:
              mapping.deliveryDetails ||
              `Attend hands-on lab sessions at our ${city.name} centre${
                effectiveOnline ? ' or join live 2-way interactive online sessions with HD recordings.' : '.'
              }`,
            counsellorText: `Talk to ${city.name} academic counsellor →`,
          },
        }
      : {
          campusHub: {
            badge: `LIVE ONLINE TRAINING FOR ${city.name.toUpperCase()}`,
            title: `100% Live Interactive Online Labs (${city.name})`,
            description:
              mapping.deliveryDetails ||
              `Delivered exclusively through live 2-way instructor-led online cohorts for ${city.name}, ${city.state} with real-time code reviews, cloud lab sandboxes, and lifetime HD session recordings.`,
            features: ['Live 2-Way Mentor Sessions', 'Cloud Sandboxes & Recordings'],
          },
          learningModes: {
            badge: 'ONLINE ONLY DELIVERY',
            title: 'Live Instructor-Led Online & Cloud Labs',
            description: `Weekday and weekend online cohorts accessible from anywhere in ${city.name} with 1-on-1 doubt resolution and placement support.`,
            counsellorText: `Get ${city.name} online batch schedule →`,
          },
        }
    : defaultOverviewCards;

  // Fee override handling
  const baseFee =
    hasCity && mapping.useCustomFee && mapping.feeOverride?.baseFee
      ? mapping.feeOverride.baseFee
      : courseDoc.feesAndEmi?.baseFee || fullStackCourseData.feesAndEmi.baseFee;
  const discountedFee =
    hasCity && mapping.useCustomFee && mapping.feeOverride?.discountedFee
      ? mapping.feeOverride.discountedFee
      : courseDoc.feesAndEmi?.discountedFee || fullStackCourseData.feesAndEmi.discountedFee;
  const discountPercent =
    baseFee > 0 && discountedFee < baseFee
      ? Math.round(((baseFee - discountedFee) / baseFee) * 100)
      : courseDoc.feesAndEmi?.discountPercent || fullStackCourseData.feesAndEmi.discountPercent;

  // Merge local FAQs cleanly before master course FAQs
  const masterFaqs = courseDoc.faqs && courseDoc.faqs.length > 0 ? courseDoc.faqs : fullStackCourseData.faqs;
  const mergedFaqs =
    hasCity && Array.isArray(mapping.localFaqs) && mapping.localFaqs.length > 0
      ? [...mapping.localFaqs, ...masterFaqs]
      : masterFaqs;

  const resolvedTitle = hasCity
    ? mapping.seo?.h1 || `${courseDoc.name || fullStackCourseData.hero.title} in ${city.name}`
    : courseDoc.hero?.title || courseDoc.name || fullStackCourseData.hero.title;

  return {
    _id: courseDoc._id ? String(courseDoc._id) : undefined,
    slug: courseDoc.slug || fullStackCourseData.slug,
    name: courseDoc.name || fullStackCourseData.name,
    metaTitle: hasCity
      ? mapping.seo?.metaTitle || `${courseDoc.name} in ${city.name} | Programmers Point`
      : courseDoc.seo?.metaTitle || fullStackCourseData.metaTitle,
    metaDescription: hasCity
      ? mapping.seo?.metaDescription || mapping.localIntroduction || courseDoc.seo?.metaDescription || fullStackCourseData.metaDescription
      : courseDoc.seo?.metaDescription || fullStackCourseData.metaDescription,
    canonicalUrl: hasCity
      ? mapping.seo?.canonicalUrl || `https://programmerspoint.in/${city.slug}/${courseDoc.slug}`
      : courseDoc.seo?.canonicalUrl || `https://programmerspoint.in/courses/${courseDoc.slug}`,
    syllabusPdfUrl: courseDoc.syllabusPdfUrl || courseDoc.hero?.brochurePdfUrl || fullStackCourseData.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
    availableCities: courseDoc.availableCities || [],
    relatedCourses: hasCity ? cityPayload?.otherCoursesInCity || [] : courseDoc.relatedCourses || [],
    relatedBlogs: hasCity ? cityPayload?.relatedBlogs || [] : courseDoc.relatedBlogs || [],
    cityContext: hasCity
      ? {
          courseId: courseDoc._id ? String(courseDoc._id) : undefined,
          cityId: String(city._id),
          cityName: city.name,
          citySlug: city.slug,
          state: city.state,
          courseCityMappingId: String(mapping._id),
          offlineAvailable: effectiveOffline,
          onlineAvailable: effectiveOnline,
          deliveryMode: mapping.deliveryMode,
          centres: cityCentres,
          deliveryDetails: mapping.deliveryDetails,
          ctaText: mapping.ctaText,
        }
      : undefined,
    hero: {
      badge: hasCity
        ? `• ${city.name.toUpperCase()}, ${city.state.toUpperCase()} • ${
            effectiveOffline ? (effectiveOnline ? 'CLASSROOM & LIVE ONLINE' : 'CLASSROOM TRAINING') : 'LIVE INTERACTIVE ONLINE'
          }`
        : courseDoc.hero?.badge || fullStackCourseData.hero.badge,
      title: resolvedTitle,
      highlightedTitle: hasCity ? '' : courseDoc.hero?.highlightedTitle || fullStackCourseData.hero.highlightedTitle,
      tagline: hasCity && mapping.localIntroduction
        ? mapping.localIntroduction
        : courseDoc.hero?.tagline || courseDoc.tagline || fullStackCourseData.hero.tagline,
      syllabusPdfUrl: courseDoc.syllabusPdfUrl || courseDoc.hero?.brochurePdfUrl || fullStackCourseData.hero.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
      stats: courseDoc.hero?.stats && courseDoc.hero.stats.length > 0 ? courseDoc.hero.stats : fullStackCourseData.hero.stats,
      mobileBadge: hasCity ? `${city.name.toUpperCase()} PROGRAM` : courseDoc.hero?.mobileBadge || fullStackCourseData.hero.mobileBadge,
      mobileUrgentBanner: hasCity
        ? `${effectiveOffline ? 'Classroom & Online' : 'Live Online'} Batches Starting Soon in ${city.name}`
        : courseDoc.hero?.mobileUrgentBanner || fullStackCourseData.hero.mobileUrgentBanner,
      mobileRatingText: courseDoc.hero?.mobileRatingText || fullStackCourseData.hero.mobileRatingText,
      mobileCards: courseDoc.hero?.mobileCards && courseDoc.hero.mobileCards.length > 0 ? courseDoc.hero.mobileCards : fullStackCourseData.hero.mobileCards,
    },
    quickFacts: courseDoc.quickFacts && courseDoc.quickFacts.length > 0 ? courseDoc.quickFacts : fullStackCourseData.quickFacts,
    overviewCards,
    batches,
    feesAndEmi: {
      baseFee,
      discountedFee,
      discountPercent,
      emiTenures: courseDoc.feesAndEmi?.emiTenures && courseDoc.feesAndEmi.emiTenures.length > 0 ? courseDoc.feesAndEmi.emiTenures : fullStackCourseData.feesAndEmi.emiTenures,
      paymentPlans: courseDoc.feesAndEmi?.paymentPlans && courseDoc.feesAndEmi.paymentPlans.length > 0 ? courseDoc.feesAndEmi.paymentPlans : fullStackCourseData.feesAndEmi.paymentPlans,
    },
    whyLearnHeader: courseDoc.whyLearnHeader?.title
      ? {
          tag: courseDoc.whyLearnHeader.tag || fullStackCourseData.whyLearnHeader?.tag,
          title: courseDoc.whyLearnHeader.title || fullStackCourseData.whyLearnHeader?.title,
          description: courseDoc.whyLearnHeader.description || fullStackCourseData.whyLearnHeader?.description,
        }
      : fullStackCourseData.whyLearnHeader,
    whyLearn: courseDoc.whyLearn && courseDoc.whyLearn.length > 0 ? courseDoc.whyLearn : fullStackCourseData.whyLearn,
    technologies: courseDoc.technologies && courseDoc.technologies.length > 0 ? courseDoc.technologies : fullStackCourseData.technologies,
    roadmapHeader: courseDoc.roadmapHeader?.title
      ? {
          tag: courseDoc.roadmapHeader.tag || fullStackCourseData.roadmapHeader?.tag,
          title: courseDoc.roadmapHeader.title || fullStackCourseData.roadmapHeader?.title,
          description: courseDoc.roadmapHeader.description || fullStackCourseData.roadmapHeader?.description,
        }
      : fullStackCourseData.roadmapHeader,
    roadmap: courseDoc.roadmap && courseDoc.roadmap.length > 0 ? courseDoc.roadmap : fullStackCourseData.roadmap,
    curriculum: courseDoc.curriculum && courseDoc.curriculum.length > 0 ? courseDoc.curriculum : fullStackCourseData.curriculum,
    capstoneProjects: courseDoc.capstoneProjects && courseDoc.capstoneProjects.length > 0 ? courseDoc.capstoneProjects : fullStackCourseData.capstoneProjects,
    certification: {
      badge: courseDoc.certification?.badge || fullStackCourseData.certification.badge,
      title: courseDoc.certification?.title || fullStackCourseData.certification.title,
      description: courseDoc.certification?.description || fullStackCourseData.certification.description,
      features: courseDoc.certification?.features && courseDoc.certification.features.length > 0
        ? courseDoc.certification.features
        : fullStackCourseData.certification.features,
      buttonText: courseDoc.certification?.buttonText || fullStackCourseData.certification.buttonText,
      certificateImage: courseDoc.certification?.certificateImage || '',
      isoText: courseDoc.certification?.isoText || fullStackCourseData.certification.isoText,
      certificateRole: courseDoc.certification?.certificateRole || fullStackCourseData.certification.certificateRole,
      credentialId: courseDoc.certification?.credentialId || fullStackCourseData.certification.credentialId,
      accreditedBody: courseDoc.certification?.accreditedBody || fullStackCourseData.certification.accreditedBody,
    },
    audienceHeader: courseDoc.audienceHeader?.title
      ? {
          tag: courseDoc.audienceHeader.tag || fullStackCourseData.audienceHeader?.tag,
          title: courseDoc.audienceHeader.title || fullStackCourseData.audienceHeader?.title,
          description: courseDoc.audienceHeader.description || fullStackCourseData.audienceHeader?.description,
        }
      : fullStackCourseData.audienceHeader,
    whoShouldJoin: courseDoc.whoShouldJoin && courseDoc.whoShouldJoin.length > 0 ? courseDoc.whoShouldJoin : fullStackCourseData.whoShouldJoin,
    pedagogy: courseDoc.pedagogy && courseDoc.pedagogy.length > 0 ? courseDoc.pedagogy : fullStackCourseData.pedagogy,
    trainer,
    placement: {
      roles: courseDoc.placement?.roles && courseDoc.placement.roles.length > 0 ? courseDoc.placement.roles : fullStackCourseData.placement.roles,
      hiringPartnersCount: courseDoc.placement?.hiringPartnersCount || fullStackCourseData.placement.hiringPartnersCount,
      placementSupport: courseDoc.placement?.placementSupport || fullStackCourseData.placement.placementSupport,
      hiringPartnersHeading: courseDoc.placement?.hiringPartnersHeading || fullStackCourseData.placement.hiringPartnersHeading,
      hiringPartnersTag: courseDoc.placement?.hiringPartnersTag || fullStackCourseData.placement.hiringPartnersTag,
      hiringPartners: populatedPartners || fullStackCourseData.placement.hiringPartners,
    },
    corporateOffers: {
      corporate: {
        badge: courseDoc.corporateOffers?.corporate?.badge || fullStackCourseData.corporateOffers.corporate.badge,
        title: courseDoc.corporateOffers?.corporate?.title || fullStackCourseData.corporateOffers.corporate.title,
        desc: courseDoc.corporateOffers?.corporate?.desc || fullStackCourseData.corporateOffers.corporate.desc,
        highlights: courseDoc.corporateOffers?.corporate?.highlights && courseDoc.corporateOffers.corporate.highlights.length > 0
          ? courseDoc.corporateOffers.corporate.highlights
          : fullStackCourseData.corporateOffers.corporate.highlights,
        trustedBy: courseDoc.corporateOffers?.corporate?.trustedBy || fullStackCourseData.corporateOffers.corporate.trustedBy,
        buttonText: courseDoc.corporateOffers?.corporate?.buttonText || fullStackCourseData.corporateOffers.corporate.buttonText,
      },
      groupDiscount: {
        badge: courseDoc.corporateOffers?.groupDiscount?.badge || fullStackCourseData.corporateOffers.groupDiscount.badge,
        title: courseDoc.corporateOffers?.groupDiscount?.title || fullStackCourseData.corporateOffers.groupDiscount.title,
        desc: courseDoc.corporateOffers?.groupDiscount?.desc || fullStackCourseData.corporateOffers.groupDiscount.desc,
        tiers: courseDoc.corporateOffers?.groupDiscount?.tiers && courseDoc.corporateOffers.groupDiscount.tiers.length > 0
          ? courseDoc.corporateOffers.groupDiscount.tiers
          : fullStackCourseData.corporateOffers.groupDiscount.tiers,
        instantQuoteText: courseDoc.corporateOffers?.groupDiscount?.instantQuoteText || fullStackCourseData.corporateOffers.groupDiscount.instantQuoteText,
        buttonText: courseDoc.corporateOffers?.groupDiscount?.buttonText || fullStackCourseData.corporateOffers.groupDiscount.buttonText,
      },
    },
    finalCta: hasCity
      ? {
          badge: `ADMISSIONS OPEN IN ${city.name.toUpperCase()}`,
          title: `Launch Your ${courseDoc.name} Career in ${city.name}`,
          description:
            mapping.localIntroduction ||
            `Enroll in Programmers Point's ${courseDoc.name} cohort in ${city.name}. Gain hands-on project mentorship, live code reviews, and 100% placement support.`,
          benefits: effectiveOffline
            ? ['2-Day Free Demo Sessions', '0% Interest No-Cost EMI', `Genuine Training Centre in ${city.name}`]
            : ['Free Live Demo Session', '0% Interest No-Cost EMI', `100% Live Interactive Online (${city.name})`],
          formTitle: courseDoc.finalCta?.formTitle || fullStackCourseData.finalCta?.formTitle,
          formSubtitle: effectiveOffline
            ? `Reserve your free demo pass in ${city.name}.`
            : `Reserve your complimentary live online demo pass from ${city.name}.`,
          formButtonText: mapping.ctaText || courseDoc.finalCta?.formButtonText || fullStackCourseData.finalCta?.formButtonText,
        }
      : {
          badge: courseDoc.finalCta?.badge || fullStackCourseData.finalCta?.badge,
          title: courseDoc.finalCta?.title || fullStackCourseData.finalCta?.title,
          description: courseDoc.finalCta?.description || fullStackCourseData.finalCta?.description,
          benefits: courseDoc.finalCta?.benefits && courseDoc.finalCta.benefits.length > 0
            ? courseDoc.finalCta.benefits
            : fullStackCourseData.finalCta?.benefits,
          formTitle: courseDoc.finalCta?.formTitle || fullStackCourseData.finalCta?.formTitle,
          formSubtitle: courseDoc.finalCta?.formSubtitle || fullStackCourseData.finalCta?.formSubtitle,
          formButtonText: courseDoc.finalCta?.formButtonText || fullStackCourseData.finalCta?.formButtonText,
        },
    reviews,
    faqs: mergedFaqs,
  };
}
