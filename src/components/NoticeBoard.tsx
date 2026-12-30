import React, { useState } from 'react';
import { Bell, CalendarDays, ChevronRight, X } from 'lucide-react';
import { NOTICES, type NoticeItem } from '../data/schoolData';

export const NoticeBoard: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const categories = ['All', 'Admissions', 'Academics', 'Events', 'Circular'];
  const filtered =
    filter === 'All' ? NOTICES : NOTICES.filter((n) => n.category === filter);

  return (
    <section id="notices" className="py-20 lg:py-24 bg-white border-b border-[#0B1F3A]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D49A2A]">
              <Bell className="w-3.5 h-3.5" />
              Official Notice Board
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] mt-2">
              Latest Circulars &amp; Announcements
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'bg-[#FAF8F5] text-[#526075] hover:text-[#0B1F3A] border border-[#0B1F3A]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((notice) => (
            <button
              key={notice.id}
              onClick={() => setActiveNotice(notice)}
              className="text-left group bg-[#FAF8F5] hover:bg-white rounded-2xl p-6 border border-[#0B1F3A]/10 hover:border-[#D49A2A] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B1F3A]/8 text-[#0B1F3A]">
                      {notice.category}
                    </span>
                    {notice.isNew && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1E6B52] text-white">
                        New
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#526075]">
                    <CalendarDays className="w-3.5 h-3.5 text-[#D49A2A]" />
                    {notice.date}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B1F3A] group-hover:text-[#16325C] leading-snug">
                  {notice.title}
                </h3>
                <p className="text-sm text-[#526075] mt-2 leading-relaxed">{notice.summary}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#0B1F3A]/8 flex items-center text-xs font-bold text-[#1E6B52] group-hover:translate-x-1 transition-transform">
                <span>Read Full Circular</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Circular Detail Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-7 shadow-2xl border border-[#0B1F3A]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
                  {activeNotice.category} • {activeNotice.date}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0B1F3A] mt-1">
                  {activeNotice.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveNotice(null)}
                className="p-2 rounded-full bg-[#FAF8F5] text-[#0B1F3A] hover:bg-[#0B1F3A]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#44546A] leading-relaxed">
              {activeNotice.details}
            </p>
            <div className="mt-6 pt-4 border-t border-[#0B1F3A]/10 flex justify-end">
              <button
                onClick={() => setActiveNotice(null)}
                className="px-5 py-2.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
