import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight, Sparkles, MapPin } from 'lucide-react';
import { ANNOUNCEMENTS, SCHOOL_INFO } from '../data/schoolData';

interface NavbarProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmission }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Academics', href: '#academics' },
    { label: 'Campus', href: '#campus' },
    { label: 'Fee Estimator', href: '#fees' },
    { label: 'Notices', href: '#notices' },
    { label: 'Disclosure', href: '#disclosure' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Live Announcement Marquee */}
      <div className="bg-[#0B1F3A] text-[#FAF8F5] border-b border-[#D49A2A]/25 text-xs py-2 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-2.5 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" />
              <span className="font-medium">{item}</span>
              <span className="text-[#D49A2A]/50">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_8px_30px_rgb(11,31,58,0.08)] border-b border-[#0B1F3A]/10'
            : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-[#0B1F3A]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Brand / Crest */}
            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] border border-[#D49A2A]/60 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none">
                  <path
                    d="M32 6L10 15V30C10 44.5 19.5 56 32 59.5C44.5 56 54 44.5 54 30V15L32 6Z"
                    stroke="#D49A2A"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M20 41V23L32 32.5L44 23V41"
                    stroke="#FAF8F5"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="32" cy="18" r="2.8" fill="#E5A93C" />
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#0B1F3A] leading-none">
                  {SCHOOL_INFO.name}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-[#526075] mt-1">
                  <MapPin className="w-3 h-3 text-[#D49A2A]" />
                  <span>Fardahani, Pachganwa, Gorakhpur</span>
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-[#1E3250] hover:text-[#D49A2A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D49A2A] hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${SCHOOL_INFO.admissionsPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] px-3 py-2 rounded-full border border-[#0B1F3A]/15 hover:border-[#0B1F3A]/35 bg-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#1E6B52]" />
                <span className="hidden xl:inline">{SCHOOL_INFO.admissionsPhone}</span>
                <span className="xl:hidden">Call Desk</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenAdmission()}
                className="inline-flex items-center gap-1.5 bg-[#0B1F3A] hover:bg-[#16325C] text-[#FAF8F5] text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-[#0B1F3A]/15 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4 text-[#E5A93C]" />
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-xl border border-[#0B1F3A]/15 text-[#0B1F3A] bg-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FAF8F5] border-t border-[#0B1F3A]/10 px-4 py-4 space-y-2 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0B1F3A] hover:bg-[#0B1F3A]/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmission();
                }}
                className="flex-1 bg-[#0B1F3A] text-white text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-1.5"
              >
                Apply for Admission 2026–27
                <ArrowUpRight className="w-4 h-4 text-[#E5A93C]" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
