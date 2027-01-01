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
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A]">
          Maintenance Engine · Illustrative Demo
        </span>
        <div className="flex gap-1 bg-[#0D211E] p-0.5 rounded-lg border border-[#F4F0E7]/10">
          <button
            onClick={() => setTab('tickets')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold transition ${
              tab === 'tickets' ? 'bg-[#C8A96A] text-[#0B1F1C]' : 'text-[#F4F0E7]/70'
            }`}
          >
            Complaints
          </button>
          <button
            onClick={() => setTab('assets')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold transition ${
              tab === 'assets' ? 'bg-[#C8A96A] text-[#0B1F1C]' : 'text-[#F4F0E7]/70'
            }`}
          >
            Recurring Assets
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <div className="rounded-xl bg-[#0D211E] p-2.5 border border-[#F4F0E7]/10 text-center">
          <div className="text-[10px] text-[#F4F0E7]/55">Total</div>
          <div className="font-mono-tech text-lg font-bold text-[#F4F0E7]">{counts.total}</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2.5 border border-[#C87855]/35 text-center">
          <div className="text-[10px] text-[#F0A482]">Pending</div>
          <div className="font-mono-tech text-lg font-bold text-[#C87855]">{counts.pending}</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2.5 border border-[#C8A96A]/35 text-center">
          <div className="text-[10px] text-[#E5C98E]">In Progress</div>
          <div className="font-mono-tech text-lg font-bold text-[#C8A96A]">{counts.progress}</div>
        </div>
        <div className="rounded-xl bg-[#0D211E] p-2.5 border border-[#4E9A74]/35 text-center">
          <div className="text-[10px] text-[#7CE0AC]">Resolved</div>
          <div className="font-mono-tech text-lg font-bold text-[#6DD09C]">{counts.resolved}</div>
        </div>
      </div>

      {/* Visual Interactive Plumbing Workflow */}
      <div className="rounded-xl bg-[#0D211E]/95 border border-[#C8A96A]/20 p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F4F0E7]">
            <Wrench className="w-3.5 h-3.5 text-[#C8A96A]" /> Live Plumbing Workflow
          </div>
          <button
            onClick={() => setWorkflowIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length)}
            className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-[#C8A96A]/20 text-[#C8A96A] hover:bg-[#C8A96A]/35"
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
                    ? 'bg-[#C8A96A]/20 border-[#C8A96A] text-[#F4F0E7]'
                    : done
                    ? 'bg-[#4E9A74]/15 border-[#4E9A74]/40 text-[#7CE0AC]'
                    : 'bg-[#202723]/60 border-[#F4F0E7]/10 text-[#F4F0E7]/50'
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
              className="flex items-center justify-between gap-2 rounded-xl bg-[#202723]/78 border border-[#F4F0E7]/10 px-3 py-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] text-[#C8A96A]">{t.id}</span>
                  <span className="text-[12px] font-medium text-[#F4F0E7] truncate">{t.title}</span>
                </div>
                <div className="text-[10px] text-[#F4F0E7]/55 mt-0.5">
                  {t.flat} · {t.category} · {t.assignee} · SLA: {t.deadline}
                </div>
              </div>
              {t.status !== 'Resolved' ? (
                <button
                  onClick={() => advanceTicket(t.id)}
                  className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-[#102B27] border border-[#C8A96A]/45 text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0B1F1C] transition"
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
              className="rounded-xl bg-[#202723]/78 border border-[#F4F0E7]/10 p-2.5"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-semibold text-[#F4F0E7]">{a.name}</span>
                <CalendarClock className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" />
              </div>
              <div className="text-[10px] text-[#F4F0E7]/60">{a.cycle} · {a.vendor}</div>
              <div className="flex items-center justify-between mt-1.5 text-[10px]">
                <span className="font-mono-tech text-[#C8A96A]">{a.nextDue}</span>
                <span
                  className={
                    a.status === 'Due Soon'
                      ? 'text-[#F0A482]'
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
