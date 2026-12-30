import React, { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { FACILITIES } from '../data/schoolData';

export const CampusBento: React.FC = () => {
  const [selected, setSelected] = useState<(typeof FACILITIES)[0] | null>(null);

  return (
    <section id="campus" className="py-20 lg:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
              Campus &amp; Infrastructure
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
              Designed for Safe, Inspired Everyday Learning
            </h2>
          </div>
          <p className="text-sm text-[#526075] max-w-sm">
            Click any facility card to inspect details. Every space at our Fardahani campus is
            CCTV-monitored and child-safe.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[230px]">
          {FACILITIES.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className={`group relative rounded-3xl overflow-hidden text-left border border-[#0B1F3A]/10 shadow-sm hover:shadow-xl transition-all cursor-pointer ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/35 to-transparent" />

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-[#D49A2A] text-[#0B1F3A] px-2.5 py-0.5 rounded-full mb-2">
                  {item.tag}
                </span>
                <h3 className="font-display font-bold text-xl leading-snug">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-80">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                aria-label="Close Preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0B1F3A]/80 text-white flex items-center justify-center hover:bg-[#0B1F3A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
                {selected.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0B1F3A] mt-1">
                {selected.title}
              </h3>
              <p className="text-[#44546A] mt-2 leading-relaxed">{selected.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
