import React, { useState } from 'react';
import {
  Car,
  Bike,
  LogOut,
  ShieldAlert,
  WifiOff,
  RotateCcw,
  Radio,
  Camera,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Smartphone,
  Shield,
  LayoutDashboard,
} from 'lucide-react';
import { useSociety, HardwareKey } from '../../store/societyStore';

const HARDWARE_ITEMS: { key: HardwareKey; label: string; icon: React.ReactNode }[] = [
  { key: 'entryRfid', label: 'Entry RFID Reader', icon: <Radio className="w-3.5 h-3.5" /> },
  { key: 'exitRfid', label: 'Exit RFID Reader', icon: <Radio className="w-3.5 h-3.5" /> },
  { key: 'anprCamera', label: 'ANPR Camera', icon: <Camera className="w-3.5 h-3.5" /> },
  { key: 'boomBarrier', label: 'Boom Barrier', icon: <Cpu className="w-3.5 h-3.5" /> },
  { key: 'parkingSensors', label: 'Parking Sensors', icon: <Radio className="w-3.5 h-3.5" /> },
  { key: 'cctv', label: 'CCTV Cameras', icon: <Camera className="w-3.5 h-3.5" /> },
  { key: 'networkGateway', label: 'Network Gateway', icon: <Cpu className="w-3.5 h-3.5" /> },
];

