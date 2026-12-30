import React from 'react';
import { Award, Compass, HeartHandshake, Quote, BookOpenCheck } from 'lucide-react';

export const AboutPrincipal: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      title: 'NEP 2020 Aligned Pedagogy',
      desc: 'Concept-first learning, critical inquiry, and experiential projects instead of rote memorization.',
    },
    {
      icon: BookOpenCheck,
      title: 'Strong English & STEM Foundation',
      desc: 'Daily spoken-English labs, phonics, mental mathematics, and hands-on science practicals.',
    },
    {
      icon: HeartHandshake,
      title: 'Values, Discipline & Sanskar',
      desc: 'Respect, empathy, punctuality, and community responsibility woven into everyday school life.',
    },
    {
      icon: Award,
      title: 'Transparent Parent Partnership',
      desc: 'Regular PTM dialogues, digital progress updates, and an open-door leadership culture.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Vision & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
                About Magnum Opus School
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2 leading-tight">
                A Beacon of Modern Education in Fardahani, Pachganwa
              </h2>
            </div>

            <p className="text-[#44546A] text-base sm:text-lg leading-relaxed">
              Every child deserves world-class classrooms without having to commute hours away from
              home. Founded with a clear mission to uplift educational standards across Pachganwa,
              Fardahani, and the wider Gorakhpur region, <strong>Magnum Opus School</strong> blends
              academic rigor with warmth, safety, and modern infrastructure.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-5 border border-[#0B1F3A]/8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0B1F3A]/6 text-[#0B1F3A] flex items-center justify-center mb-3.5">
                    <item.icon className="w-5 h-5 text-[#D49A2A]" />
                  </div>
                  <h3 className="font-sans font-bold text-base text-[#0B1F3A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#526075] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Principal's Desk Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#0B1F3A] text-[#FAF8F5] rounded-3xl p-7 sm:p-9 shadow-xl relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-[#D49A2A]/15 blur-2xl" />
              <Quote className="w-10 h-10 text-[#E5A93C] mb-4 opacity-90" />
              <p className="font-display italic text-lg sm:text-xl leading-relaxed text-white/95 mb-6">
                “True education is not just about scoring high in exams—it is about igniting
                curiosity, building character, and giving every child from Fardahani and Gorakhpur
                the confidence to stand tall anywhere in the world.”
              </p>

              <div className="border-t border-white/15 pt-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-white text-base">From the Principal’s Desk</div>
                  <div className="text-xs text-[#B8C4D4] mt-0.5">
                    Magnum Opus School • Fardahani, Pachganwa
                  </div>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#D49A2A]/20 text-[#E5A93C] border border-[#D49A2A]/30">
                  Est. 2013 • 13+ Years
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
