import nodemailer, { Transporter } from 'nodemailer';
import { ENV } from '../config/env.js';
import { IEnquiry } from '../models/Enquiry.js';

let transporter: Transporter | null = null;

const getTransporter = (): Transporter => {
  if (!transporter) {
    if (ENV.SMTP_HOST && ENV.SMTP_USER) {
      transporter = nodemailer.createTransport({
        host: ENV.SMTP_HOST,
        port: ENV.SMTP_PORT,
        secure: ENV.SMTP_SECURE,
        auth: {
          user: ENV.SMTP_USER,
          pass: ENV.SMTP_PASS,
        },
      });
    } else {
      // In development or if SMTP is unconfigured, create a mock or JSON transport
      transporter = nodemailer.createTransport({
        streamTransport: true,
        newline: 'unix',
        buffer: true,
      });
    }
  }
  return transporter;
};

export const sendLeadNotificationEmail = async (enquiry: IEnquiry): Promise<boolean> => {
  try {
    const client = getTransporter();

    const intentionLabels: Record<string, string> = {
      demo: 'Book Free Demo',
      fees: 'Course Fees & Details Enquiry',
      counselling: 'Career Counselling Request',
      corporate: 'Corporate Training Enquiry',
      general: 'General Enquiry',
      syllabus: 'Syllabus PDF Download & Curriculum Access',
    };

    const formattedIntention = intentionLabels[enquiry.intention] || enquiry.intention;
    const formattedDate = new Date(enquiry.createdAt).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f8fc; margin: 0; padding: 20px; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
    .header { background: linear-gradient(135deg, #00468E 0%, #0757A6 100%); padding: 24px; color: #ffffff; }
    .header h2 { margin: 0; font-size: 22px; font-weight: 700; }
    .badge { display: inline-block; background: #B12A23; color: #ffffff; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px; margin-top: 8px; text-transform: uppercase; }
    .body { padding: 24px; color: #17233B; font-size: 15px; line-height: 1.6; }
    .field-row { display: flex; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }
    .field-label { width: 160px; font-weight: 600; color: #64748b; font-size: 14px; }
    .field-value { flex: 1; font-weight: 600; color: #0f172a; }
    .action-band { margin-top: 24px; padding: 16px; background: #eaf1ff; border-radius: 8px; text-align: center; }
    .btn { display: inline-block; background: #00468E; color: #ffffff !important; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: 700; margin: 4px; }
    .btn-wa { background: #25d366; }
    .footer { padding: 16px 24px; background: #f8fafc; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h2>🔥 New Lead Alert — Programmers Point</h2>
      <span class="badge">${formattedIntention}</span>
    </div>
    <div class="body">
      <div class="field-row">
        <span class="field-label">Lead ID:</span>
        <span class="field-value">${enquiry.leadId}</span>
      </div>
      <div class="field-row">
        <span class="field-label">Student Name:</span>
        <span class="field-value">${enquiry.fullName}</span>
      </div>
      <div class="field-row">
        <span class="field-label">Mobile Number:</span>
        <span class="field-value"><strong><a href="tel:+91${enquiry.mobile}">+91 ${enquiry.mobile}</a></strong></span>
      </div>
      ${enquiry.email ? `
      <div class="field-row">
        <span class="field-label">Email Address:</span>
        <span class="field-value"><a href="mailto:${enquiry.email}">${enquiry.email}</a></span>
      </div>` : ''}
      <div class="field-row">
        <span class="field-label">Course Selected:</span>
        <span class="field-value" style="color: #00468E;">${enquiry.course}</span>
      </div>
      <div class="field-row">
        <span class="field-label">Learning Mode:</span>
        <span class="field-value" style="text-transform: capitalize;">${enquiry.learningMode}</span>
      </div>
      ${enquiry.graduationYear ? `
      <div class="field-row">
        <span class="field-label">Graduation Year:</span>
        <span class="field-value">${enquiry.graduationYear}</span>
      </div>` : ''}
      <div class="field-row">
        <span class="field-label">Submission Time:</span>
        <span class="field-value">${formattedDate}</span>
      </div>
      ${enquiry.landingPage ? `
      <div class="field-row">
        <span class="field-label">Landing Page:</span>
        <span class="field-value">${enquiry.landingPage}</span>
      </div>` : ''}
      ${enquiry.utmSource ? `
      <div class="field-row">
        <span class="field-label">Campaign / UTM:</span>
        <span class="field-value">${enquiry.utmSource} / ${enquiry.utmMedium || '-'} / ${enquiry.utmCampaign || '-'}</span>
      </div>` : ''}

      <div class="action-band">
        <p style="margin: 0 0 12px 0; font-weight: 600;">Immediate Follow-up Actions:</p>
        <a href="tel:+91${enquiry.mobile}" class="btn">📞 Call Student</a>
        <a href="https://wa.me/91${enquiry.mobile}?text=${encodeURIComponent(`Hi ${enquiry.fullName}, greetings from Programmers Point Indore! Regarding your inquiry for ${enquiry.course}...`)}" class="btn btn-wa">💬 WhatsApp Student</a>
      </div>
    </div>
    <div class="footer">
      This is an automated priority lead notification from Programmers Point Enterprise Lead System.
    </div>
  </div>
</body>
</html>
    `;

    await client.sendMail({
      from: ENV.EMAIL_FROM,
      to: ENV.NOTIFICATION_EMAIL,
      subject: `🚨 [Lead ${enquiry.leadId}] ${enquiry.fullName} — ${enquiry.course} (${formattedIntention})`,
      html: htmlContent,
    });

    console.log(`📧 Lead email notification generated for ${enquiry.leadId}`);
    return true;
  } catch (error) {
    console.error('❌ Failed to dispatch email notification:', error);
    return false;
  }
};
