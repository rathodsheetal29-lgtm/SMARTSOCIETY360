import React, { useState } from 'react';
import { Wrench, ArrowDown, CheckCircle2, Clock, AlertCircle, CalendarClock } from 'lucide-react';
import { INITIAL_TICKETS, RECURRING_ASSETS, MaintenanceTicket } from '../../data/scenesData';

const WORKFLOW_STEPS = [
  'Resident reports plumbing complaint',
  'Ticket registered & SLA assigned',
  'Assigned to maintenance staff',
  'Staff accepts task on mobile',
  'Work completed with photo proof',
  'Resident confirms resolution',
];

export const MaintenancePanel: React.FC = () => {
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(INITIAL_TICKETS);
  const [workflowIdx, setWorkflowIdx] = useState(2);
  const [tab, setTab] = useState<'tickets' | 'assets'>('tickets');

  const counts = {
    total: tickets.length,
    pending: tickets.filter((t) => t.status === 'Pending').length,
    progress: tickets.filter((t) => t.status === 'In Progress').length,
    resolved: tickets.filter((t) => t.status === 'Resolved').length,
  };

  const advanceTicket = (id: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === 'Pending' ? 'In Progress' : t.status === 'In Progress' ? 'Resolved' : 'Resolved',
              assignee: t.assignee === 'Unassigned' ? 'Ramesh K. (Tech)' : t.assignee,
              deadline: t.status === 'In Progress' ? 'Completed' : t.deadline,
            }
          : t
      )
    );
  };

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[520px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
          Maintenance Engine · Illustrative Demo
        </span>
        <div className="flex gap-1 bg-[#1A1D1B] p-0.5 rounded-lg border border-[#F5F1E9]/10">
          <button
            onClick={() => setTab('tickets')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold transition ${
              tab === 'tickets' ? 'bg-[#E9A23B] text-[#171918]' : 'text-[#F5F1E9]/70'
            }`}
          >
            Complaints
          </button>
          <button
            onClick={() => setTab('assets')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold transition ${
              tab === 'assets' ? 'bg-[#E9A23B] text-[#171918]' : 'text-[#F5F1E9]/70'
            }`}
          >
            Recurring Assets
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#F5F1E9]/10 text-center">
          <div className="text-[10px] text-[#F5F1E9]/55">Total</div>
          <div className="font-mono-tech text-lg font-bold text-[#F5F1E9]">{counts.total}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#E65D42]/35 text-center">
          <div className="text-[10px] text-[#F58A73]">Pending</div>
          <div className="font-mono-tech text-lg font-bold text-[#E65D42]">{counts.pending}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#E9A23B]/35 text-center">
          <div className="text-[10px] text-[#F3BA62]">In Progress</div>
          <div className="font-mono-tech text-lg font-bold text-[#E9A23B]">{counts.progress}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#3FA67A]/35 text-center">
          <div className="text-[10px] text-[#7CE0AC]">Resolved</div>
          <div className="font-mono-tech text-lg font-bold text-[#6DD09C]">{counts.resolved}</div>
        </div>
      </div>

      {/* Visual Interactive Plumbing Workflow */}
      <div className="rounded-xl bg-[#1A1D1B]/95 border border-[#E9A23B]/20 p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F5F1E9]">
            <Wrench className="w-3.5 h-3.5 text-[#E9A23B]" /> Live Plumbing Workflow
          </div>
          <button
            onClick={() => setWorkflowIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length)}
            className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-[#E9A23B]/20 text-[#E9A23B] hover:bg-[#E9A23B]/35"
          >
            Next Step →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {WORKFLOW_STEPS.map((step, i) => {
            const done = i < workflowIdx;
            const active = i === workflowIdx;
            return (
              <button
                key={step}
                onClick={() => setWorkflowIdx(i)}
                className={`text-left rounded-lg p-2 border transition text-[10px] leading-snug ${
                  active
                    ? 'bg-[#E9A23B]/20 border-[#E9A23B] text-[#F5F1E9]'
                    : done
                    ? 'bg-[#3FA67A]/15 border-[#3FA67A]/40 text-[#7CE0AC]'
                    : 'bg-[#252927]/60 border-[#F5F1E9]/10 text-[#F5F1E9]/50'
                }`}
              >
                <div className="font-mono-tech text-[9px] opacity-75 mb-0.5">0{i + 1}</div>
                {step}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'tickets' ? (
        <div className="space-y-2">
          {tickets.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between gap-2 rounded-xl bg-[#252927]/78 border border-[#F5F1E9]/10 px-3 py-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] text-[#E9A23B]">{t.id}</span>
                  <span className="text-[12px] font-medium text-[#F5F1E9] truncate">{t.title}</span>
                </div>
                <div className="text-[10px] text-[#F5F1E9]/55 mt-0.5">
                  {t.flat} · {t.category} · {t.assignee} · SLA: {t.deadline}
                </div>
              </div>
              {t.status !== 'Resolved' ? (
                <button
                  onClick={() => advanceTicket(t.id)}
                  className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-[#202321] border border-[#E9A23B]/45 text-[#E9A23B] hover:bg-[#E9A23B] hover:text-[#171918] transition"
                >
                  {t.status === 'Pending' ? 'Assign' : 'Resolve'}
                </button>
              ) : (
                <span className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-[#6DD09C]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Done
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {RECURRING_ASSETS.map((a) => (
            <div
              key={a.name}
              className="rounded-xl bg-[#252927]/78 border border-[#F5F1E9]/10 p-2.5"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-semibold text-[#F5F1E9]">{a.name}</span>
                <CalendarClock className="w-3.5 h-3.5 text-[#E9A23B] shrink-0" />
              </div>
              <div className="text-[10px] text-[#F5F1E9]/60">{a.cycle} · {a.vendor}</div>
              <div className="flex items-center justify-between mt-1.5 text-[10px]">
                <span className="font-mono-tech text-[#E9A23B]">{a.nextDue}</span>
                <span
                  className={
                    a.status === 'Due Soon'
                      ? 'text-[#F58A73]'
                      : 'text-[#7CE0AC]'
                  }
                >
                  {a.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
