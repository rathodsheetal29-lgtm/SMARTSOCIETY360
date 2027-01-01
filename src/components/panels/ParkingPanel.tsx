import React from 'react';
import { CarFront, Info, LogOut, MousePointerClick } from 'lucide-react';
import { useSociety, ParkingZoneId, ParkingStatus } from '../../store/societyStore';

const ZONES: { id: ParkingZoneId | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All (200)' },
  { id: 'P1', label: 'P1 · Tower A' },
  { id: 'P2', label: 'P2 · Tower B' },
  { id: 'PD', label: 'Podium Deck' },
  { id: 'VZ', label: 'Visitor Zone' },
];

export const ParkingPanel: React.FC = () => {
  const {
    slots,
    parkingStats,
    zoneFilter,
    setZoneFilter,
    selectedSlotId,
    setSelectedSlotId,
    toggleSlotStatus,
    simulateVehicleExit,
    runScenario,
  } = useSociety();

  const selectedSlot = slots.find((s) => s.id === selectedSlotId) || null;
  const occupancyPct = Math.round((parkingStats.occupied / parkingStats.total) * 100);

  return (
    <div className="pointer-events-auto flex flex-col gap-3 w-[370px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll pr-1">
      <div className="arch-panel rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
            Live 3D Inventory · Demo
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-tech bg-[#3FA67A]/20 text-[#7CE0AC] border border-[#3FA67A]/40">
            {occupancyPct}% Full
          </span>
        </div>

        {/* Internally Consistent Summary Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="rounded-xl bg-[#1A1D1B] p-3 border border-[#F5F1E9]/10">
            <div className="text-[11px] text-[#F5F1E9]/60">Total Parking</div>
            <div className="font-mono-tech text-2xl font-bold text-[#F5F1E9]">{parkingStats.total}</div>
            <div className="text-[10px] text-[#F5F1E9]/45">4 Zones × 50 slots</div>
          </div>
          <div className="rounded-xl bg-[#1A1D1B] p-3 border border-[#E65D42]/35">
            <div className="text-[11px] text-[#F58A73]">Occupied</div>
            <div className="font-mono-tech text-2xl font-bold text-[#E65D42]">{parkingStats.occupied}</div>
            <div className="text-[10px] text-[#F5F1E9]/45">Active vehicles</div>
          </div>
          <div className="rounded-xl bg-[#1A1D1B] p-3 border border-[#3FA67A]/40">
            <div className="text-[11px] text-[#7CE0AC]">Vacant / Available</div>
            <div className="font-mono-tech text-2xl font-bold text-[#6DD09C]">{parkingStats.vacantAvailable}</div>
            <div className="text-[10px] text-[#F5F1E9]/45">
              {parkingStats.unassignedVacant} free + {parkingStats.reserved} reserved
            </div>
          </div>
          <div className="rounded-xl bg-[#1A1D1B] p-3 border border-[#E9A23B]/40">
            <div className="text-[11px] text-[#F3BA62]">Reserved</div>
            <div className="font-mono-tech text-2xl font-bold text-[#E9A23B]">{parkingStats.reserved}</div>
            <div className="text-[10px] text-[#F5F1E9]/45">Visitor open: {parkingStats.visitorAvailable}</div>
          </div>
        </div>

        {/* Occupancy Progress Bar */}
        <div className="h-2 rounded-full bg-[#1A1D1B] overflow-hidden flex mb-3">
          <div className="h-full bg-[#E65D42] transition-all duration-500" style={{ width: `${(parkingStats.occupied / 200) * 100}%` }} />
          <div className="h-full bg-[#E9A23B] transition-all duration-500" style={{ width: `${(parkingStats.reserved / 200) * 100}%` }} />
          <div className="h-full bg-[#3FA67A] transition-all duration-500" style={{ width: `${(parkingStats.unassignedVacant / 200) * 100}%` }} />
        </div>

        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#F5F1E9]/75 mb-3">
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-sm bg-[#3FA67A]" /> Vacant</span>
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-sm bg-[#E65D42]" /> Occupied</span>
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-sm bg-[#E9A23B]" /> Reserved</span>
          <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-sm bg-[#737A76]" /> Unavailable</span>
        </div>

        {/* Zone Filter Pills */}
        <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
          Filter by Floor / Zone
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {ZONES.map((z) => (
            <button
              key={z.id}
              onClick={() => setZoneFilter(z.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                zoneFilter === z.id
                  ? 'bg-[#E9A23B] text-[#171918] border-[#E9A23B]'
                  : 'bg-[#252927]/80 text-[#F5F1E9]/80 border-[#F5F1E9]/12 hover:border-[#E9A23B]/45'
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>

        {/* Quick Sync Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => runScenario('preapproved')}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#3FA67A]/22 border border-[#3FA67A]/50 hover:bg-[#3FA67A]/35 text-[11px] font-medium text-[#7CE0AC]"
          >
            <CarFront className="w-3.5 h-3.5" /> Park Demo Car
          </button>
          <button
            onClick={simulateVehicleExit}
            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#252927] border border-[#F5F1E9]/15 hover:border-[#E9A23B]/50 text-[11px] font-medium text-[#F5F1E9]"
          >
            <LogOut className="w-3.5 h-3.5 text-[#E9A23B]" /> Exit Vehicle
          </button>
        </div>
      </div>

      {/* Interactive Slot Inspector */}
      <div className="arch-panel rounded-2xl p-4">
        {selectedSlot ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E9A23B]">
                  Admin Slot Inspector
                </div>
                <div className="text-xl font-bold font-mono-tech text-[#F5F1E9]">
                  Slot {selectedSlot.id}
                </div>
              </div>
              <button
                onClick={() => setSelectedSlotId(null)}
                className="text-[11px] text-[#F5F1E9]/55 hover:text-[#F5F1E9]"
              >
                Clear
              </button>
            </div>
            <div className="space-y-1.5 text-[12px] mb-3 bg-[#1A1D1B] rounded-xl p-3 border border-[#F5F1E9]/10">
              <div className="flex justify-between">
                <span className="text-[#F5F1E9]/55">Zone</span>
                <span className="text-[#F5F1E9] font-medium">{selectedSlot.zoneName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F5F1E9]/55">Status</span>
                <span className="capitalize font-semibold text-[#E9A23B]">{selectedSlot.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F5F1E9]/55">Slot Type</span>
                <span className="text-[#F5F1E9]">{selectedSlot.ownerType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F5F1E9]/55">Assigned Flat</span>
                <span className="text-[#F5F1E9] font-mono-tech">
                  {selectedSlot.flatNumber || '— Open Pool —'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F5F1E9]/55">Vehicle Reg.</span>
                <span className="text-[#F5F1E9] font-mono-tech">
                  {selectedSlot.vehicleNumber || '— None —'}
                </span>
              </div>
            </div>
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50 mb-1.5">
              Simulate State Change
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(['vacant', 'occupied', 'reserved', 'unavailable'] as ParkingStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => toggleSlotStatus(selectedSlot.id, st)}
                  className={`py-1.5 rounded-lg text-[10px] capitalize font-medium border transition ${
                    selectedSlot.status === st
                      ? 'bg-[#E9A23B] text-[#171918] border-[#E9A23B]'
                      : 'bg-[#252927] text-[#F5F1E9]/75 border-[#F5F1E9]/12 hover:border-[#E9A23B]/40'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2.5 text-[12px] text-[#F5F1E9]/75">
            <MousePointerClick className="w-4 h-4 text-[#E9A23B] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#F5F1E9]">Click any 3D parking slot</span> in the deck to inspect flat allocation, vehicle registration, and toggle its live state.
            </div>
          </div>
        )}

        <div className="mt-3 pt-2.5 border-t border-[#F5F1E9]/10 flex items-start gap-2 text-[10px] text-[#F5F1E9]/55 leading-relaxed">
          <Info className="w-3.5 h-3.5 text-[#E9A23B] shrink-0 mt-0.5" />
          <span>
            Illustrative demo counts (142 + 46 + 12 = 200). Real-time live occupancy requires verified gate entry/exit data, parking sensors, or camera-based validation.
          </span>
        </div>
      </div>
    </div>
  );
};