export const HardwareDemoPanel: React.FC = () => {
  const {
    slots,
    selectedSlotId,
    setSelectedSlotId,
    carStats,
    bikeStats,
    parkingStats,
    hardware,
    hwDemo,
    gateState,
    gateLogs,
    simulateCarEntry,
    simulateBikeEntry,
    simulateCarExit,
    simulateBikeExit,
    simulateUnauthorizedVehicle,
    toggleHardwareFailure,
    toggleHardwareDevice,
    confirmManualHardwareVerify,
    resetHardwareDemo,
    wrongParkingAlert,
    simulateWrongParking,
    dispatchSecurityForWrongParking,
    resolveWrongParking,
  } = useSociety();

  const [tab, setTab] = useState<'controls' | 'map' | 'hardware' | 'sync'>('controls');
  const [mapCategory, setMapCategory] = useState<'Car' | 'Bike'>('Car');

  const mapSlots = slots.filter((s) => s.category === mapCategory);
  const inspectedSlot = slots.find((s) => s.id === selectedSlotId) || null;
  const anyOffline = Object.values(hardware).some((v) => v === 'offline');

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[480px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      {/* Header & DEMO SIMULATION Badge */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className={`inline-flex h-2 w-2 rounded-full ${anyOffline ? 'bg-[#E65D42]' : 'bg-[#3FA67A]'} animate-pulse-soft`} />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
            Demo Simulation · No Live Hardware
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono-tech uppercase bg-[#1A1D1B] border border-[#F5F1E9]/14 text-[#F5F1E9]">
          Gate {gateState}
        </span>
      </div>

      {/* Quick Car / Bike Live Summary */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-xl bg-[#1A1D1B] border border-[#E65D42]/35 px-3 py-2 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-[#E65D42] font-mono-tech uppercase">Car (C-001–100)</div>
            <div className="text-[12px] font-semibold text-[#F5F1E9]">
              {carStats.available} Open · <span className="text-[#E65D42]">{carStats.occupied} Full</span>
            </div>
          </div>
          <Car className="w-4 h-4 text-[#E65D42]" />
        </div>
        <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/35 px-3 py-2 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-[#E9A23B] font-mono-tech uppercase">Bike (B-001–100)</div>
            <div className="text-[12px] font-semibold text-[#F5F1E9]">
              {bikeStats.available} Open · <span className="text-[#E9A23B]">{bikeStats.occupied} Full</span>
            </div>
          </div>
          <Bike className="w-4 h-4 text-[#E9A23B]" />
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 bg-[#1A1D1B] p-1 rounded-xl border border-[#F5F1E9]/10 mb-3">
        {([
          { id: 'controls', label: 'Controls' },
          { id: 'map', label: 'Parking Map' },
          { id: 'hardware', label: 'Hardware' },
          { id: 'sync', label: 'Sync View' },
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`py-1.5 rounded-lg text-[10px] font-semibold transition ${
              tab === t.id ? 'bg-[#E65D42] text-[#FFFFFF]' : 'text-[#F5F1E9]/70 hover:text-[#FFFFFF]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Offline Warning Banner */}
      {anyOffline && (
        <div className="mb-3 rounded-xl bg-[#E65D42]/20 border border-[#E65D42] px-3 py-2 flex items-start gap-2 text-[11px] text-[#FFE2DC]">
          <AlertTriangle className="w-4 h-4 text-[#E9A23B] shrink-0 mt-0.5" />
          <span>
            <strong>Hardware Fault Active:</strong> One or more devices offline. Manual guard verification is enabled to keep society traffic moving safely.
          </span>
        </div>
      )}

      {/* TAB 1 — CONTROLS */}
      {tab === 'controls' && (
        <div className="space-y-2.5">
          {/* Live Status Readout */}
          <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/25 p-3">
            <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#E9A23B] mb-1">
              <span>{hwDemo.mode === 'idle' ? 'SYSTEM READY' : hwDemo.mode.toUpperCase()}</span>
              <span>{hwDemo.lastUpdated}</span>
            </div>
            <div className="text-[12px] text-[#F5F1E9] leading-snug">{hwDemo.message}</div>
            {hwDemo.slotId && (
              <div className="mt-1.5 text-[10px] font-mono-tech text-[#7CE0AC]">
                Allocated Slot: {hwDemo.slotId} · Plate: {hwDemo.plate} · Tag: {hwDemo.rfidTag}
              </div>
            )}
          </div>

          {/* Manual Guard Verification Prompt (when Hardware Failure active) */}
          {hwDemo.manualOverridePending && (
            <div className="rounded-xl bg-[#292D2B] border-2 border-[#E9A23B] p-3 animate-fade-up">
              <div className="text-[11px] font-bold text-[#E9A23B] mb-1">
                Manual Guard Verification Required
              </div>
              <div className="text-[11px] text-[#F5F1E9]/85 mb-2.5">
                {hwDemo.ownerName} ({hwDemo.flatNumber}) · Plate {hwDemo.plate}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => confirmManualHardwareVerify(true)}
                  className="py-1.5 rounded-lg bg-[#3FA67A] text-[#FFFFFF] text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Authorize Entry
                </button>
                <button
                  onClick={() => confirmManualHardwareVerify(false)}
                  className="py-1.5 rounded-lg bg-[#E65D42] text-[#FFFFFF] text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" /> Deny Entry
                </button>
              </div>
            </div>
          )}

          {/* All 7 Requested Demo Control Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button onClick={simulateCarEntry} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#3FA67A] hover:bg-[#49B888] text-[#FFFFFF] text-[11px] font-semibold transition">
              <Car className="w-3.5 h-3.5" /> Simulate Car Entry
            </button>
            <button onClick={simulateBikeEntry} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#E9A23B] hover:bg-[#F2B252] text-[#202321] text-[11px] font-bold transition">
              <Bike className="w-3.5 h-3.5" /> Simulate Bike Entry
            </button>
            <button onClick={simulateCarExit} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E65D42]/60 text-[#F5F1E9] text-[11px] font-medium transition">
              <LogOut className="w-3.5 h-3.5 text-[#E65D42]" /> Simulate Car Exit
            </button>
            <button onClick={simulateBikeExit} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E9A23B]/60 text-[#F5F1E9] text-[11px] font-medium transition">
              <LogOut className="w-3.5 h-3.5 text-[#E9A23B]" /> Simulate Bike Exit
            </button>
            <button onClick={simulateUnauthorizedVehicle} className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#E65D42]/22 border border-[#E65D42]/55 hover:bg-[#E65D42]/35 text-[#F58A73] text-[11px] font-semibold transition">
              <ShieldAlert className="w-3.5 h-3.5" /> Unauthorized Vehicle
            </button>
            <button onClick={toggleHardwareFailure} className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl border text-[11px] font-semibold transition ${anyOffline ? 'bg-[#E65D42] border-[#E65D42] text-[#FFFFFF]' : 'bg-[#252927] border-[#E9A23B]/45 text-[#E9A23B] hover:bg-[#E9A23B]/15'}`}>
              <WifiOff className="w-3.5 h-3.5" /> {anyOffline ? 'Restore Hardware' : 'Hardware Failure'}
            </button>
          </div>
          <button
            onClick={simulateWrongParking}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#E65D42] hover:bg-[#ED7057] text-[#FFFFFF] text-[11px] font-bold transition shadow-md"
          >
            <AlertTriangle className="w-3.5 h-3.5" /> Simulate Wrong Parking (Owner Alert)
          </button>

          {/* Live Owner Push Notification Card */}
          {wrongParkingAlert.active && (
            <div className="rounded-2xl bg-[#F5F1E9] text-[#202321] p-3 border-2 border-[#E65D42] shadow-lg animate-fade-up">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase font-bold text-[#E65D42]">
                  <Smartphone className="w-3.5 h-3.5" /> Owner Push Alert · Flat {wrongParkingAlert.ownerFlat}
                </span>
                <span className="text-[9px] font-mono-tech text-[#737A76]">{wrongParkingAlert.timestamp}</span>
              </div>
              <div className="text-[12px] font-bold text-[#202321]">
                Someone parked in your allocated slot {wrongParkingAlert.slotId}!
              </div>
              <div className="text-[10px] text-[#202321]/80 mt-1 space-y-0.5 font-mono-tech">
                <div>Expected: <strong>{wrongParkingAlert.ownerPlate}</strong> (Your Car)</div>
                <div className="text-[#B83920]">Detected: <strong>{wrongParkingAlert.intruderPlate}</strong> (Mismatch)</div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2.5">
                <button
                  onClick={dispatchSecurityForWrongParking}
                  disabled={wrongParkingAlert.status === 'security-dispatched'}
                  className="py-1.5 rounded-lg bg-[#E9A23B] hover:bg-[#F2B252] text-[#202321] text-[10px] font-bold disabled:opacity-65 transition"
                >
                  {wrongParkingAlert.status === 'security-dispatched' ? 'Guard Dispatched' : 'Alert Security'}
                </button>
                <button
                  onClick={resolveWrongParking}
                  className="py-1.5 rounded-lg bg-[#3FA67A] hover:bg-[#49B888] text-[#FFFFFF] text-[10px] font-bold transition"
                >
                  Mark Slot Cleared
                </button>
              </div>
            </div>
          )}

          {wrongParkingAlert.status === 'resolved' && !wrongParkingAlert.active && (
            <div className="rounded-xl bg-[#3FA67A]/18 border border-[#3FA67A]/45 px-3 py-2 text-[11px] text-[#7CE0AC] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {wrongParkingAlert.message}
            </div>
          )}

          <button onClick={resetHardwareDemo} className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/14 hover:border-[#F5F1E9]/40 text-[11px] font-medium text-[#F5F1E9] transition">
            <RotateCcw className="w-3.5 h-3.5 text-[#E9A23B]" /> Reset Demo
          </button>
        </div>
      )}

      {/* TAB 2 — INTERACTIVE PARKING MAP (C-001–C-100 & B-001–B-100) */}
      {tab === 'map' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                onClick={() => setMapCategory('Car')}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  mapCategory === 'Car' ? 'bg-[#E65D42] border-[#E65D42] text-white' : 'bg-[#1A1D1B] border-[#F5F1E9]/12 text-[#F5F1E9]/75'
                }`}
              >
                Car · C-001–100
              </button>
              <button
                onClick={() => setMapCategory('Bike')}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  mapCategory === 'Bike' ? 'bg-[#E9A23B] border-[#E9A23B] text-[#202321]' : 'bg-[#1A1D1B] border-[#F5F1E9]/12 text-[#F5F1E9]/75'
                }`}
              >
                Bike · B-001–100
              </button>
            </div>
            <span className="text-[10px] font-mono-tech text-[#737A76]">100 Slots</span>
          </div>

          {/* 10x10 Slot Grid */}
          <div className="grid grid-cols-10 gap-1 rounded-xl bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
            {mapSlots.map((s) => {
              const colorClass =
                s.status === 'vacant'
                  ? 'bg-[#3FA67A] text-[#0F1F18]'
                  : s.status === 'occupied'
                  ? 'bg-[#E65D42] text-white'
                  : s.status === 'reserved'
                  ? 'bg-[#E9A23B] text-[#202321]'
                  : 'bg-[#737A76] text-white';
              const isSelected = selectedSlotId === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedSlotId(s.id)}
                  title={`${s.id} · ${s.status}`}
                  className={`h-6 rounded text-[8px] font-mono-tech font-bold transition ${colorClass} ${
                    isSelected ? 'ring-2 ring-white scale-110 z-10' : 'hover:opacity-85'
                  }`}
                >
                  {s.id.split('-')[1]}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 text-[10px] text-[#F5F1E9]/75">
            <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-[#3FA67A]" /> Available</span>
            <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-[#E65D42]" /> Occupied</span>
            <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-[#E9A23B]" /> Reserved</span>
            <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-[#737A76]" /> Unavailable</span>
          </div>

          {/* Clicked Slot Details */}
          {inspectedSlot ? (
            <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/40 p-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
              <div><span className="text-[#737A76]">Slot:</span> <strong className="font-mono-tech text-[#FFFFFF]">{inspectedSlot.id}</strong></div>
              <div><span className="text-[#737A76]">Category:</span> <strong className="text-[#FFFFFF]">{inspectedSlot.category}</strong></div>
              <div><span className="text-[#737A76]">Status:</span> <strong className="capitalize text-[#E9A23B]">{inspectedSlot.status === 'vacant' ? 'Available' : inspectedSlot.status}</strong></div>
              <div><span className="text-[#737A76]">Flat:</span> <strong className="font-mono-tech text-[#FFFFFF]">{inspectedSlot.flatNumber || 'Open'}</strong></div>
            </div>
          ) : (
            <div className="text-[10px] text-[#737A76] text-center">Click any slot above (or in 3D) to inspect details.</div>
          )}
        </div>
      )}

      {/* TAB 3 — LIVE HARDWARE CONTROL PANEL */}
      {tab === 'hardware' && (
        <div className="space-y-1.5">
          <div className="text-[10px] text-[#737A76] mb-1">
            Click any device below to toggle Online / Offline fault simulation (illustrative only).
          </div>
          {HARDWARE_ITEMS.map((item) => {
            const online = hardware[item.key] === 'online';
            return (
              <button
                key={item.key}
                onClick={() => toggleHardwareDevice(item.key)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-[12px] transition ${
                  online
                    ? 'bg-[#1A1D1B] border-[#3FA67A]/35 text-[#F5F1E9] hover:border-[#E9A23B]'
                    : 'bg-[#E65D42]/18 border-[#E65D42]/65 text-[#FFE2DC]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className={online ? 'text-[#3FA67A]' : 'text-[#E65D42]'}>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className={`font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded ${online ? 'bg-[#3FA67A]/20 text-[#7CE0AC]' : 'bg-[#E65D42]/30 text-[#FFFFFF]'}`}>
                  {online ? 'Online' : 'Offline'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 4 — SYNCHRONIZED DASHBOARDS VIEW */}
      {tab === 'sync' && (
        <div className="space-y-2">
          <div className="rounded-xl bg-[#F5F1E9] text-[#202321] p-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 font-bold text-[#E65D42] text-[10px] font-mono-tech uppercase mb-1">
              <Smartphone className="w-3.5 h-3.5" /> Resident App (Live Sync)
            </div>
            <div>Last Event: <strong>{hwDemo.message}</strong></div>
          </div>

          <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/35 p-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 font-bold text-[#E9A23B] text-[10px] font-mono-tech uppercase mb-1">
              <Shield className="w-3.5 h-3.5" /> Security Dashboard (Latest Entry)
            </div>
            {gateLogs[0] && (
              <div className="flex justify-between">
                <span>{gateLogs[0].vehicleNumber} · {gateLogs[0].flat}</span>
                <span className="font-mono-tech text-[#7CE0AC]">{gateLogs[0].decision}</span>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-[#1A1D1B] border border-[#3FA67A]/35 p-2.5 text-[11px]">
            <div className="flex items-center gap-1.5 font-bold text-[#7CE0AC] text-[10px] font-mono-tech uppercase mb-1">
              <LayoutDashboard className="w-3.5 h-3.5" /> Admin Portal (Unified Counts)
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono-tech text-center mt-1">
              <div><div className="text-[9px] text-[#737A76]">TOTAL</div><div className="font-bold">{parkingStats.total}</div></div>
              <div><div className="text-[9px] text-[#E65D42]">OCCUPIED</div><div className="font-bold text-[#E65D42]">{parkingStats.occupied}</div></div>
              <div><div className="text-[9px] text-[#3FA67A]">OPEN</div><div className="font-bold text-[#3FA67A]">{parkingStats.unassignedVacant}</div></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
