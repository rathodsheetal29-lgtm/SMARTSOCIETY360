import React, { useState } from 'react';
import { Shield, ChevronRight } from 'lucide-react';
import { ROLE_TREE, RoleNode } from '../../data/scenesData';

function flattenRoles(node: RoleNode, map: Record<string, RoleNode> = {}) {
  map[node.id] = node;
  node.children?.forEach((c) => flattenRoles(c, map));
  return map;
}

const ROLE_MAP = flattenRoles(ROLE_TREE);

export const EcosystemPanel: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('committee');
  const selected = ROLE_MAP[selectedId] || ROLE_TREE;

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[780px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
          Interactive Role Hierarchy · Click Any Node
        </span>
        <span className="text-[10px] font-mono-tech text-[#F5F1E9]/55">RBAC TENANT MODEL</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Interactive Tree */}
        <div className="md:col-span-7 space-y-2.5">
          {/* Brand Root */}
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E9A23B] text-[#171918] font-mono-tech text-[11px] font-bold tracking-wider">
              SMARTSOCIETY 360
            </span>
          </div>
          <div className="flex justify-center">
            <div className="h-3 w-px bg-[#E9A23B]/50" />
          </div>
          <div className="text-center">
            <button
              onClick={() => setSelectedId('society')}
              className={`px-4 py-1.5 rounded-lg border text-[12px] font-semibold transition ${
                selectedId === 'society'
                  ? 'bg-[#313633] border-[#E9A23B] text-[#F5F1E9]'
                  : 'bg-[#1A1D1B] border-[#F5F1E9]/15 text-[#F5F1E9]/85 hover:border-[#E9A23B]/50'
              }`}
            >
              SOCIETY (Isolated Tenant)
            </button>
          </div>

          {/* 5 Stakeholder Groups */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            {ROLE_TREE.children?.map((branch) => (
              <div key={branch.id} className="rounded-xl bg-[#1A1D1B]/90 border border-[#F5F1E9]/10 p-2.5">
                <button
                  onClick={() => setSelectedId(branch.id)}
                  className={`w-full flex items-center justify-between text-left px-2.5 py-1.5 rounded-lg text-[12px] font-semibold transition mb-1.5 ${
                    selectedId === branch.id
                      ? 'bg-[#E9A23B] text-[#171918]'
                      : 'bg-[#252927] text-[#F5F1E9] hover:bg-[#303432]'
                  }`}
                >
                  <span>{branch.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                <div className="flex flex-wrap gap-1">
                  {branch.children?.map((leaf) => (
                    <button
                      key={leaf.id}
                      onClick={() => setSelectedId(leaf.id)}
                      className={`px-2 py-1 rounded-md text-[10px] border transition ${
                        selectedId === leaf.id
                          ? 'bg-[#3FA67A] text-[#171918] border-[#3FA67A] font-bold'
                          : 'bg-[#232725] text-[#F5F1E9]/75 border-[#F5F1E9]/10 hover:border-[#E9A23B]/50'
                      }`}
                    >
                      {leaf.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Role Details Inspector */}
        <div className="md:col-span-5 rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/35 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-[#E9A23B]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E9A23B]">
                {selected.group}
              </span>
            </div>
            <h4 className="font-display text-2xl font-bold text-[#F5F1E9] mb-2">{selected.title}</h4>
            <p className="text-[12px] text-[#F5F1E9]/75 leading-relaxed mb-3">{selected.summary}</p>

            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
              Responsibilities
            </div>
            <ul className="space-y-1.5 mb-3">
              {selected.responsibilities.map((r) => (
                <li key={r} className="text-[11px] text-[#F5F1E9]/85 flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E9A23B] shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
              Platform Permissions
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.permissions.map((p) => (
                <span
                  key={p}
                  className="px-2 py-0.5 rounded-md bg-[#3FA67A]/18 border border-[#3FA67A]/40 text-[#7CE0AC] text-[10px] font-mono-tech"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
