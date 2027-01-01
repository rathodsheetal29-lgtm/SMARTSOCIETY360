import React, { useState } from 'react';
import { QrCode, ShieldAlert, UserCheck, UserX, CarTaxiFront, Users, History, CheckCircle2 } from 'lucide-react';

export const SecurityPanel: React.FC = () => {
  const [sosActive, setSosActive] = useState(false);
  const [filter, setFilter] = useState<'all' | 'approved' | 'unapproved'>('all');

  const entries = [
    { name: 'Dr. Kavita Nair', type: 'Pre-Approved QR', flat: 'A-302', code: 'QR-9821', status: 'approved', time: '13:45' },
    { name: 'Sunita Bai (Domestic Help)', type: 'Daily Staff Pass', flat: 'A-804, B-201', code: 'BIO-114', status: 'approved', time: '13:38' },
    { name: 'Cab · GJ-01-TA-3319', type: 'OTP Verified', flat: 'C-602', code: 'OTP-4812', status: 'approved', time: '13:31' },
    { name: 'Unknown Solicitor', type: 'Walk-in Request', flat: 'B-502', code: 'HOLD', status: 'unapproved', time: '13:24' },
    { name: 'Courier · Unregistered', type: 'No Host Confirmation', flat: 'A-104', code: 'DENIED', status: 'unapproved', time: '13:15' },
  ];

  const visible = entries.filter((e) => (filter === 'all' ? true : e.status === filter));

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[470px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll border-[2px] border-[#C8A96A]/35">
      {/* Guard Tablet Bezel Top */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#F4F0E7]/10">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A]">
            Security Guard Tablet · Demo
          </span>
          <div className="text-[13px] font-semibold text-[#F4F0E7]">Main Gate Console · Shift B</div>
        </div>
        <button
          onClick={() => setSosActive((p) => !p)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
            sosActive
              ? 'bg-[#E0523A] text-white animate-pulse'
              : 'bg-[#C87855]/20 border border-[#C87855]/50 text-[#F0A482] hover:bg-[#C87855]/35'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" /> {sosActive ? 'SOS ACTIVE (DEMO)' : 'Emergency Alert'}
        </button>
      </div>

      {sosActive && (
        <div className="mb-3 rounded-xl bg-[#C84B31]/25 border border-[#E0523A] p-2.5 text-[11px] text-[#FFE2DC]">
          <strong>Simulated SOS Broadcast:</strong> Alert dispatched to Security Supervisor, Management Committee & Gate Intercoms. Click button again to clear.
        </div>
      )}

      {/* Quick Verification Tiles */}
      <div className="grid grid-cols-4 gap-2 mb-3 text-center">
        <div className="rounded-xl bg-[#0D211E] p-2 border border-[#F4F0E7]/10">
          <QrCode className="w-4 h-4 text-[#C8A96A] mx-auto mb-1" />
          <div className="text-[10px] text-[#F4F0E7]">QR / OTP</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2 border border-[#F4F0E7]/10">
          <Users className="w-4 h-4 text-[#7CE0AC] mx-auto mb-1" />
          <div className="text-[10px] text-[#F4F0E7]">Help Check-in</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2 border border-[#F4F0E7]/10">
          <CarTaxiFront className="w-4 h-4 text-[#E5C98E] mx-auto mb-1" />
          <div className="text-[10px] text-[#F4F0E7]">Cab Entry</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2 border border-[#F4F0E7]/10">
          <History className="w-4 h-4 text-[#F0A482] mx-auto mb-1" />
          <div className="text-[10px] text-[#F4F0E7]">Vehicle Log</div>
        </div>
      </div>

      {/* Approved vs Unapproved Filter */}
      <div className="flex items-center gap-1.5 mb-2.5">
        {(['all', 'approved', 'unapproved'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold capitalize border transition ${
              filter === f
                ? 'bg-[#C8A96A] text-[#0B1F1C] border-[#C8A96A]'
                : 'bg-[#202723] text-[#F4F0E7]/75 border-[#F4F0E7]/12'
            }`}
          >
            {f === 'all' ? 'All Entries' : f}
          </button>
        ))}
      </div>

      {/* Entries Queue */}
      <div className="space-y-2">
        {visible.map((item) => (
          <div
            key={item.name + item.time}
            className={`flex items-center justify-between rounded-xl px-3 py-2 border ${
              item.status === 'approved'
                ? 'bg-[#4E9A74]/12 border-[#4E9A74]/35'
                : 'bg-[#C87855]/14 border-[#C87855]/45'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {item.status === 'approved' ? (
                <UserCheck className="w-4 h-4 text-[#6DD09C] shrink-0" />
              ) : (
                <UserX className="w-4 h-4 text-[#F0A482] shrink-0" />
              )}
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-[#F4F0E7] truncate">{item.name}</div>
                <div className="text-[10px] text-[#F4F0E7]/65 truncate">
                  {item.type} · Flat {item.flat} · {item.time}
                </div>
              </div>
            </div>
            <span
              className={`shrink-0 ml-2 px-2 py-0.5 rounded font-mono-tech text-[9px] font-bold uppercase ${
                item.status === 'approved'
                  ? 'bg-[#4E9A74]/25 text-[#7CE0AC]'
                  : 'bg-[#C87855]/28 text-[#F5B091]'
              }`}
            >
              {item.status === 'approved' ? 'Verified' : 'Hold / Denied'}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#F4F0E7]/10 flex items-center gap-2 text-[10px] text-[#F4F0E7]/60">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#6DD09C] shrink-0" />
        <span>Guard interface visually separates verified entries (green) from held/unapproved visitors (terracotta) for instant decisions.</span>
      </div>
    </div>
  );
};
