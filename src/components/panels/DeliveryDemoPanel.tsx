import React from 'react';
import {
  Utensils,
  ShoppingBasket,
  Package,
  CarTaxiFront,
  UserPlus,
  ShieldCheck,
  Bell,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Smartphone,
  ClipboardCheck,
} from 'lucide-react';
import { useSociety, DeliveryType } from '../../store/societyStore';

const SCENARIOS: { id: DeliveryType; label: string; icon: React.ReactNode }[] = [
  { id: 'food', label: 'Food', icon: <Utensils className="w-3.5 h-3.5" /> },
  { id: 'grocery', label: 'Grocery', icon: <ShoppingBasket className="w-3.5 h-3.5" /> },
  { id: 'courier', label: 'Courier', icon: <Package className="w-3.5 h-3.5" /> },
  { id: 'cab', label: 'Cab', icon: <CarTaxiFront className="w-3.5 h-3.5" /> },
  { id: 'guest', label: 'Guest', icon: <UserPlus className="w-3.5 h-3.5" /> },
];

export const DeliveryDemoPanel: React.FC = () => {
  const {
    delivery,
    gateState,
    gateLogs,
    setDeliveryType,
    updateDeliveryField,
    registerDelivery,
    approveDelivery,
    rejectDelivery,
    completeDelivery,
    resetDelivery,
  } = useSociety();

  const typeTitle =
    delivery.type === 'food'
      ? 'Food Delivery Arrived'
      : delivery.type === 'grocery'
      ? 'Grocery Delivery Arrived'
      : delivery.type === 'courier'
      ? 'Courier / Parcel Arrived'
      : delivery.type === 'cab'
      ? 'Cab Arrived at Gate'
      : 'Guest Visitor Arrived';

  return (
    <div className="pointer-events-auto flex flex-col gap-3 w-[410px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll pr-1">
      <div className="arch-panel rounded-2xl p-4">
        {/* Top Demo Label & Gate Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#E65D42] animate-pulse-soft" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
              Demo Simulation · Unbranded
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech uppercase border ${
              gateState === 'open' || gateState === 'opening'
                ? 'bg-[#3FA67A]/20 text-[#7CE0AC] border-[#3FA67A]/50'
                : 'bg-[#E65D42]/20 text-[#F58A73] border-[#E65D42]/45'
            }`}
          >
            Gate {gateState}
          </span>
        </div>

        {/* 5-Type Scenario Selector */}
        <div className="grid grid-cols-5 gap-1.5 mb-3">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => setDeliveryType(s.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl border text-[10px] font-medium transition ${
                delivery.type === s.id
                  ? 'bg-[#E65D42] border-[#E65D42] text-[#FFFFFF]'
                  : 'bg-[#1A1D1B] border-[#F5F1E9]/12 text-[#F5F1E9]/75 hover:border-[#E9A23B]/60'
              }`}
            >
              {s.icon}
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Flow Visual Connector */}
        <div className="flex items-center justify-between text-[9px] font-mono-tech text-[#737A76] mb-3 px-1">
          <span className="text-[#F5F1E9]">Partner</span>
          <ArrowRight className="w-2.5 h-2.5 text-[#E65D42]" />
          <span className={delivery.step >= 1 ? 'text-[#E9A23B]' : ''}>Security</span>
          <ArrowRight className="w-2.5 h-2.5 text-[#E65D42]" />
          <span className={delivery.step >= 1 ? 'text-[#F5F1E9]' : ''}>Resident</span>
          <ArrowRight className="w-2.5 h-2.5 text-[#E65D42]" />
          <span className={delivery.step >= 2 ? 'text-[#7CE0AC]' : ''}>Gate</span>
          <ArrowRight className="w-2.5 h-2.5 text-[#E65D42]" />
          <span className={delivery.step >= 3 ? 'text-[#7CE0AC]' : ''}>Society</span>
        </div>

        {/* STEP 1 — Security Guard Registration */}
        <div className="rounded-xl bg-[#1A1D1B] border border-[#F5F1E9]/12 p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F5F1E9]">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#E9A23B]" />
              Step 1 · Guard Registration
            </span>
            <span className="font-mono-tech text-[9px] uppercase text-[#737A76]">
              Type: {delivery.type}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-2.5">
            <div>
              <label className="text-[9px] font-mono-tech uppercase text-[#737A76] block mb-0.5">
                Partner Name
              </label>
              <input
                value={delivery.partnerName}
                onChange={(e) => updateDeliveryField('partnerName', e.target.value)}
                disabled={delivery.status !== 'arrived'}
                className="w-full rounded-lg bg-[#202321] border border-[#F5F1E9]/14 px-2 py-1.5 text-[11px] text-[#FFFFFF] focus:outline-none focus:border-[#E65D42] disabled:opacity-65"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono-tech uppercase text-[#737A76] block mb-0.5">
                Flat Number
              </label>
              <input
                value={delivery.flatNumber}
                onChange={(e) => updateDeliveryField('flatNumber', e.target.value)}
                disabled={delivery.status !== 'arrived'}
                className="w-full rounded-lg bg-[#202321] border border-[#F5F1E9]/14 px-2 py-1.5 text-[11px] font-mono-tech text-[#FFFFFF] focus:outline-none focus:border-[#E65D42] disabled:opacity-65"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono-tech uppercase text-[#737A76] block mb-0.5">
                Mobile (Demo)
              </label>
              <input
                value={delivery.mobile}
                onChange={(e) => updateDeliveryField('mobile', e.target.value)}
                disabled={delivery.status !== 'arrived'}
                className="w-full rounded-lg bg-[#202321] border border-[#F5F1E9]/14 px-2 py-1.5 text-[11px] font-mono-tech text-[#FFFFFF] focus:outline-none focus:border-[#E65D42] disabled:opacity-65"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono-tech uppercase text-[#737A76] block mb-0.5">
                Vehicle Number
              </label>
              <input
                value={delivery.vehicleNumber}
                onChange={(e) => updateDeliveryField('vehicleNumber', e.target.value)}
                disabled={delivery.status !== 'arrived'}
                className="w-full rounded-lg bg-[#202321] border border-[#F5F1E9]/14 px-2 py-1.5 text-[11px] font-mono-tech text-[#FFFFFF] focus:outline-none focus:border-[#E65D42] disabled:opacity-65"
              />
            </div>
          </div>

          {delivery.status === 'arrived' && (
            <button
              onClick={registerDelivery}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-[#E65D42] hover:bg-[#ED7057] text-[#FFFFFF] text-[12px] font-semibold transition"
            >
              <Bell className="w-3.5 h-3.5" /> Register & Send Resident Alert
            </button>
          )}
        </div>

        {/* STEP 2 — Realistic Resident Smartphone Notification */}
        {delivery.status !== 'arrived' && (
          <div className="rounded-2xl bg-[#F5F1E9] text-[#202321] p-3.5 mb-3 shadow-lg border-2 border-[#E9A23B]/55 animate-fade-up">
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase font-bold text-[#E65D42]">
                <Smartphone className="w-3.5 h-3.5" /> Resident App Alert
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-mono-tech font-bold uppercase ${
                  delivery.status === 'approved' || delivery.status === 'completed'
                    ? 'bg-[#3FA67A]/20 text-[#22694A]'
                    : delivery.status === 'rejected'
                    ? 'bg-[#E65D42]/20 text-[#A6351E]'
                    : 'bg-[#E9A23B]/25 text-[#875912]'
                }`}
              >
                {delivery.status === 'awaiting' ? 'Awaiting Approval' : delivery.status}
              </span>
            </div>

            <div className="text-[14px] font-bold text-[#202321]">{typeTitle}</div>
            <div className="mt-1 space-y-0.5 text-[11px] text-[#202321]/80">
              <div>
                <strong>Flat:</strong> {delivery.flatNumber} &nbsp;·&nbsp;{' '}
                <strong>Delivery Partner:</strong> {delivery.partnerName}
              </div>
              <div className="font-mono-tech text-[10px] text-[#737A76]">
                {delivery.vehicleNumber} · {delivery.mobile}
              </div>
            </div>

            {delivery.status === 'awaiting' && (
              <div className="grid grid-cols-2 gap-2 mt-3">
                <button
                  onClick={approveDelivery}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#3FA67A] hover:bg-[#4BB889] text-[#FFFFFF] text-[12px] font-bold transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve Entry
                </button>
                <button
                  onClick={rejectDelivery}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#E65D42] hover:bg-[#ED7057] text-[#FFFFFF] text-[12px] font-bold transition"
                >
                  <XCircle className="w-3.5 h-3.5" /> Reject Entry
                </button>
              </div>
            )}

            {delivery.status === 'approved' && (
              <div className="mt-3 space-y-2">
                <div className="rounded-lg bg-[#3FA67A]/15 border border-[#3FA67A]/40 px-2.5 py-1.5 text-[11px] text-[#22694A] font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Gate & boom barrier opened! Scooter riding toward {delivery.flatNumber}.
                </div>
                <button
                  onClick={completeDelivery}
                  className="w-full py-2 rounded-xl bg-[#202321] hover:bg-[#313633] text-[#FFFFFF] text-[12px] font-semibold transition"
                >
                  Mark Delivery Completed
                </button>
              </div>
            )}

            {delivery.status === 'completed' && (
              <div className="mt-2.5 rounded-lg bg-[#3FA67A]/18 border border-[#3FA67A]/45 px-2.5 py-2 text-[11px] text-[#1D5E41] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Delivery Entry Completed — Resident & Security Dashboard synced.
              </div>
            )}

            {delivery.status === 'rejected' && (
              <div className="mt-2.5 rounded-lg bg-[#E65D42]/18 border border-[#E65D42]/45 px-2.5 py-2 text-[11px] text-[#9E2E18] font-semibold flex items-center gap-1.5">
                <XCircle className="w-4 h-4 shrink-0" />
                Entry Rejected — Main gate remains closed. Logged for security audit.
              </div>
            )}
          </div>
        )}

        {/* Reset Replay Button */}
        <button
          onClick={resetDelivery}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#252927] border border-[#F5F1E9]/14 hover:border-[#E65D42]/60 text-[11px] font-medium text-[#F5F1E9] transition"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#E9A23B]" /> Reset Demo
        </button>
      </div>

      {/* Synced Security Log */}
      <div className="arch-panel rounded-2xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E9A23B]">
            Synced Security Entry History
          </span>
          <span className="font-mono-tech text-[10px] text-[#7CE0AC]">LIVE</span>
        </div>
        <div className="space-y-1.5 max-h-[105px] overflow-y-auto arch-scroll pr-1">
          {gateLogs.slice(0, 4).map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between text-[11px] rounded-lg bg-[#1A1D1B] px-2.5 py-1.5 border border-[#F5F1E9]/8"
            >
              <div className="min-w-0">
                <div className="text-[#F5F1E9] font-medium truncate">{log.visitorName}</div>
                <div className="text-[9px] font-mono-tech text-[#737A76] truncate">
                  {log.vehicleNumber} · Flat {log.flat}
                </div>
              </div>
              <span
                className={`shrink-0 ml-2 px-1.5 py-0.5 rounded font-mono-tech text-[9px] uppercase ${
                  log.decision === 'Approved'
                    ? 'bg-[#3FA67A]/20 text-[#7CE0AC]'
                    : log.decision === 'Rejected'
                    ? 'bg-[#E65D42]/22 text-[#F58A73]'
                    : 'bg-[#E9A23B]/20 text-[#F3BA62]'
                }`}
              >
                {log.decision}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
