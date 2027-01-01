import React, { useState } from 'react';
import {
  UserCheck,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowRight,
  LogOut,
  RotateCcw,
  Plus,
  Lock,
  Shield,
  Home,
} from 'lucide-react';
import { useSociety, StaffRole } from '../../store/societyStore';

const ROLES: StaffRole[] = ['Maid', 'Cook', 'Cleaner', 'Driver', 'Nanny', 'Other'];

export const StaffManagementPanel: React.FC = () => {
  const {
    staffList,
    maidVisits,
    staffLogs,
    staffMessage,
    simulateMaidEntry,
    simulateFlatVisit,
    completeCurrentMaidVisit,
    moveToNextMaidFlat,
    simulateMaidExit,
    toggleRevokeMaidAccess,
    addStaffProfile,
    resetStaffDemo,
  } = useSociety();

  const [tab, setTab] = useState<'flow' | 'directory' | 'admin' | 'resident'>('flow');
  const [roleFilter, setRoleFilter] = useState<StaffRole | 'ALL'>('ALL');
  const [residentFlat, setResidentFlat] = useState('A-101');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<StaffRole>('Maid');
  const [newMobile, setNewMobile] = useState('');
  const [newFlat, setNewFlat] = useState('A-101');

  const sunita = staffList.find((s) => s.id === 'STF-101')!;
  const stats = {
    total: staffList.length,
    inside: staffList.filter((s) => s.attendanceStatus === 'inside').length,
    notArrived: staffList.filter((s) => s.attendanceStatus === 'not-arrived').length,
    exited: staffList.filter((s) => s.attendanceStatus === 'exited').length,
    flagged: staffList.filter((s) => s.verificationStatus === 'revoked' || s.verificationStatus === 'expired').length,
  };

  const filteredStaff = roleFilter === 'ALL' ? staffList : staffList.filter((s) => s.role === roleFilter);
  const residentScopedStaff = staffList.filter((s) => s.authorizedFlats.includes(residentFlat));
  const residentVisit = maidVisits.find((v) => v.flat === residentFlat);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addStaffProfile({ name: newName, role: newRole, mobile: newMobile, flat: newFlat });
    setNewName('');
    setNewMobile('');
    setShowAddForm(false);
  };

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[500px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      {/* Header & Privacy Simulation Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#3FA67A] animate-pulse-soft" />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#E9A23B]">
            Demo Simulation · Event-Based Privacy
          </span>
        </div>
        <span className="flex items-center gap-1 text-[9px] font-mono-tech text-[#737A76]">
          <Lock className="w-3 h-3 text-[#3FA67A]" /> No GPS Tracking
        </span>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 gap-1 bg-[#1A1D1B] p-1 rounded-xl border border-[#F5F1E9]/10 mb-3">
        {([
          { id: 'flow', label: 'Live Flow' },
          { id: 'directory', label: 'Directory' },
          { id: 'admin', label: 'Admin Portal' },
          { id: 'resident', label: 'Resident View' },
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

      {/* TAB 1: LIVE MORNING ENTRY & VISIT FLOW */}
      {tab === 'flow' && (
        <div className="space-y-2.5">
          {/* Sunita Patel Active Profile Card */}
          <div className="rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/12 p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-[#FFFFFF] shrink-0"
                style={{ backgroundColor: sunita.avatarColor }}
              >
                {sunita.initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-bold text-[#F5F1E9]">{sunita.name}</span>
                  <span className="text-[9px] font-mono-tech text-[#E9A23B]">{sunita.id}</span>
                </div>
                <div className="text-[10px] text-[#737A76] truncate">
                  {sunita.role} · {sunita.mobile} · Consent ✓
                </div>
                <div className="text-[10px] text-[#F5F1E9]/75 font-mono-tech">
                  Flats: {sunita.authorizedFlats.join(', ')}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-mono-tech font-bold uppercase ${
                  sunita.verificationStatus === 'revoked'
                    ? 'bg-[#E65D42]/25 text-[#F58A73]'
                    : sunita.attendanceStatus === 'inside'
                    ? 'bg-[#3FA67A]/22 text-[#7CE0AC]'
                    : sunita.attendanceStatus === 'exited'
                    ? 'bg-[#E9A23B]/20 text-[#F3BA62]'
                    : 'bg-[#737A76]/25 text-[#F5F1E9]/75'
                }`}
              >
                {sunita.verificationStatus === 'revoked' ? 'Revoked' : sunita.attendanceStatus.replace('-', ' ')}
              </span>
              {sunita.entryTime && (
                <div className="text-[9px] font-mono-tech text-[#737A76] mt-0.5">
                  In: {sunita.entryTime}{sunita.exitTime ? ` · Out: ${sunita.exitTime}` : ''}
                </div>
              )}
            </div>
          </div>

          {/* Live Status Feed */}
          <div className="rounded-xl bg-[#252927] border border-[#E9A23B]/30 px-3 py-2 text-[11px] text-[#F5F1E9]">
            {staffMessage}
          </div>

          {/* Sequential Authorized Flat Visits (A-101 → A-203 → B-105) */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#737A76]">
              Authorized Flat Visit Sequence (Event-Based)
            </div>
            {maidVisits.map((v, i) => (
              <div
                key={v.flat}
                className={`flex items-center justify-between rounded-xl px-3 py-2 border transition ${
                  v.status === 'in-progress'
                    ? 'bg-[#E9A23B]/15 border-[#E9A23B]/60'
                    : v.status === 'completed'
                    ? 'bg-[#3FA67A]/14 border-[#3FA67A]/45'
                    : 'bg-[#1A1D1B] border-[#F5F1E9]/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#202321] border border-[#F5F1E9]/15 flex items-center justify-center font-mono-tech text-[10px] text-[#E9A23B]">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[12px] font-semibold text-[#F5F1E9]">
                      Flat {v.flat} <span className="text-[10px] font-normal text-[#737A76]">· {v.residentName}</span>
                    </div>
                    <div className="text-[9px] font-mono-tech text-[#737A76]">
                      {v.arrivalTime ? `In ${v.arrivalTime}` : 'Pending arrival'}
                      {v.departureTime ? ` → Out ${v.departureTime}` : ''}
                    </div>
                  </div>
                </div>
                <span
                  className={`flex items-center gap-1 px-2 py-0.5 rounded font-mono-tech text-[9px] uppercase font-bold ${
                    v.status === 'completed'
                      ? 'bg-[#3FA67A]/25 text-[#7CE0AC]'
                      : v.status === 'in-progress'
                      ? 'bg-[#E9A23B]/25 text-[#F3BA62]'
                      : 'bg-[#737A76]/20 text-[#F5F1E9]/55'
                  }`}
                >
                  {v.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                  {v.status === 'in-progress' && <Clock className="w-3 h-3" />}
                  {v.status}
                </span>
              </div>
            ))}
          </div>

          {/* All 7 Interactive Controls */}
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button onClick={simulateMaidEntry} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#3FA67A] hover:bg-[#49B888] text-[#FFFFFF] text-[11px] font-semibold transition">
              <UserCheck className="w-3.5 h-3.5" /> Simulate Maid Entry
            </button>
            <button onClick={() => simulateFlatVisit('A-101')} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#E9A23B] hover:bg-[#F2B252] text-[#202321] text-[11px] font-bold transition">
              <Home className="w-3.5 h-3.5" /> Simulate Flat A-101 Visit
            </button>
            <button onClick={completeCurrentMaidVisit} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#252927] border border-[#3FA67A]/45 text-[#7CE0AC] hover:bg-[#3FA67A]/15 text-[11px] font-semibold transition">
              <CheckCircle2 className="w-3.5 h-3.5" /> Complete Visit
            </button>
            <button onClick={moveToNextMaidFlat} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#252927] border border-[#E9A23B]/45 text-[#E9A23B] hover:bg-[#E9A23B]/15 text-[11px] font-semibold transition">
              <ArrowRight className="w-3.5 h-3.5" /> Move to Next Flat
            </button>
            <button onClick={simulateMaidExit} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E65D42]/60 text-[#F5F1E9] text-[11px] font-medium transition">
              <LogOut className="w-3.5 h-3.5 text-[#E9A23B]" /> Simulate Society Exit
            </button>
            <button onClick={toggleRevokeMaidAccess} className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#E65D42]/22 border border-[#E65D42]/55 text-[#F58A73] hover:bg-[#E65D42]/35 text-[11px] font-semibold transition">
              <ShieldAlert className="w-3.5 h-3.5" /> {sunita.verificationStatus === 'revoked' ? 'Restore Access' : 'Revoke Staff Access'}
            </button>
          </div>
          <button onClick={resetStaffDemo} className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/12 text-[11px] text-[#F5F1E9]/85 hover:border-[#E9A23B]/50 transition">
            <RotateCcw className="w-3.5 h-3.5 text-[#E9A23B]" /> Reset Demo
          </button>
        </div>
      )}

      {/* TAB 2: STAFF DIRECTORY & REGISTRATION */}
      {tab === 'directory' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap gap-1">
              {(['ALL', ...ROLES] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`px-2 py-0.5 rounded-md text-[9px] font-semibold border ${
                    roleFilter === r ? 'bg-[#E9A23B] border-[#E9A23B] text-[#202321]' : 'bg-[#1A1D1B] border-[#F5F1E9]/12 text-[#F5F1E9]/70'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowAddForm((p) => !p)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E65D42] text-white text-[10px] font-bold"
            >
              <Plus className="w-3 h-3" /> Register Staff
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleRegister} className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/45 p-3 grid grid-cols-2 gap-2">
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Full Name" required className="rounded-lg bg-[#202321] border border-[#F5F1E9]/15 px-2 py-1.5 text-[11px] text-white" />
              <select value={newRole} onChange={(e) => setNewRole(e.target.value as StaffRole)} className="rounded-lg bg-[#202321] border border-[#F5F1E9]/15 px-2 py-1.5 text-[11px] text-white">
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <input value={newMobile} onChange={(e) => setNewMobile(e.target.value)} placeholder="Mobile (Demo)" className="rounded-lg bg-[#202321] border border-[#F5F1E9]/15 px-2 py-1.5 text-[11px] text-white" />
              <input value={newFlat} onChange={(e) => setNewFlat(e.target.value)} placeholder="Flat (e.g. B-204)" className="rounded-lg bg-[#202321] border border-[#F5F1E9]/15 px-2 py-1.5 text-[11px] text-white" />
              <button type="submit" className="col-span-2 py-1.5 rounded-lg bg-[#3FA67A] text-white text-[11px] font-bold">
                Save Demo Staff Profile
              </button>
            </form>
          )}

          <div className="space-y-1.5 max-h-[280px] overflow-y-auto arch-scroll pr-1">
            {filteredStaff.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/10 p-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0" style={{ backgroundColor: s.avatarColor }}>
                    {s.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-semibold text-[#F5F1E9] truncate">
                      {s.name} <span className="text-[9px] font-mono-tech text-[#737A76]">· {s.id}</span>
                    </div>
                    <div className="text-[10px] text-[#737A76] truncate">
                      {s.role} · Flats: {s.authorizedFlats.join(', ')} · {s.mobile}
                    </div>
                  </div>
                </div>
                <span className={`shrink-0 ml-2 px-2 py-0.5 rounded text-[9px] font-mono-tech uppercase font-bold ${
                  s.verificationStatus === 'verified' ? 'bg-[#3FA67A]/20 text-[#7CE0AC]' :
                  s.verificationStatus === 'pending' ? 'bg-[#E9A23B]/20 text-[#F3BA62]' :
                  'bg-[#E65D42]/22 text-[#F58A73]'
                }`}>
                  {s.verificationStatus}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ADMIN PORTAL */}
      {tab === 'admin' && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-5 gap-1.5 text-center">
            <div className="rounded-lg bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
              <div className="text-[8px] text-[#737A76]">TOTAL</div>
              <div className="font-mono-tech text-base font-bold text-[#F5F1E9]">{stats.total}</div>
            </div>
            <div className="rounded-lg bg-[#1A1D1B] p-2 border border-[#3FA67A]/35">
              <div className="text-[8px] text-[#7CE0AC]">INSIDE</div>
              <div className="font-mono-tech text-base font-bold text-[#3FA67A]">{stats.inside}</div>
            </div>
            <div className="rounded-lg bg-[#1A1D1B] p-2 border border-[#F5F1E9]/10">
              <div className="text-[8px] text-[#737A76]">PENDING</div>
              <div className="font-mono-tech text-base font-bold text-[#F5F1E9]">{stats.notArrived}</div>
            </div>
            <div className="rounded-lg bg-[#1A1D1B] p-2 border border-[#E9A23B]/35">
              <div className="text-[8px] text-[#E9A23B]">EXITED</div>
              <div className="font-mono-tech text-base font-bold text-[#E9A23B]">{stats.exited}</div>
            </div>
            <div className="rounded-lg bg-[#1A1D1B] p-2 border border-[#E65D42]/40">
              <div className="text-[8px] text-[#F58A73]">FLAGGED</div>
              <div className="font-mono-tech text-base font-bold text-[#E65D42]">{stats.flagged}</div>
            </div>
          </div>

          <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#737A76]">
            Recent Attendance & Visit History
          </div>
          <div className="space-y-1.5 max-h-[200px] overflow-y-auto arch-scroll pr-1">
            {staffLogs.slice(0, 6).map((l) => (
              <div key={l.id} className="flex items-center justify-between rounded-lg bg-[#1A1D1B] border border-[#F5F1E9]/8 px-2.5 py-1.5 text-[11px]">
                <div className="min-w-0">
                  <div className="text-[#F5F1E9] font-medium truncate">{l.staffName} · <span className="text-[#737A76]">{l.staffId}</span></div>
                  <div className="text-[10px] text-[#E9A23B] truncate">{l.event}</div>
                </div>
                <span className="font-mono-tech text-[9px] text-[#737A76] shrink-0 ml-2">{l.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: RESIDENT PRIVACY-SCOPED VIEW */}
      {tab === 'resident' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#F5F1E9]/80 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#3FA67A]" /> Select Flat (Scoped View):
            </span>
            <div className="flex gap-1">
              {['A-101', 'A-203', 'B-105', 'C-301'].map((fl) => (
                <button
                  key={fl}
                  onClick={() => setResidentFlat(fl)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold ${
                    residentFlat === fl ? 'bg-[#E65D42] text-white' : 'bg-[#1A1D1B] text-[#737A76]'
                  }`}
                >
                  {fl}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F5F1E9] text-[#202321] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono-tech uppercase font-bold text-[#E65D42]">
                Resident App · Flat {residentFlat}
              </span>
              <span className="text-[9px] font-mono-tech text-[#737A76]">Privacy Scoped</span>
            </div>

            {residentVisit && (
              <div className="rounded-xl bg-[#202321] text-[#F5F1E9] p-2.5 text-[11px]">
                <div className="font-semibold text-[#E9A23B]">Sunita Patel (Maid) · Flat {residentFlat}</div>
                <div className="text-[10px] opacity-85">
                  Status: <strong className="uppercase">{residentVisit.status}</strong>
                  {residentVisit.arrivalTime ? ` · Arrived ${residentVisit.arrivalTime}` : ''}
                  {residentVisit.departureTime ? ` · Left ${residentVisit.departureTime}` : ''}
                </div>
              </div>
            )}

            <div className="text-[10px] font-bold text-[#202321]/70">
              Authorized Staff for Flat {residentFlat} ({residentScopedStaff.length})
            </div>
            <div className="space-y-1">
              {residentScopedStaff.map((s) => (
                <div key={s.id} className="flex items-center justify-between bg-white rounded-lg px-2.5 py-1.5 text-[11px] border border-[#202321]/10">
                  <span><strong>{s.name}</strong> · {s.role}</span>
                  <span className="text-[9px] font-mono-tech uppercase text-[#3FA67A] font-bold">{s.attendanceStatus.replace('-', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-[10px] text-[#737A76] leading-relaxed">
            Residents only view staff authorization and event-based visit records for their own flat. Continuous GPS tracking is never used.
          </div>
        </div>
      )}
    </div>
  );
};
