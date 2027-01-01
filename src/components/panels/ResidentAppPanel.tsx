import React, { useState } from 'react';
import {
  Home,
  Car,
  ShieldCheck,
  Receipt,
  CreditCard,
  Wrench,
  Megaphone,
  CalendarDays,
  Package,
  History,
  PhoneCall,
  PartyPopper,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Bell,
} from 'lucide-react';
import { useSociety } from '../../store/societyStore';

type AppModule =
  | 'home'
  | 'my-flat'
  | 'my-parking'
  | 'visitors'
  | 'bills'
  | 'payments'
  | 'complaints'
  | 'announcements'
  | 'amenities'
  | 'deliveries'
  | 'history'
  | 'emergency'
  | 'events';

const MODULES: { id: Exclude<AppModule, 'home'>; label: string; icon: React.ReactNode; badge?: string }[] = [
  { id: 'my-flat', label: 'My Flat', icon: <Home className="w-4 h-4" /> },
  { id: 'my-parking', label: 'My Parking', icon: <Car className="w-4 h-4" /> },
  { id: 'visitors', label: 'Approvals', icon: <ShieldCheck className="w-4 h-4" />, badge: '1' },
  { id: 'bills', label: 'Bills', icon: <Receipt className="w-4 h-4" />, badge: 'Due' },
  { id: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
  { id: 'complaints', label: 'Complaints', icon: <Wrench className="w-4 h-4" /> },
  { id: 'announcements', label: 'Notices', icon: <Megaphone className="w-4 h-4" /> },
  { id: 'amenities', label: 'Amenities', icon: <CalendarDays className="w-4 h-4" /> },
  { id: 'deliveries', label: 'Deliveries', icon: <Package className="w-4 h-4" /> },
  { id: 'history', label: 'Vehicles', icon: <History className="w-4 h-4" /> },
  { id: 'emergency', label: 'Emergency', icon: <PhoneCall className="w-4 h-4" /> },
  { id: 'events', label: 'Events', icon: <PartyPopper className="w-4 h-4" /> },
];

export const ResidentAppPanel: React.FC = () => {
  const { parkingStats, wrongParkingAlert, dispatchSecurityForWrongParking, resolveWrongParking } = useSociety();
  const [active, setActive] = useState<AppModule>('home');
  const [visitorStatus, setVisitorStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [billPaid, setBillPaid] = useState(false);

  return (
    <div className="pointer-events-auto flex items-center gap-4">
      {/* Realistic Smartphone Frame */}
      <div className="relative w-[308px] rounded-[42px] bg-[#141A18] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.72)] border-[2px] border-[#E9A23B]/45">
        {/* Dynamic Island Notch */}
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[82px] h-[22px] rounded-full bg-[#060B0A] z-20 flex items-center justify-end pr-2">
          <span className="w-2 h-2 rounded-full bg-[#1E3B35]" />
        </div>

        {/* Screen */}
        <div className="rounded-[32px] bg-[#F5F1E9] text-[#202321] overflow-hidden h-[565px] flex flex-col">
          {/* App Header */}
          <div className="bg-[#202321] text-[#F5F1E9] px-4 pt-11 pb-3.5">
            <div className="flex items-center justify-between">
              {active === 'home' ? (
                <div>
                  <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#E9A23B]">
                    SmartSociety 360 · Demo
                  </div>
                  <div className="text-[15px] font-semibold leading-tight mt-0.5">
                    Namaste, Ananya Sharma
                  </div>
                  <div className="text-[11px] text-[#F5F1E9]/65">Tower A · Flat A-804 · Owner</div>
                </div>
              ) : (
                <button
                  onClick={() => setActive('home')}
                  className="flex items-center gap-1.5 text-[12px] font-medium text-[#E9A23B]"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Home
                </button>
              )}
              <div className="w-8 h-8 rounded-full bg-[#E9A23B]/20 border border-[#E9A23B]/50 flex items-center justify-center relative">
                <Bell className="w-3.5 h-3.5 text-[#E9A23B]" />
                {visitorStatus === 'pending' && (
                  <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#E65D42]" />
                )}
              </div>
            </div>
          </div>

          {/* Screen Body */}
          <div className="flex-1 overflow-y-auto p-3.5 arch-scroll">
            {active === 'home' && (
              <div className="space-y-3">
                {/* Summary Strip */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-2xl bg-white p-2.5 border border-[#202321]/10 shadow-sm">
                    <div className="text-[10px] text-[#202321]/55">Allocated Slot</div>
                    <div className="font-mono-tech text-[15px] font-bold text-[#202321]">P1 · A-14</div>
                    <div className="text-[10px] text-[#3FA67A] font-medium">Covered · EV Ready</div>
                  </div>
                  <div className="rounded-2xl bg-white p-2.5 border border-[#202321]/10 shadow-sm">
                    <div className="text-[10px] text-[#202321]/55">Maintenance Due</div>
                    <div className="font-mono-tech text-[15px] font-bold text-[#E65D42]">
                      {billPaid ? '₹0' : '₹4,250'}
                    </div>
                    <div className="text-[10px] text-[#202321]/55">{billPaid ? 'Paid (Demo)' : 'Due 10 Jan'}</div>
                  </div>
                </div>

                {/* Live Wrong Parking Alert (If Active) */}
                {wrongParkingAlert.active && (
                  <div className="rounded-2xl bg-[#E65D42] text-[#FFFFFF] p-3 animate-fade-up">
                    <div className="text-[9px] font-mono-tech uppercase tracking-wider opacity-90 mb-0.5">
                      Parking Slot Alert · {wrongParkingAlert.slotId}
                    </div>
                    <div className="text-[12px] font-bold leading-snug">
                      Unknown car ({wrongParkingAlert.intruderPlate}) parked in your allocated slot!
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-2">
                      <button
                        onClick={dispatchSecurityForWrongParking}
                        className="py-1 rounded-lg bg-[#202321] text-[#E9A23B] text-[10px] font-bold"
                      >
                        {wrongParkingAlert.status === 'security-dispatched' ? 'Guard Alerted' : 'Call Security'}
                      </button>
                      <button
                        onClick={resolveWrongParking}
                        className="py-1 rounded-lg bg-[#FFFFFF] text-[#202321] text-[10px] font-bold"
                      >
                        Slot Cleared
                      </button>
                    </div>
                  </div>
                )}

                {/* Live Gate Approval Card */}
                {visitorStatus === 'pending' && (
                  <div className="rounded-2xl bg-[#202321] text-[#F5F1E9] p-3">
                    <div className="flex items-center justify-between text-[10px] text-[#E9A23B] font-mono-tech mb-1">
                      <span>VISITOR AT MAIN GATE</span>
                      <span>NOW</span>
                    </div>
                    <div className="text-[13px] font-semibold">Rohan Desai · Cab</div>
                    <div className="text-[11px] text-[#F5F1E9]/65 mb-2">Plate MH-02-KV-7741</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setVisitorStatus('approved')}
                        className="py-1.5 rounded-lg bg-[#3FA67A] text-[#171918] text-[11px] font-bold"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => setVisitorStatus('rejected')}
                        className="py-1.5 rounded-lg bg-[#E65D42] text-[#171918] text-[11px] font-bold"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}

                {/* 12 Clickable Modules Grid */}
                <div>
                  <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#202321]/55 mb-2">
                    Society Modules (Tap to Explore)
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {MODULES.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setActive(m.id)}
                        className="relative flex flex-col items-center justify-center gap-1 rounded-2xl bg-white py-2.5 px-1 border border-[#202321]/10 hover:border-[#E9A23B] transition shadow-sm"
                      >
                        {m.badge && (
                          <span className="absolute top-1 right-1 px-1 rounded-full bg-[#E65D42] text-white text-[8px] font-bold">
                            {m.badge}
                          </span>
                        )}
                        <span className="text-[#202321]">{m.icon}</span>
                        <span className="text-[10px] font-medium text-[#202321]/85 leading-tight text-center">
                          {m.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === 'my-flat' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">My Flat Profile</h4>
                <div className="rounded-2xl bg-white p-3.5 border border-[#202321]/10 space-y-2 text-[12px]">
                  <div className="flex justify-between"><span className="text-[#202321]/60">Unit</span><span className="font-semibold">Tower A · A-804</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Type</span><span>3 BHK · 1,840 sq ft</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Occupancy</span><span>Owner Occupied</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Members</span><span>4 Registered</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Intercom</span><span className="font-mono-tech">1804</span></div>
                </div>
              </div>
            )}

            {active === 'my-parking' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">My Parking & Live Deck</h4>
                <div className="rounded-2xl bg-white p-3.5 border border-[#202321]/10 text-[12px] space-y-2">
                  <div className="flex justify-between"><span className="text-[#202321]/60">Assigned Slot</span><span className="font-mono-tech font-bold">A-14 (Level P1)</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Registered Vehicle</span><span className="font-mono-tech">GJ-01-SM-2027</span></div>
                  <div className="flex justify-between"><span className="text-[#202321]/60">Live Visitor Open</span><span className="font-semibold text-[#3FA67A]">{parkingStats.visitorAvailable} slots</span></div>
                </div>
              </div>
            )}

            {active === 'visitors' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Visitor Approvals</h4>
                <div className="rounded-2xl bg-white p-3.5 border border-[#202321]/10 space-y-2 text-[12px]">
                  <div className="font-semibold">Rohan Desai · Business Guest</div>
                  <div className="text-[11px] text-[#202321]/65">MH-02-KV-7741 · Main Gate</div>
                  {visitorStatus === 'pending' ? (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button onClick={() => setVisitorStatus('approved')} className="py-1.5 rounded-lg bg-[#3FA67A] text-white font-semibold flex items-center justify-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Approve</button>
                      <button onClick={() => setVisitorStatus('rejected')} className="py-1.5 rounded-lg bg-[#E65D42] text-white font-semibold flex items-center justify-center gap-1"><XCircle className="w-3.5 h-3.5" /> Reject</button>
                    </div>
                  ) : (
                    <div className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg ${visitorStatus === 'approved' ? 'bg-[#3FA67A]/15 text-[#2C6B4C]' : 'bg-[#E65D42]/15 text-[#9B4C2D]'}`}>
                      Status: {visitorStatus.toUpperCase()} (Demo)
                    </div>
                  )}
                </div>
              </div>
            )}

            {(active === 'bills' || active === 'payments') && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Maintenance Bills</h4>
                <div className="rounded-2xl bg-white p-3.5 border border-[#202321]/10 text-[12px] space-y-2">
                  <div className="flex justify-between"><span>January 2027 Dues</span><span className="font-mono-tech font-bold">₹4,250</span></div>
                  <div className="flex justify-between text-[11px] text-[#202321]/60"><span>Sinking Fund + Water</span><span>Included</span></div>
                  {!billPaid ? (
                    <button
                      onClick={() => setBillPaid(true)}
                      className="w-full py-2 rounded-xl bg-[#202321] text-[#E9A23B] font-semibold mt-1"
                    >
                      Simulate UPI / Card Pay
                    </button>
                  ) : (
                    <div className="py-2 px-3 rounded-xl bg-[#3FA67A]/15 text-[#2C6B4C] font-semibold text-center">
                      Paid · Receipt #RCPT-2027-804
                    </div>
                  )}
                </div>
              </div>
            )}

            {active === 'complaints' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">My Complaints</h4>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[12px]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold">Kitchen sink leak</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E9A23B]/25 text-[#7A5B1F]">In Progress</span>
                  </div>
                  <div className="text-[11px] text-[#202321]/60">Assigned: Ramesh K. · Due 5:00 PM</div>
                </div>
              </div>
            )}

            {(active === 'announcements' || active === 'events') && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">
                  {active === 'events' ? 'Society Events' : 'Announcements'}
                </h4>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[12px] space-y-1">
                  <div className="font-semibold">Republic Day Terrace Gathering</div>
                  <div className="text-[11px] text-[#202321]/65">26 Jan · 9:00 AM · Central Courtyard</div>
                </div>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[12px] space-y-1">
                  <div className="font-semibold">Lift A Maintenance Window</div>
                  <div className="text-[11px] text-[#202321]/65">12 Jan · 2:00 PM – 4:00 PM</div>
                </div>
              </div>
            )}

            {active === 'amenities' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Amenity Booking</h4>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[12px] flex justify-between items-center">
                  <div><div className="font-semibold">Pickleball Court</div><div className="text-[10px] text-[#202321]/60">7:00 PM Slot</div></div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#202321] text-[#E9A23B] text-[10px] font-semibold">Open</span>
                </div>
              </div>
            )}

            {active === 'deliveries' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Delivery Notifications</h4>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[12px]">
                  <div className="font-semibold">UrbanDrop Express · At Gate</div>
                  <div className="text-[11px] text-[#3FA67A] font-medium">Approved · Leave at lobby desk</div>
                </div>
              </div>
            )}

            {active === 'history' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Vehicle History</h4>
                <div className="rounded-2xl bg-white p-3 border border-[#202321]/10 text-[11px] space-y-1.5 font-mono-tech">
                  <div className="flex justify-between"><span>Today 09:12</span><span className="text-[#E65D42]">EXIT</span></div>
                  <div className="flex justify-between"><span>Yesterday 20:44</span><span className="text-[#3FA67A]">ENTRY</span></div>
                </div>
              </div>
            )}

            {active === 'emergency' && (
              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#202321]">Emergency Contacts</h4>
                <div className="rounded-2xl bg-[#E65D42]/15 border border-[#E65D42]/40 p-3 text-[12px] space-y-1">
                  <div className="font-bold text-[#8E3F22]">Main Gate Security · Ext 100</div>
                  <div className="text-[11px] text-[#202321]/75">Facility Manager · +91 98XXX XXXXX (Demo)</div>
                  <div className="text-[11px] text-[#202321]/75">Ambulance / Fire · 108 / 101</div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Home Bar */}
          <div className="bg-white border-t border-[#202321]/10 py-2 flex justify-center">
            <div className="w-28 h-1 rounded-full bg-[#202321]/25" />
          </div>
        </div>
      </div>

      {/* Subtle Floating Info Tag beside Phone (on wide screens) */}
      <div className="hidden xl:block arch-panel rounded-2xl p-4 w-[210px]">
        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E9A23B] mb-2">
          12 Interactive Modules
        </div>
        <p className="text-[12px] text-[#F5F1E9]/80 leading-relaxed">
          Tap any icon on the smartphone to explore fictional demo screens, approve the waiting visitor, or pay maintenance dues.
        </p>
      </div>
    </div>
  );
};
