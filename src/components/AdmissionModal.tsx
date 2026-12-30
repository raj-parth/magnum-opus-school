import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface AdmissionModalProps {
  isOpen: boolean;
  defaultGrade?: string;
  onClose: () => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({
  isOpen,
  defaultGrade = 'Nursery – Class II',
  onClose,
}) => {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(defaultGrade);
  const [locality, setLocality] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultGrade) setGrade(defaultGrade);
  }, [defaultGrade]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStudentName('');
    setParentName('');
    setPhone('');
    setLocality('');
    onClose();
  };

  const whatsappText = encodeURIComponent(
    [
      `*ADMISSION ENQUIRY — ${SCHOOL_INFO.session}*`,
      `*${SCHOOL_INFO.name}*`,
      `Fardahani, Pachganwa, Gorakhpur`,
      ``,
      `*Student Name:* ${studentName || 'Not provided'}`,
      `*Class Applied:* ${grade}`,
      `*Parent / Guardian:* ${parentName || 'Not provided'}`,
      `*Mobile Number:* ${phone || 'Not provided'}`,
      `*Village / Locality:* ${locality || 'Gorakhpur'}`,
      ``,
      `Namaste! Please share the admission details, fee structure, and a convenient time for a campus visit.`,
    ].join('\n')
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admission Inquiry and Campus Tour"
      className="fixed inset-0 z-50 bg-[#0B1F3A]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={resetAndClose}
    >
      <div
        className="bg-[#FAF8F5] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-white/20 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
              Admissions {SCHOOL_INFO.session}
            </span>
            <h3 className="font-display text-2xl font-bold text-[#0B1F3A] mt-0.5">
              Admission Inquiry &amp; Campus Tour
            </h3>
            <p className="text-xs text-[#526075] mt-1">
              Fardahani, Pachganwa, Gorakhpur • Quick 1-minute form
            </p>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="Close Modal"
            className="p-2 rounded-full bg-white border border-[#0B1F3A]/10 text-[#0B1F3A] hover:bg-[#0B1F3A]/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="bg-white rounded-2xl p-6 border border-[#1E6B52]/25 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#1E6B52]/10 text-[#1E6B52] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Inquiry Registered!
            </h4>
            <p className="text-sm text-[#44546A] leading-relaxed">
              Thank you, <strong>{parentName}</strong>. Our Admissions Counselor at{' '}
              <strong>Magnum Opus School</strong> will call you on <strong>{phone}</strong> within
              2 working hours to schedule your campus visit.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1E6B52] text-white text-sm font-semibold py-3 px-4 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" />
                Send on WhatsApp
              </a>
              <button
                onClick={resetAndClose}
                className="flex-1 bg-[#0B1F3A] text-white text-sm font-semibold py-3 px-4 rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                Student’s Full Name *
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Aarav Tiwari"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#0B1F3A]/15 text-sm focus:outline-none focus:border-[#D49A2A]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="e.g., Rajesh Tiwari"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#0B1F3A]/15 text-sm focus:outline-none focus:border-[#D49A2A]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9+\s-]{10,15}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98390 XXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#0B1F3A]/15 text-sm focus:outline-none focus:border-[#D49A2A]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                  Seeking Admission For *
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#0B1F3A]/15 text-sm focus:outline-none focus:border-[#D49A2A]"
                >
                  <option value="Nursery – UKG">Nursery / LKG / UKG</option>
                  <option value="Class I – V">Primary (Class I – V)</option>
                  <option value="Class VI – VIII">Middle (Class VI – VIII)</option>
                  <option value="Class IX – X">Secondary (Class IX – X)</option>
                  <option value="Class XI – XII">Sr. Secondary (Class XI – XII)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                  Village / Locality
                </label>
                <input
                  type="text"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g., Pachganwa / Fardahani"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#0B1F3A]/15 text-sm focus:outline-none focus:border-[#D49A2A]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0B1F3A] hover:bg-[#16325C] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#E5A93C]" />
              <span>Submit Admission Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
