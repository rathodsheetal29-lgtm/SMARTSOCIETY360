import React, { useState } from 'react';
import { IndianRupee, ArrowRight, CheckCircle2, ReceiptText, Building2 } from 'lucide-react';

export const FinancePanel: React.FC = () => {
  const [simulatedPaid, setSimulatedPaid] = useState(false);

  const collected = simulatedPaid ? 849250 : 845000;
  const pending = simulatedPaid ? 110750 : 115000;
  const expenses = 612400;
  const emergencyFund = 1840000;

  const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');

  const ledger = [
    { item: 'Security Agency Monthly Retainer', type: 'Vendor', amount: '₹2,15,000', status: 'Paid' },
    { item: 'ElevCare Lift AMC (Quarterly)', type: 'AMC', amount: '₹84,000', status: 'Paid' },
    { item: 'Common Area Electricity & DG Fuel', type: 'Utility', amount: '₹1,42,600', status: 'Paid' },
    { item: 'Housekeeping & Garden Consumables', type: 'Ops', amount: '₹1,70,800', status: 'Scheduled' },
  ];

  const monthlyBars = [
    { m: 'Sep', inc: 82, exp: 64 },
    { m: 'Oct', inc: 86, exp: 68 },
    { m: 'Nov', inc: 84, exp: 61 },
    { m: 'Dec', inc: 91, exp: 69 },
    { m: 'Jan', inc: simulatedPaid ? 90 : 88, exp: 63 },
  ];

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[520px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
          Society Finance · Fictional Demo Data
        </span>
        <span className="text-[10px] font-mono-tech text-[#7CE0AC]">AUDIT READY</span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#3FA67A]/35">
          <div className="text-[10px] text-[#7CE0AC]">Collected (Jan)</div>
          <div className="font-mono-tech text-[14px] font-bold text-[#F5F1E9]">{fmt(collected)}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#E65D42]/35">
          <div className="text-[10px] text-[#F58A73]">Pending Dues</div>
          <div className="font-mono-tech text-[14px] font-bold text-[#E65D42]">{fmt(pending)}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#F5F1E9]/12">
          <div className="text-[10px] text-[#F5F1E9]/60">Monthly Expense</div>
          <div className="font-mono-tech text-[14px] font-bold text-[#F5F1E9]">{fmt(expenses)}</div>
        </div>
        <div className="rounded-xl bg-[#1A1D1B] p-2.5 border border-[#E9A23B]/40">
          <div className="text-[10px] text-[#F3BA62]">Emergency Fund</div>
          <div className="font-mono-tech text-[14px] font-bold text-[#E9A23B]">{fmt(emergencyFund)}</div>
        </div>
      </div>

      {/* Income vs Expense Visual Bars */}
      <div className="rounded-xl bg-[#1A1D1B]/95 border border-[#F5F1E9]/10 p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#F5F1E9]">Income vs. Expense Report</span>
          <div className="flex items-center gap-3 text-[10px] text-[#F5F1E9]/65">
            <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-sm bg-[#3FA67A]" /> Collection</span>
            <span className="flex items-center gap-1"><i className="w-2 h-2 rounded-sm bg-[#E65D42]" /> Expense</span>
          </div>
        </div>
        <div className="flex items-end justify-between gap-2 h-[86px] px-1 pt-2">
          {monthlyBars.map((b) => (
            <div key={b.m} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center gap-1 h-[64px]">
                <div className="w-3 rounded-t bg-[#3FA67A] transition-all duration-500" style={{ height: `${b.inc}%` }} />
                <div className="w-3 rounded-t bg-[#E65D42] transition-all duration-500" style={{ height: `${b.exp}%` }} />
              </div>
              <span className="font-mono-tech text-[9px] text-[#F5F1E9]/55">{b.m}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Payment Flow + Digital Receipt */}
      <div className="rounded-xl bg-[#292D2B] border border-[#E9A23B]/40 p-3 mb-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#E9A23B]">
            <ReceiptText className="w-3.5 h-3.5" /> Trace a Maintenance Payment
          </div>
          <button
            onClick={() => setSimulatedPaid((p) => !p)}
            className="px-2.5 py-1 rounded-lg bg-[#E9A23B] text-[#171918] text-[10px] font-bold hover:bg-[#F2B252] transition"
          >
            {simulatedPaid ? 'Reset Payment' : 'Pay ₹4,250 (Demo)'}
          </button>
        </div>
        <div className="flex items-center justify-between gap-1 text-[10px] text-[#F5F1E9]/85">
          <span className="px-2 py-1 rounded bg-[#1A1D1B] border border-[#F5F1E9]/10">Flat A-804</span>
          <ArrowRight className="w-3 h-3 text-[#E9A23B] shrink-0" />
          <span className="px-2 py-1 rounded bg-[#1A1D1B] border border-[#F5F1E9]/10">UPI Gateway*</span>
          <ArrowRight className="w-3 h-3 text-[#E9A23B] shrink-0" />
          <span className="px-2 py-1 rounded bg-[#1A1D1B] border border-[#F5F1E9]/10">Society Ledger</span>
          <ArrowRight className="w-3 h-3 text-[#E9A23B] shrink-0" />
          <span className={`px-2 py-1 rounded border ${simulatedPaid ? 'bg-[#3FA67A]/25 border-[#3FA67A] text-[#7CE0AC]' : 'bg-[#1A1D1B] border-[#F5F1E9]/10'}`}>
            {simulatedPaid ? 'Receipt Issued' : 'Digital Receipt'}
          </span>
        </div>
        {simulatedPaid && (
          <div className="mt-2.5 rounded-lg bg-[#F5F1E9] text-[#202321] p-2.5 flex items-center justify-between text-[11px] animate-fade-up">
            <div>
              <div className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3FA67A]" /> Digital Receipt #RCPT-2027-804
              </div>
              <div className="text-[10px] text-[#202321]/65">Flat A-804 · Jan 2027 Maintenance · Reflected live above</div>
            </div>
            <span className="font-mono-tech font-bold text-[#202321]">₹4,250</span>
          </div>
        )}
      </div>

      {/* Vendor Payouts */}
      <div className="space-y-1.5">
        <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/50">
          Vendor Payments & Society Expenses
        </div>
        {ledger.map((row) => (
          <div key={row.item} className="flex items-center justify-between rounded-lg bg-[#252927]/75 px-3 py-1.5 text-[11px] border border-[#F5F1E9]/8">
            <div className="flex items-center gap-2 min-w-0">
              <Building2 className="w-3.5 h-3.5 text-[#E9A23B] shrink-0" />
              <span className="truncate text-[#F5F1E9]/90">{row.item}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="font-mono-tech text-[#F5F1E9]">{row.amount}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono-tech ${row.status === 'Paid' ? 'bg-[#3FA67A]/20 text-[#7CE0AC]' : 'bg-[#E9A23B]/20 text-[#F3BA62]'}`}>
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 text-[10px] text-[#F5F1E9]/45 flex items-center gap-1">
        <IndianRupee className="w-3 h-3" /> *Payment gateway integration is proposed for Phase 2+; all figures are illustrative demo values.
      </div>
    </div>
  );
};
