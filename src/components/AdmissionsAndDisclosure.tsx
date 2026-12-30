import React from 'react';
import {
  FileCheck2,
  ClipboardList,
  MapPin,
  UserCheck,
  ShieldCheck,
  Quote,
  ArrowRight,
} from 'lucide-react';
import { DISCLOSURE_ITEMS, TESTIMONIALS } from '../data/schoolData';

interface AdmissionsAndDisclosureProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

export const AdmissionsAndDisclosure: React.FC<AdmissionsAndDisclosureProps> = ({
  onOpenAdmission,
}) => {
  const steps = [
    {
      step: '01',
      icon: ClipboardList,
      title: 'Online or Campus Inquiry',
      desc: 'Fill the 1-minute inquiry form or visit the Fardahani campus admission desk.',
    },
    {
      step: '02',
      icon: MapPin,
      title: 'Guided Campus Tour',
      desc: 'Explore our smart classrooms, labs, library & meet our academic coordinators.',
    },
    {
      step: '03',
      icon: UserCheck,
      title: 'Friendly Interaction',
      desc: 'Age-appropriate interaction / scholarship readiness check (Classes II–XI).',
    },
    {
      step: '04',
      icon: FileCheck2,
      title: 'Document Verification',
      desc: 'Submit birth certificate, Aadhaar, photos & TC (if applicable) to confirm seat.',
    },
  ];

  return (
    <>
      {/* 4-Step Admission Journey */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
                Simple 4-Step Process
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
                Seamless Admission Journey for Parents
              </h2>
            </div>
            <button
              onClick={() => onOpenAdmission()}
              className="inline-flex items-center gap-2 bg-[#0B1F3A] hover:bg-[#16325C] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Start Step 01 Now</span>
              <ArrowRight className="w-4 h-4 text-[#E5A93C]" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div
                key={s.step}
                className="bg-white rounded-3xl p-6 border border-[#0B1F3A]/10 shadow-sm relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1F3A] text-[#E5A93C] flex items-center justify-center">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-3xl font-bold text-[#0B1F3A]/10">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B1F3A]">{s.title}</h3>
                <p className="text-sm text-[#526075] mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#0B1F3A]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
              Community Trust
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
              Voices of Parents Across Gorakhpur
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#FAF8F5] rounded-3xl p-7 border border-[#0B1F3A]/10 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-[#D49A2A] mb-3" />
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed italic">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#0B1F3A]/10">
                  <div className="font-bold text-[#0B1F3A] text-sm">{t.name}</div>
                  <div className="text-xs text-[#526075] mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mandatory Public Disclosure */}
      <section id="disclosure" className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#0B1F3A]/10 p-7 sm:p-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#0B1F3A]/10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
                  <ShieldCheck className="w-4 h-4" />
                  Transparency &amp; Compliance
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1">
                  Mandatory Public Disclosure
                </h2>
              </div>
              <span className="text-xs font-semibold bg-[#0B1F3A]/6 text-[#0B1F3A] px-3.5 py-1.5 rounded-full self-start">
                CBSE Pattern Ready
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {DISCLOSURE_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#FAF8F5] rounded-2xl p-4 border border-[#0B1F3A]/8"
                >
                  <div className="text-xs font-semibold text-[#526075]">{item.label}</div>
                  <div className="text-sm font-bold text-[#0B1F3A] mt-1">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
