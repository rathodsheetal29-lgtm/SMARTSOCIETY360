import React, { useState } from 'react';
import { ArrowDown, Layers, Server, Cpu, Smartphone, Building2 } from 'lucide-react';

const LAYERS = [
  {
    id: 'clients',
    label: 'Experience Layer · Client Apps',
    icon: <Smartphone className="w-4 h-4 text-[#E9A23B]" />,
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
    icon: <Server className="w-4 h-4 text-[#E9A23B]" />,
    detail: 'Decoupled domain services synchronize parking counts, gate events, maintenance tickets, and financial ledgers in real time.',
    nodes: ['Society Mgmt', 'Parking Mgmt', 'Visitor Mgmt', 'Maintenance', 'Finance & Billing', 'Notifications', 'Analytics'],
  },
  {
    id: 'hardware',
    label: 'Optional Hardware & External Integrations (Proposed)',
    icon: <Cpu className="w-4 h-4 text-[#F58A73]" />,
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
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B] flex items-center gap-1.5">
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
                    ? 'bg-[#292D2B] border-[#E9A23B] shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
                    : 'bg-[#1A1D1B]/90 border-[#F5F1E9]/12 hover:border-[#E9A23B]/45'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {layer.icon}
                  <span className="text-[12px] font-semibold text-[#F5F1E9]">{layer.label}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {layer.nodes.map((node) => (
                    <span
                      key={node}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono-tech border ${
                        layer.id === 'hardware'
                          ? 'bg-[#E65D42]/15 border-[#E65D42]/40 text-[#F69A86]'
                          : isSelected
                          ? 'bg-[#E9A23B]/20 border-[#E9A23B]/50 text-[#F5F1E9]'
                          : 'bg-[#252927] border-[#F5F1E9]/10 text-[#F5F1E9]/80'
                      }`}
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </button>
              {idx < LAYERS.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="w-3.5 h-3.5 text-[#E9A23B]/65" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Layer Explanation */}
      <div className="mt-3 rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/30 p-3 text-[12px] text-[#F5F1E9]/85 leading-relaxed">
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E9A23B] block mb-0.5">
          Selected Layer Note
        </span>
        {active.detail}
      </div>
      <div className="mt-2 text-[10px] text-[#F5F1E9]/45">
        * Proposed external/hardware integrations require compatibility validation prior to commercial commitment.
      </div>
    </div>
  );
};
