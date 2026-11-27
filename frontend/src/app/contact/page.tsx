import React from 'react';
import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import LeadForm from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Contact Programmers Point Indore | Bhawarkua Tower Square',
  description:
    'Contact Programmers Point in Indore for demo bookings, course fee details, and admissions. Call +91 93407 85115 or visit our Bhawarkua campus.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="pt-6">
      {/* Hero Strip */}
      <div className="bg-pp-blue text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-3">Contact Us</h1>
        <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
          Visit our Indore campus or get in touch for course counselling, batch schedules, and fee details.
        </p>
      </div>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Contact Info (5 cols) */}
            <div className="lg:col-span-5 text-left space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-pp-maroon bg-pp-maroon-pale px-3 py-1 rounded-full mb-3 inline-block">
                  Campus Address
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-pp-text mb-4">
                  Visit Our Indore Headquarters
                </h2>
                <p className="text-sm text-pp-text-muted leading-relaxed">
                  Located at the heart of Indore’s student education hub at Bhawarkua Tower Square. Easily accessible from all parts of the city.
                </p>
              </div>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <MapPin className="w-5 h-5 text-pp-maroon shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-pp-text">Address</h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Bhawarkua Main Road, Near Tower Square, Indore, Madhya Pradesh 452001
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-pp-text">Call Admissions Desk</h3>
                    <a href="tel:+919340785115" className="text-xs font-bold text-pp-blue hover:underline">
                      +91 93407 85115
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-pp-text">WhatsApp Support</h3>
                    <a
                      href="https://wa.me/919340785115"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-emerald-600 hover:underline"
                    >
                      Chat on WhatsApp (+91 93407 85115)
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-pp-text">Email Enquiries</h3>
                    <a href="mailto:info@programmerspoint.in" className="text-xs text-slate-700 hover:underline">
                      info@programmerspoint.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-pp-bg border border-pp-border">
                  <Clock className="w-5 h-5 text-pp-maroon shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-pp-text">Center Timings</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Monday to Saturday: 8:00 AM – 8:00 PM<br />
                      Sunday: 10:00 AM – 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-pp-border shadow-xl text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pp-blue bg-pp-blue-pale px-3 py-1 rounded-full mb-3 inline-block">
                Online Inquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-pp-text mb-2">
                Send Us a Direct Message
              </h2>
              <p className="text-xs sm:text-sm text-pp-text-muted mb-6">
                Our admissions advisor will connect with you via phone or WhatsApp with complete fee structures and batch schedules.
              </p>

              <LeadForm
                buttonText="Send Admission Enquiry"
                intention="general"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
