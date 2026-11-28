import mongoose from 'mongoose';
import { Enquiry, IEnquiry } from '../models/Enquiry.js';
import { CreateEnquiryInput } from '../validations/enquiryValidation.js';
import { sendLeadNotificationEmail } from './emailService.js';

function toValidObjectId(id?: string): mongoose.Types.ObjectId | undefined {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return undefined;
  return new mongoose.Types.ObjectId(id);
}

export const generateLeadId = async (): Promise<string> => {
  const currentYear = new Date().getFullYear();
  const prefix = `LD-${currentYear}-`;

  const latestLead = await Enquiry.findOne({ leadId: new RegExp(`^${prefix}`) })
    .sort({ createdAt: -1 })
    .select('leadId')
    .lean();

  let nextSequence = 1;
  if (latestLead && latestLead.leadId) {
    const parts = latestLead.leadId.split('-');
    const lastNum = parseInt(parts[2] || '0', 10);
    if (!isNaN(lastNum)) {
      nextSequence = lastNum + 1;
    }
  }

  const paddedSequence = String(nextSequence).padStart(4, '0');
  return `${prefix}${paddedSequence}`;
};

export const createEnquiryRecord = async (
  input: CreateEnquiryInput,
  meta?: { ipAddress?: string; userAgent?: string }
): Promise<{ enquiry: IEnquiry; isDuplicate: boolean }> => {
  // 1. Spam honeypot detection
  if (input.honeypot && input.honeypot.trim() !== '') {
    throw new Error('Spam submission detected');
  }

  // 2. Duplicate submission protection: within last 10 minutes from same mobile number
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
  const existingRecent = await Enquiry.findOne({
    mobile: input.mobile,
    course: input.course,
    createdAt: { $gte: tenMinutesAgo },
  });

  if (existingRecent) {
    return { enquiry: existingRecent, isDuplicate: true };
  }

  // 3. Generate sequential lead ID
  const leadId = await generateLeadId();

  // 4. Save to MongoDB Atlas
  const enquiry = new Enquiry({
    leadId,
    fullName: input.fullName,
    mobile: input.mobile,
    email: input.email || undefined,
    course: input.course,
    intention: input.intention,
    learningMode: input.learningMode,
    graduationYear: input.graduationYear || undefined,
    landingPage: input.landingPage || input.sourceUrl || undefined,
    sourceUrl: input.sourceUrl || input.landingPage || undefined,
    courseId: toValidObjectId(input.courseId),
    cityId: toValidObjectId(input.cityId),
    courseCityMappingId: toValidObjectId(input.courseCityMappingId),
    trainingCentreId: toValidObjectId(input.trainingCentreId),
    deliveryMode: input.deliveryMode || input.learningMode || undefined,
    utmSource: input.utmSource || undefined,
    utmMedium: input.utmMedium || undefined,
    utmCampaign: input.utmCampaign || undefined,
    ipAddress: meta?.ipAddress,
    userAgent: meta?.userAgent,
  });

  await enquiry.save();

  // 5. Trigger email notification asynchronously
  sendLeadNotificationEmail(enquiry)
    .then(async (sent) => {
      if (sent) {
        await Enquiry.findByIdAndUpdate(enquiry._id, { emailNotificationSent: true });
      }
    })
    .catch((err) => console.error('Email notification background error:', err));

  return { enquiry, isDuplicate: false };
};
