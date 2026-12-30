import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface ContactFooterProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenAdmission }) => {
  const mapQuery = encodeURIComponent('Fardahani, Pachganwa, Gorakhpur, Uttar Pradesh');

  return (
    <>
      {/* Contact & Campus Location */}
      <section id="contact" className="py-20 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E5A93C]">
                  Visit Our Campus
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                  We’d Love to Welcome Your Family
                </h2>
                <p className="text-[#B8C4D4] mt-3 text-sm sm:text-base leading-relaxed">
                  Drop by our Fardahani, Pachganwa campus for a guided tour or connect with our
                  admissions desk directly on phone or WhatsApp.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 bg-white/6 p-4 rounded-2xl border border-white/10">
                  <MapPin className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#B8C4D4] uppercase tracking-wider font-semibold">
                      Campus Address
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      {SCHOOL_INFO.name}
                    </div>
                    <div className="text-sm text-[#D5DCE6]">{SCHOOL_INFO.address}</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${SCHOOL_INFO.admissionsPhone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-3 bg-white/6 hover:bg-white/10 p-4 rounded-2xl border border-white/10 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] text-[#B8C4D4] uppercase font-semibold">
                        Admissions Desk
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {SCHOOL_INFO.admissionsPhone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="flex items-start gap-3 bg-white/6 hover:bg-white/10 p-4 rounded-2xl border border-white/10 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#B8C4D4] uppercase font-semibold">
                        Email
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5 break-all">
                        {SCHOOL_INFO.email}
                      </div>
                    </div>
                  </a>
                </div>

                <div className="flex items-start gap-3.5 bg-white/6 p-4 rounded-2xl border border-white/10">
                  <Clock className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm space-y-1">
                    <div>
                      <span className="text-[#B8C4D4]">School Timings:</span>{' '}
                      <strong className="text-white">{SCHOOL_INFO.timings}</strong>
                    </div>
                    <div>
                      <span className="text-[#B8C4D4]">Office &amp; Visits:</span>{' '}
                      <strong className="text-white">{SCHOOL_INFO.officeHours}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Map */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[340px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl relative bg-[#16325C]">
                <iframe
                  title="Magnum Opus School Location Map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="w-full h-full min-h-[340px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#0B1F3A] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg border border-white/20 hover:bg-[#16325C]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#E5A93C]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#071528] text-[#B8C4D4] py-10 border-t border-white/10 pb-24 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="text-center md:text-left">
            <span className="font-display font-bold text-white text-base">
              {SCHOOL_INFO.name}
            </span>{' '}
            <span className="mx-2 text-white/30">•</span>
            <span>Fardahani, Pachganwa, Gorakhpur (U.P.)</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#academics" className="hover:text-white transition-colors">
              Academics
            </a>
            <a href="#fees" className="hover:text-white transition-colors">
              Fees
            </a>
            <a href="#notices" className="hover:text-white transition-colors">
              Notices
            </a>
            <a href="#disclosure" className="hover:text-white transition-colors">
              Disclosure
            </a>
          </div>
          <div className="text-xs text-[#8A97A8]">
            © {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Conversion Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B1F3A]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 flex items-center gap-2">
        <a
          href={`tel:${SCHOOL_INFO.admissionsPhone.replace(/\s+/g, '')}`}
          className="flex items-center justify-center gap-1.5 bg-white/10 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl"
        >
          <Phone className="w-4 h-4 text-[#E5A93C]" />
          Call
        </a>
        <a
          href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
            [
              `*ADMISSION ENQUIRY — ${SCHOOL_INFO.session}*`,
              `*${SCHOOL_INFO.name}*`,
              `Fardahani, Pachganwa, Gorakhpur`,
              ``,
              `Namaste! Please share admission details, fee structure, and campus visit timings.`,
            ].join('\n')
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#1E6B52] text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <button
          onClick={() => onOpenAdmission()}
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#D49A2A] text-[#0B1F3A] text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer"
        >
          Apply Now 2026–27
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
};
