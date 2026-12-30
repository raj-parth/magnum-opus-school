import React, { useState } from 'react';
import { Calculator, Bus, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { FEE_TIERS, TRANSPORT_ZONES } from '../data/schoolData';

interface FeeCalculatorProps {
  onOpenAdmission: (defaultGrade?: string) => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const FeeCalculator: React.FC<FeeCalculatorProps> = ({ onOpenAdmission }) => {
  const [selectedTierId, setSelectedTierId] = useState(FEE_TIERS[0].id);
  const [selectedZoneId, setSelectedZoneId] = useState(TRANSPORT_ZONES[1].id);
  const [siblingDiscount, setSiblingDiscount] = useState(false);

  const tier = FEE_TIERS.find((t) => t.id === selectedTierId) ?? FEE_TIERS[0];
  const zone = TRANSPORT_ZONES.find((z) => z.id === selectedZoneId) ?? TRANSPORT_ZONES[0];

  const discountedTuition = siblingDiscount
    ? Math.round(tier.monthlyTuition * 0.9)
    : tier.monthlyTuition;
  const totalMonthly = discountedTuition + zone.monthlyFee;
  const oneTimeTotal = tier.registrationFee + tier.admissionFee;

  return (
    <section id="fees" className="py-20 lg:py-24 bg-[#0B1F3A] text-white relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D49A2A]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#1E6B52]/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E5A93C]">
                <Calculator className="w-4 h-4" />
                Transparent Fee &amp; Age Estimator
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Plan Your Child’s Admission Budget Instantly
              </h2>
              <p className="text-[#B8C4D4] mt-2 text-sm sm:text-base">
                Select your child’s class and optional GPS bus route to view NEP 2020 age
                eligibility and estimated academic fees for Session 2026–27.
              </p>
            </div>

            {/* Grade Selector */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D5DCE6]">
                1. Select Class / Wing
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {FEE_TIERS.map((item) => {
                  const active = item.id === selectedTierId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedTierId(item.id)}
                      className={`text-left p-3.5 rounded-2xl border cursor-pointer ${
                        active
                          ? 'bg-[#D49A2A] text-[#0B1F3A] border-[#E5A93C] font-bold shadow-lg'
                          : 'bg-white/6 text-white border-white/15 hover:bg-white/12'
                      }`}
                    >
                      <div className="text-sm">{item.label}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          active ? 'text-[#0B1F3A]/80 font-semibold' : 'text-[#B8C4D4]'
                        }`}
                      >
                        Eligibility: {item.nepAge}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transport Selector */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#D5DCE6] flex items-center gap-1.5">
                <Bus className="w-3.5 h-3.5 text-[#E5A93C]" />
                2. Optional GPS School Bus Route
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {TRANSPORT_ZONES.map((z) => {
                  const active = z.id === selectedZoneId;
                  return (
                    <button
                      key={z.id}
                      onClick={() => setSelectedZoneId(z.id)}
                      className={`text-left p-3.5 rounded-2xl border cursor-pointer ${
                        active
                          ? 'bg-white text-[#0B1F3A] border-white font-semibold'
                          : 'bg-white/6 text-white border-white/15 hover:bg-white/12'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span>{z.label}</span>
                        <span className="font-bold">
                          {z.monthlyFee === 0 ? '₹0' : `${formatINR(z.monthlyFee)}/mo`}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          active ? 'text-[#526075]' : 'text-[#B8C4D4]'
                        }`}
                      >
                        {z.routes}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sibling Discount Toggle */}
            <label className="inline-flex items-center gap-3 bg-white/8 border border-white/15 px-4 py-3 rounded-2xl cursor-pointer select-none">
              <input
                type="checkbox"
                checked={siblingDiscount}
                onChange={(e) => setSiblingDiscount(e.target.checked)}
                className="w-4 h-4 accent-[#D49A2A] rounded"
              />
              <span className="text-sm font-medium text-white">
                Apply <strong>10% Sibling Tuition Concession</strong> (for second child)
              </span>
            </label>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF8F5] text-[#0F1E36] rounded-3xl p-7 sm:p-8 shadow-2xl border border-white/20 space-y-5">
              <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1E6B52]">
                    Estimated Fee Breakdown
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B1F3A] mt-0.5">
                    {tier.grades}
                  </h3>
                </div>
                <span className="text-xs font-semibold bg-[#0B1F3A]/8 text-[#0B1F3A] px-3 py-1 rounded-full">
                  2026–27
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#0B1F3A]/8 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1E6B52] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0B1F3A]">NEP 2020 Age Criteria:</span>{' '}
                  <span className="text-[#526075]">{tier.nepAge}</span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#526075]">Monthly Tuition Fee</span>
                  <span className="font-bold text-[#0B1F3A]">
                    {siblingDiscount && (
                      <span className="line-through text-xs text-[#8A97A8] mr-2">
                        {formatINR(tier.monthlyTuition)}
                      </span>
                    )}
                    {formatINR(discountedTuition)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526075]">Monthly Transport ({zone.id === 'none' ? 'None' : zone.label.split('—')[0].trim()})</span>
                  <span className="font-bold text-[#0B1F3A]">{formatINR(zone.monthlyFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-dashed border-[#0B1F3A]/15 text-base">
                  <span className="font-bold text-[#0B1F3A]">Total Monthly Estimate</span>
                  <span className="font-extrabold text-[#1E6B52]">{formatINR(totalMonthly)}/mo</span>
                </div>
              </div>

              <div className="bg-[#0B1F3A]/5 rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#526075]">One-Time Registration + Admission</span>
                  <span className="font-bold text-[#0B1F3A]">{formatINR(oneTimeTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526075]">Annual Development &amp; Lab Fee</span>
                  <span className="font-bold text-[#0B1F3A]">{formatINR(tier.annualFee)}/yr</span>
                </div>
              </div>

              <button
                onClick={() => onOpenAdmission(tier.grades)}
                className="w-full bg-[#0B1F3A] hover:bg-[#16325C] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <span>Apply for {tier.grades}</span>
                <ArrowRight className="w-4 h-4 text-[#E5A93C]" />
              </button>

              <p className="text-[11px] text-[#526075] flex items-start gap-1.5 leading-snug">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D49A2A]" />
                <span>
                  Indicative fee structure for planning. Merit scholarship waivers up to 50%
                  applicable after assessment.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
