import React from 'react';
import {
  ShieldCheck,
  Car,
  Truck,
  UserCheck,
  UserX,
  RotateCcw,
  LogOut,
  CheckCircle2,
  XCircle,
  Radio,
} from 'lucide-react';
import { useSociety } from '../../store/societyStore';

export const GatePanel: React.FC = () => {
  const {
    gateState,
    scenario,
    scenarioStep,
    activeVehicle,
    pendingApproval,
    gateMessage,
    gateLogs,
    parkingStats,
    runScenario,
    decideVisitorApproval,
    simulateVehicleExit,
    resetDemo,
  } = useSociety();

  const stepsByScenario: Record<string, string[]> = {
    preapproved: [
      'Vehicle arrives at entry lane',
      'ANPR scans plate (demo)',
      'Resident pre-approval verified',
      'Security screen displays details',
      'Gate barrier & slider open',
      'Vehicle enters society',
      'Log & LED parking board updated',
    ],
    request: [
      'Unknown vehicle approaches',
      'ANPR flags unverified plate',
      'Guard sends resident request',
      'Resident decision applied',
      'Gate opens (or stays closed)',
      'Vehicle enters (if approved)',
      'Decision logged in dashboard',
    ],
    delivery: [
      'Delivery van arrives at gate',
      'Guard records courier details',
      'Resident notified & approved',
      'Gate barrier & slider open',
      'Vehicle enters for drop-off',
      'Delivery entry logged & synced',
    ],
  };

  const activeSteps = scenario !== 'idle' ? stepsByScenario[scenario] : [];

  return (
    <div className="pointer-events-auto flex flex-col gap-3 w-[380px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll pr-1">
      {/* Main Control Card */}
      <div className="arch-panel rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#C8A96A] animate-pulse-soft" />
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#C8A96A]">
              Demo Simulation · Local Only
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border ${
              gateState === 'open' || gateState === 'opening'
                ? 'bg-[#4E9A74]/20 text-[#7CE0AC] border-[#4E9A74]/50'
                : gateState === 'closing'
                ? 'bg-[#C8A96A]/20 text-[#E5C98E] border-[#C8A96A]/40'
                : 'bg-[#C87855]/20 text-[#F0A482] border-[#C87855]/40'
            }`}
          >
            Gate {gateState}
          </span>
        </div>

        {/* Live Status Message */}
        <div className="rounded-xl bg-[#0D211E] border border-[#C8A96A]/20 px-3 py-2.5 mb-3">
          <div className="flex items-center gap-2 text-[12px] text-[#F4F0E7] leading-snug">
            <Radio className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
            <span>{gateMessage}</span>
          </div>
        </div>

        {/* Scenario Buttons */}
        <div className="grid grid-cols-1 gap-2 mb-3">
          <button
            onClick={() => runScenario('preapproved')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'preapproved'
                ? 'bg-[#4E9A74]/22 border-[#6DD09C]/60 text-[#F4F0E7]'
                : 'bg-[#202723]/75 border-[#F4F0E7]/12 text-[#F4F0E7]/90 hover:border-[#C8A96A]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#4E9A74]/20 text-[#7CE0AC]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario A · Pre-Approved Visitor</div>
                <div className="text-[10px] text-[#F4F0E7]/60">ANPR auto-match → Gate opens automatically</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#C8A96A]">PLAY</span>
          </button>

          <button
            onClick={() => runScenario('request')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'request'
                ? 'bg-[#C8A96A]/18 border-[#C8A96A]/60 text-[#F4F0E7]'
                : 'bg-[#202723]/75 border-[#F4F0E7]/12 text-[#F4F0E7]/90 hover:border-[#C8A96A]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#C8A96A]/20 text-[#E5C98E]">
                <Car className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario B · Visitor Request</div>
                <div className="text-[10px] text-[#F4F0E7]/60">Unknown plate → Resident Approve / Reject</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#C8A96A]">PLAY</span>
          </button>

          <button
            onClick={() => runScenario('delivery')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'delivery'
                ? 'bg-[#C87855]/20 border-[#C87855]/60 text-[#F4F0E7]'
                : 'bg-[#202723]/75 border-[#F4F0E7]/12 text-[#F4F0E7]/90 hover:border-[#C8A96A]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#C87855]/20 text-[#F0A482]">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario C · Delivery Entry</div>
                <div className="text-[10px] text-[#F4F0E7]/60">Guard logs parcel → 15-min pass entry</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#C8A96A]">PLAY</span>
          </button>
        </div>

        {/* Interactive Resident Approval Prompt (Scenario B) */}
        {pendingApproval && (
          <div className="mb-3 rounded-xl border border-[#C8A96A]/65 bg-[#16342F] p-3 animate-fade-up">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8A96A]">
                Simulated Resident Alert · Flat {activeVehicle.hostFlat}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C87855]/25 text-[#F0A482]">
                Awaiting
              </span>
            </div>
            <p className="text-[12px] font-medium text-[#F4F0E7] mb-0.5">
              {activeVehicle.name} ({activeVehicle.plate})
            </p>
            <p className="text-[11px] text-[#F4F0E7]/65 mb-2.5">{activeVehicle.purpose}</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => decideVisitorApproval(true)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#4E9A74] hover:bg-[#5CAE85] text-[#0B1F1C] font-semibold text-[12px] transition"
              >
                <UserCheck className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                onClick={() => decideVisitorApproval(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#C87855] hover:bg-[#D68866] text-[#0B1F1C] font-semibold text-[12px] transition"
              >
                <UserX className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        )}

        {/* Active Stepper */}
        {activeSteps.length > 0 && (
          <div className="mb-3 rounded-xl bg-[#0D211E]/90 border border-[#F4F0E7]/10 p-2.5">
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F4F0E7]/50 mb-1.5">
              Live Sequence
            </div>
            <div className="space-y-1">
              {activeSteps.map((st, idx) => {
                const done = scenarioStep > idx + 1;
                const current = scenarioStep === idx + 1;
                return (
                  <div key={st} className="flex items-center gap-2 text-[11px]">
                    <span
                      className={`h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-mono-tech shrink-0 ${
                        done
                          ? 'bg-[#4E9A74] text-[#0B1F1C]'
                          : current
                          ? 'bg-[#C8A96A] text-[#0B1F1C]'
                          : 'bg-[#F4F0E7]/10 text-[#F4F0E7]/45'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <span
                      className={
                        current
                          ? 'text-[#F4F0E7] font-medium'
                          : done
                          ? 'text-[#7CE0AC]/85'
                          : 'text-[#F4F0E7]/45'
                      }
                    >
                      {st}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Secondary Sync Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={simulateVehicleExit}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#202723] border border-[#F4F0E7]/14 hover:border-[#C8A96A]/50 text-[11px] font-medium text-[#F4F0E7]"
          >
            <LogOut className="w-3.5 h-3.5 text-[#C8A96A]" /> Exit Vehicle
          </button>
          <button
            onClick={resetDemo}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#202723] border border-[#F4F0E7]/14 hover:border-[#C87855]/50 text-[11px] font-medium text-[#F4F0E7]"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C87855]" /> Reset Demo
          </button>
        </div>
      </div>

      {/* Synced Live Parking Counter + Recent Audit Log */}
      <div className="arch-panel rounded-2xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C8A96A]">
            Synced Gate LED · Parking
          </span>
          <span className="font-mono-tech text-[10px] text-[#7CE0AC]">LIVE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3 text-center">
          <div className="rounded-lg bg-[#0D211E] py-1.5 border border-[#F4F0E7]/10">
            <div className="text-[10px] text-[#F4F0E7]/55">Total</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#F4F0E7]">{parkingStats.total}</div>
          </div>
          <div className="rounded-lg bg-[#0D211E] py-1.5 border border-[#C87855]/30">
            <div className="text-[10px] text-[#F0A482]/80">Occupied</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#C87855]">{parkingStats.occupied}</div>
          </div>
          <div className="rounded-lg bg-[#0D211E] py-1.5 border border-[#4E9A74]/35">
            <div className="text-[10px] text-[#7CE0AC]/80">Available</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#6DD09C]">{parkingStats.vacantAvailable}</div>
          </div>
        </div>

        <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F4F0E7]/50 mb-1.5">
          Recent Gate Log (Illustrative)
        </div>
        <div className="space-y-1.5 max-h-[120px] overflow-y-auto arch-scroll pr-1">
          {gateLogs.slice(0, 5).map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between text-[11px] rounded-lg bg-[#202723]/70 px-2.5 py-1.5 border border-[#F4F0E7]/8"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 truncate">
                  {log.decision === 'Approved' ? (
                    <CheckCircle2 className="w-3 h-3 text-[#6DD09C] shrink-0" />
                  ) : log.decision === 'Rejected' ? (
                    <XCircle className="w-3 h-3 text-[#C87855] shrink-0" />
                  ) : (
                    <LogOut className="w-3 h-3 text-[#C8A96A] shrink-0" />
                  )}
                  <span className="font-mono-tech text-[10px] text-[#F4F0E7]">{log.vehicleNumber}</span>
                </div>
                <div className="text-[10px] text-[#F4F0E7]/55 truncate">
                  {log.type} · {log.flat}
                  {log.assignedSlot ? ` → ${log.assignedSlot}` : ''}
                </div>
              </div>
              <span className="font-mono-tech text-[9px] text-[#F4F0E7]/45 shrink-0 ml-2">
                {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
