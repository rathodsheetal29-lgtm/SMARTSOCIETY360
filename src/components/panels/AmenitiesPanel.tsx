import React, { useState } from 'react';
import { CalendarDays, Users, Clock, CheckCircle2, Vote } from 'lucide-react';
import { AMENITIES } from '../../data/scenesData';

export const AmenitiesPanel: React.FC = () => {
  const [selectedId, setSelectedId] = useState(AMENITIES[0].id);
  const [bookedSlots, setBookedSlots] = useState<Record<string, boolean>>({});
  const [pollVote, setPollVote] = useState<string | null>(null);

  const amenity = AMENITIES.find((a) => a.id === selectedId) || AMENITIES[0];

  return (
    <div className="pointer-events-auto arch-panel rounded-2xl p-4 w-[430px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-140px)] overflow-y-auto arch-scroll">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#E9A23B]">
          Clubhouse & Community · Demo
        </span>
      </div>

      {/* Amenity Selector Pills */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {AMENITIES.map((a) => (
          <button
            key={a.id}
            onClick={() => setSelectedId(a.id)}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
              selectedId === a.id
                ? 'bg-[#E9A23B] text-[#171918] border-[#E9A23B]'
                : 'bg-[#252927]/80 text-[#F5F1E9]/80 border-[#F5F1E9]/12 hover:border-[#E9A23B]/45'
            }`}
          >
            {a.name.split(' ')[0]} {a.name.split(' ')[1]}
          </button>
        ))}
      </div>

      {/* Active Amenity Card */}
      <div className="rounded-xl bg-[#1A1D1B] border border-[#E9A23B]/25 p-3.5 mb-3">
        <h4 className="font-display text-2xl font-bold text-[#F5F1E9] leading-tight">{amenity.name}</h4>
        <p className="text-[11px] text-[#F5F1E9]/70 mt-1 mb-2.5">{amenity.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#E9A23B] font-mono-tech">
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {amenity.capacity}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {amenity.hours}</span>
          <span>{amenity.fee}</span>
        </div>
      </div>

      {/* Sample Booking Calendar */}
      <div className="mb-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#F5F1E9]/55 mb-2">
          <CalendarDays className="w-3.5 h-3.5 text-[#E9A23B]" /> Today’s Booking Slots (Illustrative)
        </div>
        <div className="space-y-1.5">
          {amenity.slots.map((slot) => {
            const key = `${amenity.id}-${slot.time}`;
            const isUserBooked = bookedSlots[key];
            const isAvail = slot.status === 'Available' && !isUserBooked;
            return (
              <div
                key={key}
                className="flex items-center justify-between rounded-lg bg-[#252927]/80 border border-[#F5F1E9]/10 px-3 py-2 text-[11px]"
              >
                <span className="font-mono-tech text-[#F5F1E9]">{slot.time}</span>
                {isUserBooked ? (
                  <span className="flex items-center gap-1 text-[#7CE0AC] font-semibold text-[10px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Booked (Demo)
                  </span>
                ) : isAvail ? (
                  <button
                    onClick={() => setBookedSlots((p) => ({ ...p, [key]: true }))}
                    className="px-2.5 py-1 rounded-md bg-[#3FA67A] text-[#171918] text-[10px] font-bold hover:bg-[#60B188]"
                  >
                    Book Slot
                  </button>
                ) : (
                  <span className="text-[10px] text-[#F5F1E9]/50">{slot.status}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Community Poll */}
      <div className="rounded-xl bg-[#292D2B] border border-[#F5F1E9]/12 p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#E9A23B] mb-1.5">
          <Vote className="w-3.5 h-3.5" /> Live Resident Poll (Demo)
        </div>
        <div className="text-[12px] font-medium text-[#F5F1E9] mb-2">
          Preferred weekend event at the Clubhouse Lawn?
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {['Outdoor Movie Night', 'Organic Farmers Market'].map((opt) => (
            <button
              key={opt}
              onClick={() => setPollVote(opt)}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border transition ${
                pollVote === opt
                  ? 'bg-[#E9A23B] text-[#171918] border-[#E9A23B]'
                  : 'bg-[#1A1D1B] text-[#F5F1E9]/80 border-[#F5F1E9]/12 hover:border-[#E9A23B]/45'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {pollVote && (
          <div className="mt-1.5 text-[10px] text-[#7CE0AC]">
            Vote recorded for “{pollVote}” (local demo).
          </div>
        )}
      </div>
    </div>
  );
};
