import React from 'react';
import { Info } from 'lucide-react';
import { COMPARISON_ROWS } from '../../data/scenesData';

const badgeFor = (val: 'standard' | 'some' | 'opportunity' | 'proposed' | 'future') => {
  switch (val) {
    case 'standard':
      return <span className="px-2 py-0.5 rounded bg-[#F4F0E7]/10 text-[#F4F0E7]/75 text-[10px]">Standard market</span>;
    case 'some':
      return <span className="px-2 py-0.5 rounded bg-[#C8A96A]/18 text-[#E5C98E] text-[10px]">Some platforms</span>;
    case 'opportunity':
      return <span className="px-2 py-0.5 rounded bg-[#202723] border border-[#F4F0E7]/15 text-[#F4F0E7]/55 text-[10px]">Future opportunity</span>;
    case 'proposed':
      return <span className="px-2 py-0.5 rounded bg-[#4E9A74]/22 border border-[#4E9A74]/50 text-[#7CE0AC] text-[10px] font-semibold">Proposed capability</span>;
    case 'future':
      return <span className="px-2 py-0.5 rounded bg-[#C8A96A]/25 border border-[#C8A96A]/55 text-[#F0D495] text-[10px] font-semibold">Phase 4 integration</span>;
  }
};

export const DifferentiationPanel: React.FC = () => {
  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[780px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A]">
          Fair Market Comparison Matrix
        </span>
        <span className="text-[10px] text-[#F4F0E7]/60">
          Established players like MyGate & NoBrokerHood already serve core security & society workflows.
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#C8A96A]/30 text-[10px] font-mono-tech uppercase tracking-wider text-[#F4F0E7]/60">
              <th className="py-2 pr-3">Capability</th>
              <th className="py-2 px-2">MyGate</th>
              <th className="py-2 px-2">NoBrokerHood</th>
              <th className="py-2 pl-2 text-[#C8A96A]">SmartSociety 360</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F0E7]/8">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.capability} className="hover:bg-[#16342F]/45 transition">
                <td className="py-2.5 pr-3">
                  <div className="text-[12px] font-medium text-[#F4F0E7]">{row.capability}</div>
                  <div className="text-[10px] text-[#F4F0E7]/50">{row.note}</div>
                </td>
                <td className="py-2.5 px-2 whitespace-nowrap">{badgeFor(row.mygate)}</td>
                <td className="py-2.5 px-2 whitespace-nowrap">{badgeFor(row.nobrokerhood)}</td>
                <td className="py-2.5 pl-2 whitespace-nowrap">{badgeFor(row.smartsociety)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#F4F0E7]/10 flex items-start gap-2 text-[10px] text-[#F4F0E7]/60">
        <Info className="w-3.5 h-3.5 text-[#C8A96A] shrink-0 mt-0.5" />
        <span>
          This matrix reflects a proposed product positioning concept and intentionally avoids unverified negative claims about competitor feature gaps. Specific capabilities should be validated against current competitor releases during Phase 1 discovery.
        </span>
      </div>
    </div>
  );
};
