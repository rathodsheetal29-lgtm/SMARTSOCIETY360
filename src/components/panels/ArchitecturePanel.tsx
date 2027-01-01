import React, { useState } from 'react';
import { ArrowDown, Layers, Server, Cpu, Smartphone, Building2 } from 'lucide-react';

const LAYERS = [
  {
    id: 'clients',
    label: 'Experience Layer · Client Apps',
    icon: <Smartphone className="w-4 h-4 text-[#C8A96A]" />,
    detail: 'Role-specific responsive interfaces tailored for zero-training adoption by guards, residents, technicians, and committee members.',
    nodes: ['Resident App', 'Security Guard Tablet', 'Admin Dashboard', 'Facility Staff App'],
  },
  {
    id: 'platform',
    label: 'Central Multi-Tenant SaaS Platform',
    icon: <Building2 className="w-4 h-4 text-[#7CE0AC]" />,
    detail: 'Each residential society operates as a logically isolated tenant with independent data, branding, RBAC permissions, billing rules, and audit logs.',
    nodes: ['Tenant Isolation & Auth', 'RBAC Policy Engine', 'API Gateway & Events', 'Custom Branding Config'],
  },
  {
    id: 'services',
    label: 'Core Modular Microservices',
    icon: <Server className="w-4 h-4 text-[#C8A96A]" />,
    detail: 'Decoupled domain services synchronize parking counts, gate events, maintenance tickets, and financial ledgers in real time.',
    nodes: ['Society Mgmt', 'Parking Mgmt', 'Visitor Mgmt', 'Maintenance', 'Finance & Billing', 'Notifications', 'Analytics'],
  },
  {
    id: 'hardware',
    label: 'Optional Hardware & External Integrations (Proposed)',
    icon: <Cpu className="w-4 h-4 text-[#F0A482]" />,
    detail: 'Hardware integrations are proposed for Phase 4 and require site-level compatibility, power/network, and vendor SDK validation.',
    nodes: ['ANPR Cameras*', 'RFID Readers*', 'Boom Barriers*', 'Parking Sensors*', 'Payment Gateways*', 'LED Displays*'],
  },
];

export const ArchitecturePanel: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState(LAYERS[1].id);
  const active = LAYERS.find((l) => l.id === selectedLayer) || LAYERS[0];

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-5 w-[740px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A] flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" /> Interactive Technical Blueprint
        </span>
        <span className="text-[10px] font-mono-tech text-[#7CE0AC]">MULTI-TENANT SAAS</span>
      </div>

      <div className="space-y-1.5">
        {LAYERS.map((layer, idx) => {
          const isSelected = selectedLayer === layer.id;
          return (
            <React.Fragment key={layer.id}>
              <button
                onClick={() => setSelectedLayer(layer.id)}
                className={`w-full text-left rounded-xl p-3 border transition ${
                  isSelected
                    ? 'bg-[#16342F] border-[#C8A96A] shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
                    : 'bg-[#0D211E]/90 border-[#F4F0E7]/12 hover:border-[#C8A96A]/45'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {layer.icon}
                  <span className="text-[12px] font-semibold text-[#F4F0E7]">{layer.label}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {layer.nodes.map((node) => (
                    <span
                      key={node}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono-tech border ${
                        layer.id === 'hardware'
                          ? 'bg-[#C87855]/15 border-[#C87855]/40 text-[#F4B092]'
                          : isSelected
                          ? 'bg-[#C8A96A]/20 border-[#C8A96A]/50 text-[#F4F0E7]'
                          : 'bg-[#202723] border-[#F4F0E7]/10 text-[#F4F0E7]/80'
                      }`}
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </button>
              {idx < LAYERS.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="w-3.5 h-3.5 text-[#C8A96A]/65" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Layer Explanation */}
      <div className="mt-3 rounded-xl bg-[#0D211E] border border-[#C8A96A]/30 p-3 text-[12px] text-[#F4F0E7]/85 leading-relaxed">
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8A96A] block mb-0.5">
          Selected Layer Note
        </span>
        {active.detail}
      </div>
      <div className="mt-2 text-[10px] text-[#F4F0E7]/45">
        * Proposed external/hardware integrations require compatibility validation prior to commercial commitment.
      </div>
    </div>
  );
};
