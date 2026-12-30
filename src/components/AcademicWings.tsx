import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Users, Calendar } from 'lucide-react';
import { ACADEMIC_WINGS } from '../data/schoolData';

interface AcademicWingsProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

export const AcademicWings: React.FC<AcademicWingsProps> = ({ onOpenAdmission }) => {
  const [activeId, setActiveId] = useState(ACADEMIC_WINGS[0].id);
  const activeWing = ACADEMIC_WINGS.find((w) => w.id === activeId) ?? ACADEMIC_WINGS[0];

  return (
    <section id="academics" className="py-20 lg:py-24 bg-white border-y border-[#0B1F3A]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
            Academic Architecture
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
            Four Progressive Wings from Nursery to Class XII
          </h2>
          <p className="text-[#526075] mt-3 text-base">
            Structured around the National Education Policy (NEP 2020) 5+3+3+4 framework so every
            stage matches your child’s developmental readiness.
          </p>
        </div>

        {/* Interactive Wing Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {ACADEMIC_WINGS.map((wing) => {
            const isActive = wing.id === activeId;
            return (
              <button
                type="button"
                key={wing.id}
                onClick={() => setActiveId(wing.id)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-lg shadow-[#0B1F3A]/15'
                    : 'bg-[#FAF8F5] text-[#0B1F3A] border-[#0B1F3A]/10 hover:border-[#D49A2A]'
                }`}
              >
                <div
                  className={`text-xs font-bold uppercase tracking-wider ${
                    isActive ? 'text-[#E5A93C]' : 'text-[#526075]'
                  }`}
                >
                  {wing.grades}
                </div>
                <div className="font-display font-bold text-lg mt-1">{wing.name}</div>
              </button>
            );
          })}
        </div>

        {/* Active Wing Detail Card */}
        <div className="bg-[#FAF8F5] rounded-3xl border border-[#0B1F3A]/10 overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
            <img
              src={activeWing.image}
              alt={activeWing.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 bg-[#0B1F3A]/90 backdrop-blur text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <Users className="w-3.5 h-3.5 text-[#E5A93C]" />
                Ratio {activeWing.ratio}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur text-[#0B1F3A] text-xs font-semibold px-3 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-[#1E6B52]" />
                {activeWing.ageRange}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E6B52]">
                {activeWing.tagline}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-1.5">
                {activeWing.name} ({activeWing.grades})
              </h3>
              <p className="text-[#44546A] mt-3 leading-relaxed">{activeWing.description}</p>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {activeWing.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-[#0B1F3A]/8"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1E6B52] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[#0F1E36]">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1F3A]/10">
              <div className="text-xs text-[#526075]">
                Registrations open for <strong className="text-[#0B1F3A]">2026–27</strong>
              </div>
              <button
                onClick={() => onOpenAdmission(activeWing.grades)}
                className="inline-flex items-center gap-2 bg-[#0B1F3A] hover:bg-[#16325C] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span>Inquire for {activeWing.grades}</span>
                <ArrowRight className="w-4 h-4 text-[#E5A93C]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
