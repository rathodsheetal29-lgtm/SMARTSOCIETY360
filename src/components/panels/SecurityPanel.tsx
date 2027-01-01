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
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[470px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll border-[2px] border-[#E9A23B]/35">
      {/* Guard Tablet Bezel Top */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#F5F1E9]/10">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
            Security Guard Tablet · Demo
          </span>
          <div className="text-[13px] font-semibold text-[#F5F1E9]">Main Gate Console · Shift B</div>
        </div>
        <button
          onClick={() => setSosActive((p) => !p)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
            sosActive
              ? 'bg-[#E0523A] text-white animate-pulse'
              : 'bg-[#E65D42]/20 border border-[#E65D42]/50 text-[#F58A73] hover:bg-[#E65D42]/35'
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
        <div className="rounded-xl bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
          <QrCode className="w-4 h-4 text-[#E9A23B] mx-auto mb-1" />
          <div className="text-[10px] text-[#F5F1E9]">QR / OTP</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
          <Users className="w-4 h-4 text-[#7CE0AC] mx-auto mb-1" />
          <div className="text-[10px] text-[#F5F1E9]">Help Check-in</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
          <CarTaxiFront className="w-4 h-4 text-[#F3BA62] mx-auto mb-1" />
          <div className="text-[10px] text-[#F5F1E9]">Cab Entry</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
          <History className="w-4 h-4 text-[#F58A73] mx-auto mb-1" />
          <div className="text-[10px] text-[#F5F1E9]">Vehicle Log</div>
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
                ? 'bg-[#E9A23B] text-[#171918] border-[#E9A23B]'
                : 'bg-[#252927] text-[#F5F1E9]/75 border-[#F5F1E9]/12'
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
                ? 'bg-[#3FA67A]/12 border-[#3FA67A]/35'
                : 'bg-[#E65D42]/14 border-[#E65D42]/45'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {item.status === 'approved' ? (
                <UserCheck className="w-4 h-4 text-[#6DD09C] shrink-0" />
              ) : (
                <UserX className="w-4 h-4 text-[#F58A73] shrink-0" />
              )}
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-[#F5F1E9] truncate">{item.name}</div>
                <div className="text-[10px] text-[#F5F1E9]/65 truncate">
                  {item.type} · Flat {item.flat} · {item.time}
                </div>
              </div>
            </div>
            <span
              className={`shrink-0 ml-2 px-2 py-0.5 rounded font-mono-tech text-[9px] font-bold uppercase ${
                item.status === 'approved'
                  ? 'bg-[#3FA67A]/25 text-[#7CE0AC]'
                  : 'bg-[#E65D42]/28 text-[#F79A85]'
              }`}
            >
              {item.status === 'approved' ? 'Verified' : 'Hold / Denied'}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#F5F1E9]/10 flex items-center gap-2 text-[10px] text-[#F5F1E9]/60">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#6DD09C] shrink-0" />
        <span>Guard interface visually separates verified entries (green) from held/unapproved visitors (terracotta) for instant decisions.</span>
      </div>
    </div>
  );
};
