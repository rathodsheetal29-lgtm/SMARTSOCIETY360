import React from 'react';
import { Milestone } from 'lucide-react';
import { ROADMAP_PHASES } from '../../data/scenesData';

export const RoadmapPanel: React.FC = () => {
  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[780px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B] flex items-center gap-1.5">
          <Milestone className="w-3.5 h-3.5" /> 6-Phase Rollout Blueprint
        </span>
        <span className="text-[10px] font-mono-tech text-[#F5F1E9]/55">INDICATIVE TIMELINE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ROADMAP_PHASES.map((p, idx) => (
          <div
            key={p.phase}
            className={`rounded-xl p-3.5 border transition ${
              idx === 1
                ? 'bg-[#292D2B] border-[#E9A23B]/65'
                : 'bg-[#1A1D1B]/92 border-[#F5F1E9]/12 hover:border-[#E9A23B]/45'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono-tech text-[10px] font-bold text-[#E9A23B] uppercase">
                {p.phase} · {p.window}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#F5F1E9]/10 text-[9px] text-[#F5F1E9]/75 font-mono-tech">
                {p.badge}
              </span>
            </div>
            <h4 className="font-display text-xl font-bold text-[#F5F1E9] leading-tight mb-2">
              {p.title}
            </h4>
            <ul className="space-y-1">
              {p.items.map((item) => (
                <li key={item} className="text-[11px] text-[#F5F1E9]/75 flex items-start gap-2 leading-snug">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3FA67A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
