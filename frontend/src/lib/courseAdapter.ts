import { FullStackCoursePageData, fullStackCourseData } from '@/data/fullStackCourseData';

export function adaptCourseData(courseDoc: any): FullStackCoursePageData {
  if (!courseDoc) {
    return fullStackCourseData;
  }

  // Handle populated or raw batches
  const batches = Array.isArray(courseDoc.batchIds) && courseDoc.batchIds.length > 0 && courseDoc.batchIds[0]?.scheduleType
    ? courseDoc.batchIds.map((b: any) => ({
        campus: b.campus || 'Indore Campus',
        type: b.scheduleType || 'Regular Weekday Track',
        location: b.location || 'Bhawarkua HQ / Online',
        seatsStatus: b.fillingStatus || 'Filling Fast',
        seatsColor: b.fillingStatus === 'Available' ? 'green' : 'amber',
        startDate: b.startDate ? new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Upcoming Monday',
        timing: b.timeSlot || '08:30 AM – 10:30 AM',
        tag: b.mode === 'hybrid' ? 'Hybrid / Offline' : b.mode === 'online' ? 'Live Online' : 'Classroom',
        note: b.isEnrollmentOpen ? 'Limited seats per batch for personal mentor attention' : 'Waitlist only',
        reserveFee: '₹1,000 to hold seat',
      }))
    : courseDoc.batches && courseDoc.batches.length > 0
    ? courseDoc.batches
    : fullStackCourseData.batches;

  // Handle populated trainer
  const leadTrainer = Array.isArray(courseDoc.trainerIds) && courseDoc.trainerIds.length > 0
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

  // Handle reviews
  const reviews = Array.isArray(courseDoc.reviewIds) && courseDoc.reviewIds.length > 0 && courseDoc.reviewIds[0]?.quote
    ? courseDoc.reviewIds.map((r: any) => ({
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

  return {
    slug: courseDoc.slug || fullStackCourseData.slug,
    name: courseDoc.name || fullStackCourseData.name,
    metaTitle: courseDoc.seo?.metaTitle || fullStackCourseData.metaTitle,
    metaDescription: courseDoc.seo?.metaDescription || fullStackCourseData.metaDescription,
    canonicalUrl: courseDoc.seo?.canonicalUrl || `https://programmerspoint.in/courses/${courseDoc.slug}`,
    syllabusPdfUrl: courseDoc.syllabusPdfUrl || courseDoc.hero?.brochurePdfUrl || fullStackCourseData.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
    hero: {
      badge: courseDoc.hero?.badge || fullStackCourseData.hero.badge,
      title: courseDoc.hero?.title || courseDoc.name || fullStackCourseData.hero.title,
      highlightedTitle: courseDoc.hero?.highlightedTitle || fullStackCourseData.hero.highlightedTitle,
      tagline: courseDoc.hero?.tagline || courseDoc.tagline || fullStackCourseData.hero.tagline,
      syllabusPdfUrl: courseDoc.syllabusPdfUrl || courseDoc.hero?.brochurePdfUrl || fullStackCourseData.hero.syllabusPdfUrl || '/downloads/full-stack-web-development-syllabus.pdf',
      stats: courseDoc.hero?.stats && courseDoc.hero.stats.length > 0 ? courseDoc.hero.stats : fullStackCourseData.hero.stats,
      mobileBadge: courseDoc.hero?.mobileBadge || fullStackCourseData.hero.mobileBadge,
      mobileUrgentBanner: courseDoc.hero?.mobileUrgentBanner || fullStackCourseData.hero.mobileUrgentBanner,
      mobileRatingText: courseDoc.hero?.mobileRatingText || fullStackCourseData.hero.mobileRatingText,
      mobileCards: courseDoc.hero?.mobileCards && courseDoc.hero.mobileCards.length > 0 ? courseDoc.hero.mobileCards : fullStackCourseData.hero.mobileCards,
    },
    quickFacts: courseDoc.quickFacts && courseDoc.quickFacts.length > 0 ? courseDoc.quickFacts : fullStackCourseData.quickFacts,
    overviewCards: courseDoc.overviewCards?.campusHub?.title || courseDoc.overviewCards?.learningModes?.title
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
      : fullStackCourseData.overviewCards,
    batches,
    feesAndEmi: {
      baseFee: courseDoc.feesAndEmi?.baseFee || fullStackCourseData.feesAndEmi.baseFee,
      discountedFee: courseDoc.feesAndEmi?.discountedFee || fullStackCourseData.feesAndEmi.discountedFee,
      discountPercent: courseDoc.feesAndEmi?.discountPercent || fullStackCourseData.feesAndEmi.discountPercent,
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
    finalCta: {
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
    faqs: courseDoc.faqs && courseDoc.faqs.length > 0 ? courseDoc.faqs : fullStackCourseData.faqs,
  };
}
