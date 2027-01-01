import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';

const TIERS = [
  { name: 'Basic', price: '₹5–8', desc: 'Visitor logs, notices, billing basics', sample: 7 },
  { name: 'Smart', price: '₹10–15', desc: 'App suite, maintenance, manual parking', sample: 12 },
  { name: 'Premium', price: '₹20–30', desc: 'Full ops, asset care, automation workflows', sample: 24 },
  { name: 'Enterprise', price: 'Custom', desc: 'Large townships, custom integrations', sample: 28 },
];

export const BusinessModelPanel: React.FC = () => {
  const [societies, setSocieties] = useState(25);
  const [flatsPerSociety, setFlatsPerSociety] = useState(200);
  const [pricePerFlat, setPricePerFlat] = useState(12);

  const totalFlats = societies * flatsPerSociety;
  const mrr = totalFlats * pricePerFlat;
  const arr = mrr * 12;

  const fmtINR = (val: number) => '₹' + val.toLocaleString('en-IN');

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[540px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B] flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5" /> Interactive SaaS Revenue Model
        </span>
        <span className="text-[9px] font-mono-tech px-2 py-0.5 rounded bg-[#E9A23B]/20 text-[#F3BA62]">
          ILLUSTRATIVE ASSUMPTIONS
        </span>
      </div>

      {/* Proposed Subscription Tiers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {TIERS.map((t) => (
          <button
            key={t.name}
            onClick={() => setPricePerFlat(t.sample)}
            className="text-left rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/12 hover:border-[#E9A23B]/65 p-2.5 transition"
          >
            <div className="text-[11px] font-semibold text-[#F5F1E9]">{t.name}</div>
            <div className="font-mono-tech text-[13px] font-bold text-[#E9A23B] mt-0.5">{t.price}</div>
            <div className="text-[9px] text-[#F5F1E9]/50 mt-0.5 leading-snug">per flat/mo</div>
          </button>
        ))}
      </div>

      {/* Interactive Sliders */}
      <div className="space-y-3.5 mb-4 rounded-xl bg-[#1A1D1B]/95 border border-[#F5F1E9]/10 p-4">
        <div>
          <div className="flex justify-between text-[12px] mb-1.5">
            <span className="text-[#F5F1E9]/75">Number of Societies</span>
            <span className="font-mono-tech font-bold text-[#E9A23B]">{societies}</span>
          </div>
          <input
            type="range"
            min={5}
            max={250}
            step={5}
            value={societies}
            onChange={(e) => setSocieties(Number(e.target.value))}
            className="arch-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-[12px] mb-1.5">
            <span className="text-[#F5F1E9]/75">Average Flats per Society</span>
            <span className="font-mono-tech font-bold text-[#E9A23B]">{flatsPerSociety}</span>
          </div>
          <input
            type="range"
            min={50}
            max={1000}
            step={25}
            value={flatsPerSociety}
            onChange={(e) => setFlatsPerSociety(Number(e.target.value))}
            className="arch-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-[12px] mb-1.5">
            <span className="text-[#F5F1E9]/75">Subscription per Flat / Month</span>
            <span className="font-mono-tech font-bold text-[#E9A23B]">₹{pricePerFlat}</span>
          </div>
          <input
            type="range"
            min={5}
            max={35}
            step={1}
            value={pricePerFlat}
            onChange={(e) => setPricePerFlat(Number(e.target.value))}
            className="arch-range"
          />
        </div>
      </div>

      {/* Outputs */}
      <div className="grid grid-cols-3 gap-2.5 mb-3">
        <div className="rounded-xl bg-[#252927]/85 border border-[#F5F1E9]/12 p-3 text-center">
          <div className="text-[10px] text-[#F5F1E9]/55 uppercase tracking-wider">Total Flats</div>
          <div className="font-mono-tech text-lg font-bold text-[#F5F1E9] mt-0.5">
            {totalFlats.toLocaleString('en-IN')}
          </div>
        </div>
        <div className="rounded-xl bg-[#292D2B] border border-[#3FA67A]/50 p-3 text-center">
          <div className="text-[10px] text-[#7CE0AC] uppercase tracking-wider">Est. MRR</div>
          <div className="font-mono-tech text-lg font-bold text-[#6DD09C] mt-0.5">{fmtINR(mrr)}</div>
        </div>
        <div className="rounded-xl bg-[#2A2D2B] border border-[#E9A23B]/55 p-3 text-center">
          <div className="text-[10px] text-[#F3BA62] uppercase tracking-wider">Est. ARR</div>
          <div className="font-mono-tech text-lg font-bold text-[#E9A23B] mt-0.5">{fmtINR(arr)}</div>
        </div>
      </div>

      <div className="flex items-start gap-2 text-[10px] text-[#F5F1E9]/55 leading-relaxed">
        <Info className="w-3.5 h-3.5 text-[#E9A23B] shrink-0 mt-0.5" />
        <span>
          All figures are illustrative business assumptions requiring market validation in Phase 1. Hardware, installation, cabling, and ongoing AMC maintenance are priced separately from SaaS subscriptions.
        </span>
      </div>
    </div>
  );
};
