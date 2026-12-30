import React from 'react';
import {
  ArrowRight,
  Calculator,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Users,
  Bus,
  Sparkles,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface HeroProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAdmission }) => {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0B1F3A] text-[#FAF8F5]">
      {/* Background Campus Image */}
      <div className="absolute inset-0">
        <img
          src="/images/campus-hero.jpg"
          alt="Magnum Opus School Campus at Fardahani, Pachganwa, Gorakhpur"
          className="w-full h-full object-cover object-center opacity-45 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/88 to-[#0B1F3A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-[#0B1F3A]/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-[#FAF8F5]">
              <span className="inline-flex items-center gap-1.5 text-[#E5A93C] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Admissions Open {SCHOOL_INFO.session}
              </span>
              <span className="text-white/30">|</span>
              <span className="inline-flex items-center gap-1 text-white/90">
                <MapPin className="w-3.5 h-3.5 text-[#E5A93C]" />
                Fardahani, Pachganwa, Gorakhpur
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              Where Curious Minds Become{' '}
              <span className="italic font-semibold text-[#E5A93C]">Confident Leaders.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#D5DCE6] max-w-2xl leading-relaxed">
              <strong className="text-white font-semibold">Magnum Opus School</strong> brings
              modern K–12 education, interactive smart classrooms, STEM &amp; robotics labs, and
              value-rooted mentorship right to{' '}
              <span className="text-white underline decoration-[#D49A2A]/70 underline-offset-4">
                Fardahani, Pachganwa, Gorakhpur
              </span>
              .
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button
                onClick={() => onOpenAdmission()}
                className="inline-flex items-center justify-center gap-2.5 bg-[#D49A2A] hover:bg-[#E5A93C] text-[#0B1F3A] font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-lg shadow-[#D49A2A]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Apply for Admission {SCHOOL_INFO.session}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#fees"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-full transition-all"
              >
                <Calculator className="w-4 h-4 text-[#E5A93C]" />
                <span>Check Fee &amp; Age Eligibility</span>
              </a>
            </div>

            {/* Trust Micro-Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
              {[
                { icon: GraduationCap, label: 'Nursery – XII', sub: 'CBSE Pattern' },
                { icon: Users, label: '1 : 18 Ratio', sub: 'Personal Attention' },
                { icon: ShieldCheck, label: '24×7 CCTV', sub: 'Safe Campus' },
                { icon: Bus, label: 'GPS Fleet', sub: 'Gorakhpur Routes' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-start gap-2.5">
                  <div className="p-2 rounded-lg bg-white/10 text-[#E5A93C] shrink-0">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white leading-tight">{stat.label}</div>
                    <div className="text-[11px] text-[#B8C4D4]">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Campus Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF8F5] text-[#0F1E36] rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/20 relative">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#1E6B52] bg-[#1E6B52]/10 px-3 py-1 rounded-full">
                  Campus Highlights
                </span>
                <span className="text-xs font-semibold text-[#526075]">Session 2026–27</span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-5 border border-[#0B1F3A]/10 aspect-[16/10]">
                <img
                  src="/images/smart-classroom.jpg"
                  alt="Smart Classroom at Magnum Opus School"
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-display text-xl font-bold text-[#0B1F3A] mb-2">
                Metropolitan-Grade Learning in Pachganwa
              </h3>
              <p className="text-sm text-[#526075] leading-relaxed mb-5">
                Designed for holistic excellence—combining smart boards, composite science labs,
                spoken English fluency, and sports right in your neighborhood.
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white rounded-xl p-3 border border-[#0B1F3A]/8">
                  <div className="text-[#526075]">Campus Tour</div>
                  <div className="font-bold text-[#0B1F3A] mt-0.5">Mon – Sat (9 AM–3 PM)</div>
                </div>
                <div className="bg-white rounded-xl p-3 border border-[#0B1F3A]/8">
                  <div className="text-[#526075]">Scholarship Test</div>
                  <div className="font-bold text-[#1E6B52] mt-0.5">Up to 50% Fee Waiver</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
