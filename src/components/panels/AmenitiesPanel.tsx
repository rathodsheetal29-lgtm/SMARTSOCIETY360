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
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8A96A]">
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
                ? 'bg-[#C8A96A] text-[#0B1F1C] border-[#C8A96A]'
                : 'bg-[#202723]/80 text-[#F4F0E7]/80 border-[#F4F0E7]/12 hover:border-[#C8A96A]/45'
            }`}
          >
            {a.name.split(' ')[0]} {a.name.split(' ')[1]}
          </button>
        ))}
      </div>

      {/* Active Amenity Card */}
      <div className="rounded-xl bg-[#0D211E] border border-[#C8A96A]/25 p-3.5 mb-3">
        <h4 className="font-display text-2xl font-bold text-[#F4F0E7] leading-tight">{amenity.name}</h4>
        <p className="text-[11px] text-[#F4F0E7]/70 mt-1 mb-2.5">{amenity.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#C8A96A] font-mono-tech">
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {amenity.capacity}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {amenity.hours}</span>
          <span>{amenity.fee}</span>
        </div>
      </div>

      {/* Sample Booking Calendar */}
      <div className="mb-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#F4F0E7]/55 mb-2">
          <CalendarDays className="w-3.5 h-3.5 text-[#C8A96A]" /> Today’s Booking Slots (Illustrative)
        </div>
        <div className="space-y-1.5">
          {amenity.slots.map((slot) => {
            const key = `${amenity.id}-${slot.time}`;
            const isUserBooked = bookedSlots[key];
            const isAvail = slot.status === 'Available' && !isUserBooked;
            return (
              <div
                key={key}
                className="flex items-center justify-between rounded-lg bg-[#202723]/80 border border-[#F4F0E7]/10 px-3 py-2 text-[11px]"
              >
                <span className="font-mono-tech text-[#F4F0E7]">{slot.time}</span>
                {isUserBooked ? (
                  <span className="flex items-center gap-1 text-[#7CE0AC] font-semibold text-[10px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Booked (Demo)
                  </span>
                ) : isAvail ? (
                  <button
                    onClick={() => setBookedSlots((p) => ({ ...p, [key]: true }))}
                    className="px-2.5 py-1 rounded-md bg-[#4E9A74] text-[#0B1F1C] text-[10px] font-bold hover:bg-[#60B188]"
                  >
                    Book Slot
                  </button>
                ) : (
                  <span className="text-[10px] text-[#F4F0E7]/50">{slot.status}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Community Poll */}
      <div className="rounded-xl bg-[#16342F] border border-[#F4F0E7]/12 p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-[#C8A96A] mb-1.5">
          <Vote className="w-3.5 h-3.5" /> Live Resident Poll (Demo)
        </div>
        <div className="text-[12px] font-medium text-[#F4F0E7] mb-2">
          Preferred weekend event at the Clubhouse Lawn?
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {['Outdoor Movie Night', 'Organic Farmers Market'].map((opt) => (
            <button
              key={opt}
              onClick={() => setPollVote(opt)}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border transition ${
                pollVote === opt
                  ? 'bg-[#C8A96A] text-[#0B1F1C] border-[#C8A96A]'
                  : 'bg-[#0D211E] text-[#F4F0E7]/80 border-[#F4F0E7]/12 hover:border-[#C8A96A]/45'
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
