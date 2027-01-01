import React from 'react';
import { Info } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/scenesData';

const badgeFor = (val: 'standard' | 'some' | 'opportunity' | 'proposed' | 'future') => {
  switch (val) {
    case 'standard':
      return <span className="px-2 py-0.5 rounded bg-[#F5F1E9]/10 text-[#F5F1E9]/75 text-[10px]">Standard market</span>;
    case 'some':
      return <span className="px-2 py-0.5 rounded bg-[#E9A23B]/18 text-[#F3BA62] text-[10px]">Some platforms</span>;
    case 'opportunity':
      return <span className="px-2 py-0.5 rounded bg-[#252927] border border-[#F5F1E9]/15 text-[#F5F1E9]/55 text-[10px]">Future opportunity</span>;
    case 'proposed':
      return <span className="px-2 py-0.5 rounded bg-[#3FA67A]/22 border border-[#3FA67A]/50 text-[#7CE0AC] text-[10px] font-semibold">Proposed capability</span>;
    case 'future':
      return <span className="px-2 py-0.5 rounded bg-[#E9A23B]/25 border border-[#E9A23B]/55 text-[#F5C678] text-[10px] font-semibold">Phase 4 integration</span>;
  }
};

export const DifferentiationPanel: React.FC = () => {
  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[780px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
          Fair Market Comparison Matrix
        </span>
        <span className="text-[10px] text-[#F5F1E9]/60">
          Established players like MyGate & NoBrokerHood already serve core security & society workflows.
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E9A23B]/30 text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/60">
              <th className="py-2 pr-3">Capability</th>
              <th className="py-2 px-2">MyGate</th>
              <th className="py-2 px-2">NoBrokerHood</th>
              <th className="py-2 pl-2 text-[#E9A23B]">SmartSociety 360</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F5F1E9]/8">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.capability} className="hover:bg-[#292D2B]/45 transition">
                <td className="py-2.5 pr-3">
                  <div className="text-[12px] font-medium text-[#F5F1E9]">{row.capability}</div>
                  <div className="text-[10px] text-[#F5F1E9]/50">{row.note}</div>
                </td>
                <td className="py-2.5 px-2 whitespace-nowrap">{badgeFor(row.mygate)}</td>
                <td className="py-2.5 px-2 whitespace-nowrap">{badgeFor(row.nobrokerhood)}</td>
                <td className="py-2.5 pl-2 whitespace-nowrap">{badgeFor(row.smartsociety)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#F5F1E9]/10 flex items-start gap-2 text-[10px] text-[#F5F1E9]/60">
        <Info className="w-3.5 h-3.5 text-[#E9A23B] shrink-0 mt-0.5" />
        <span>
          This matrix reflects a proposed product positioning concept and intentionally avoids unverified negative claims about competitor feature gaps. Specific capabilities should be validated against current competitor releases during Phase 1 discovery.
        </span>
      </div>
    </div>
  );
};
