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
            <span className="inline-flex h-2 w-2 rounded-full bg-[#E9A23B] animate-pulse-soft" />
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E9A23B]">
              Demo Simulation · Local Only
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech uppercase tracking-wider border ${
              gateState === 'open' || gateState === 'opening'
                ? 'bg-[#3FA67A]/20 text-[#7CE0AC] border-[#3FA67A]/50'
                : gateState === 'closing'
                ? 'bg-[#E9A23B]/20 text-[#F3BA62] border-[#E9A23B]/40'
                : 'bg-[#E65D42]/20 text-[#F58A73] border-[#E65D42]/40'
            }`}
          >
            Gate {gateState}
          </span>
        </div>

        {/* Live Status Message */}
        <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/20 px-3 py-2.5 mb-3">
          <div className="flex items-center gap-2 text-[12px] text-[#F5F1E9] leading-snug">
            <Radio className="w-3.5 h-3.5 text-[#E9A23B] shrink-0" />
            <span>{gateMessage}</span>
          </div>
        </div>

        {/* Scenario Buttons */}
        <div className="grid grid-cols-1 gap-2 mb-3">
          <button
            onClick={() => runScenario('preapproved')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'preapproved'
                ? 'bg-[#3FA67A]/22 border-[#6DD09C]/60 text-[#F5F1E9]'
                : 'bg-[#252927]/75 border-[#F5F1E9]/12 text-[#F5F1E9]/90 hover:border-[#E9A23B]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#3FA67A]/20 text-[#7CE0AC]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario A · Pre-Approved Visitor</div>
                <div className="text-[10px] text-[#F5F1E9]/60">ANPR auto-match → Gate opens automatically</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#E9A23B]">PLAY</span>
          </button>

          <button
            onClick={() => runScenario('request')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'request'
                ? 'bg-[#E9A23B]/18 border-[#E9A23B]/60 text-[#F5F1E9]'
                : 'bg-[#252927]/75 border-[#F5F1E9]/12 text-[#F5F1E9]/90 hover:border-[#E9A23B]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#E9A23B]/20 text-[#F3BA62]">
                <Car className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario B · Visitor Request</div>
                <div className="text-[10px] text-[#F5F1E9]/60">Unknown plate → Resident Approve / Reject</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#E9A23B]">PLAY</span>
          </button>

          <button
            onClick={() => runScenario('delivery')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition ${
              scenario === 'delivery'
                ? 'bg-[#E65D42]/20 border-[#E65D42]/60 text-[#F5F1E9]'
                : 'bg-[#252927]/75 border-[#F5F1E9]/12 text-[#F5F1E9]/90 hover:border-[#E9A23B]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#E65D42]/20 text-[#F58A73]">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[12px] font-semibold">Scenario C · Delivery Entry</div>
                <div className="text-[10px] text-[#F5F1E9]/60">Guard logs parcel → 15-min pass entry</div>
              </div>
            </div>
            <span className="font-mono-tech text-[10px] text-[#E9A23B]">PLAY</span>
          </button>
        </div>

        {/* Interactive Resident Approval Prompt (Scenario B) */}
        {pendingApproval && (
          <div className="mb-3 rounded-xl border border-[#E9A23B]/65 bg-[#292D2B] p-3 animate-fade-up">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E9A23B]">
                Simulated Resident Alert · Flat {activeVehicle.hostFlat}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E65D42]/25 text-[#F58A73]">
                Awaiting
              </span>
            </div>
            <p className="text-[12px] font-medium text-[#F5F1E9] mb-0.5">
              {activeVehicle.name} ({activeVehicle.plate})
            </p>
            <p className="text-[11px] text-[#F5F1E9]/65 mb-2.5">{activeVehicle.purpose}</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => decideVisitorApproval(true)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#3FA67A] hover:bg-[#5CAE85] text-[#171918] font-semibold text-[12px] transition"
              >
                <UserCheck className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                onClick={() => decideVisitorApproval(false)}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#E65D42] hover:bg-[#ED7057] text-[#171918] font-semibold text-[12px] transition"
              >
                <UserX className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        )}

        {/* Active Stepper */}
        {activeSteps.length > 0 && (
          <div className="mb-3 rounded-xl bg-[#1A1D1B]/90 border border-[#F5F1E9]/10 p-2.5">
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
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
                          ? 'bg-[#3FA67A] text-[#171918]'
                          : current
                          ? 'bg-[#E9A23B] text-[#171918]'
                          : 'bg-[#F5F1E9]/10 text-[#F5F1E9]/45'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <span
                      className={
                        current
                          ? 'text-[#F5F1E9] font-medium'
                          : done
                          ? 'text-[#7CE0AC]/85'
                          : 'text-[#F5F1E9]/45'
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
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E9A23B]/50 text-[11px] font-medium text-[#F5F1E9]"
          >
            <LogOut className="w-3.5 h-3.5 text-[#E9A23B]" /> Exit Vehicle
          </button>
          <button
            onClick={resetDemo}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E65D42]/50 text-[11px] font-medium text-[#F5F1E9]"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#E65D42]" /> Reset Demo
          </button>
        </div>
      </div>

      {/* Synced Live Parking Counter + Recent Audit Log */}
      <div className="arch-panel rounded-2xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E9A23B]">
            Synced Gate LED · Parking
          </span>
          <span className="font-mono-tech text-[10px] text-[#7CE0AC]">LIVE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3 text-center">
          <div className="rounded-lg bg-[#1A1D1B] py-1.5 border border-[#F5F1E9]/10">
            <div className="text-[10px] text-[#F5F1E9]/55">Total</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#F5F1E9]">{parkingStats.total}</div>
          </div>
          <div className="rounded-lg bg-[#1A1D1B] py-1.5 border border-[#E65D42]/30">
            <div className="text-[10px] text-[#F58A73]/80">Occupied</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#E65D42]">{parkingStats.occupied}</div>
          </div>
          <div className="rounded-lg bg-[#1A1D1B] py-1.5 border border-[#3FA67A]/35">
            <div className="text-[10px] text-[#7CE0AC]/80">Available</div>
            <div className="font-mono-tech text-[16px] font-bold text-[#6DD09C]">{parkingStats.vacantAvailable}</div>
          </div>
        </div>

        <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
          Recent Gate Log (Illustrative)
        </div>
        <div className="space-y-1.5 max-h-[120px] overflow-y-auto arch-scroll pr-1">
          {gateLogs.slice(0, 5).map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between text-[11px] rounded-lg bg-[#252927]/70 px-2.5 py-1.5 border border-[#F5F1E9]/8"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 truncate">
                  {log.decision === 'Approved' ? (
                    <CheckCircle2 className="w-3 h-3 text-[#6DD09C] shrink-0" />
                  ) : log.decision === 'Rejected' ? (
                    <XCircle className="w-3 h-3 text-[#E65D42] shrink-0" />
                  ) : (
                    <LogOut className="w-3 h-3 text-[#E9A23B] shrink-0" />
                  )}
                  <span className="font-mono-tech text-[10px] text-[#F5F1E9]">{log.vehicleNumber}</span>
                </div>
                <div className="text-[10px] text-[#F5F1E9]/55 truncate">
                  {log.type} · {log.flat}
                  {log.assignedSlot ? ` → ${log.assignedSlot}` : ''}
                </div>
              </div>
              <span className="font-mono-tech text-[9px] text-[#F5F1E9]/45 shrink-0 ml-2">
                {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
