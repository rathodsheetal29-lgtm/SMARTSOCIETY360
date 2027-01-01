import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { useSociety, ParkingSlot, ParkingZoneId } from '../../store/societyStore';

const STATUS_COLOR = {
  vacant: '#4E9A74',     // Emerald Green
  occupied: '#C87855',   // Terracotta
  reserved: '#C8A96A',   // Soft Gold
  unavailable: '#5C6460', // Muted Grey
};

// Zone world offsets inside the parking plaza (east side of township)
const ZONE_OFFSETS: Record<ParkingZoneId, [number, number, number]> = {
  P1: [12.5, 0.06, -12.5], // NW block
  P2: [26.5, 0.06, -12.5], // NE block
  PD: [12.5, 0.06, 2.5],   // SW block
  VZ: [26.5, 0.06, 2.5],   // SE block (Visitor Zone closest to gate!)
};

const MiniParkedCar: React.FC<{ color: string; position: [number, number, number] }> = ({ color, position }) => (
  <group position={position}>
    <mesh position={[0, 0.2, 0]} castShadow>
      <boxGeometry args={[0.72, 0.28, 1.38]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.4} />
    </mesh>
    <mesh position={[0, 0.4, -0.08]}>
      <boxGeometry args={[0.62, 0.22, 0.78]} />
      <meshStandardMaterial color="#102B27" roughness={0.18} metalness={0.75} />
    </mesh>
  </group>
);

const CAR_PALETTE = ['#E8E3D9', '#253531', '#8F9B94', '#3D4C47', '#C2B7A3', '#1D2926', '#7A6855'];

export const ParkingDeck: React.FC = () => {
  const { slots, selectedSlotId, setSelectedSlotId, zoneFilter, lastEnteredSlot } = useSociety();

  const zoneSignTextures = useMemo(() => {
    const labels: Record<ParkingZoneId, string> = {
      P1: 'ZONE P1 · TOWER A (50)',
      P2: 'ZONE P2 · TOWER B (50)',
      PD: 'PODIUM DECK (50)',
      VZ: 'VISITOR ZONE (50)',
    };
    const out: Record<string, THREE.CanvasTexture> = {};
    (Object.keys(labels) as ParkingZoneId[]).forEach((z) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 72;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#102B27';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.strokeStyle = '#C8A96A';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
        ctx.fillStyle = '#F4F0E7';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labels[z], c.width / 2, 38);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.needsUpdate = true;
      out[z] = tex;
    });
    return out;
  }, []);

  const handleSlotClick = (e: ThreeEvent<MouseEvent>, slot: ParkingSlot) => {
    e.stopPropagation();
    setSelectedSlotId(slot.id);
  };

  return (
    <group>
      {/* Parking Plaza Slab */}
      <mesh position={[19.5, 0.02, -5.0]} receiveShadow>
        <boxGeometry args={[28.5, 0.06, 29.0]} />
        <meshStandardMaterial color="#1B2220" roughness={0.9} />
      </mesh>
      {/* Decorative Gold Perimeter Curb */}
      <mesh position={[19.5, 0.055, -19.5]}>
        <boxGeometry args={[28.5, 0.08, 0.18]} />
        <meshStandardMaterial color="#C8A96A" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[19.5, 0.055, 9.5]}>
        <boxGeometry args={[28.5, 0.08, 0.18]} />
        <meshStandardMaterial color="#C8A96A" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Zone Header Strips */}
      {(Object.keys(ZONE_OFFSETS) as ParkingZoneId[]).map((z) => {
        const [ox, oy, oz] = ZONE_OFFSETS[z];
        const dimmed = zoneFilter !== 'ALL' && zoneFilter !== z;
        return (
          <mesh key={z} position={[ox, oy + 0.08, oz - 5.9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[10.8, 1.4]} />
            <meshBasicMaterial map={zoneSignTextures[z]} transparent opacity={dimmed ? 0.35 : 0.96} />
          </mesh>
        );
      })}

      {/* 200 Interactive Parking Slots */}
      {slots.map((slot, idx) => {
        const [ox, oy, oz] = ZONE_OFFSETS[slot.zone];
        const sx = ox + (slot.col - 4.5) * 1.15;
        const sz = oz + (slot.row - 2.0) * 2.18;
        const isSelected = selectedSlotId === slot.id;
        const isRecentlyEntered = lastEnteredSlot === slot.id;
        const dimmed = zoneFilter !== 'ALL' && zoneFilter !== slot.zone;
        const baseColor = STATUS_COLOR[slot.status];

        return (
          <group key={slot.id} position={[sx, oy, sz]}>
            {/* Slot surface pad */}
            <mesh
              onClick={(e) => handleSlotClick(e, slot)}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
              receiveShadow
            >
              <boxGeometry args={[1.02, 0.04, 1.88]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={isSelected || isRecentlyEntered ? '#C8A96A' : baseColor}
                emissiveIntensity={isSelected ? 0.9 : isRecentlyEntered ? 0.75 : dimmed ? 0.02 : 0.16}
                transparent
                opacity={dimmed ? 0.22 : 0.94}
                roughness={0.55}
              />
            </mesh>

            {/* Elevated Gold Selection Frame */}
            {(isSelected || isRecentlyEntered) && (
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[1.12, 0.08, 1.98]} />
                <meshBasicMaterial color="#C8A96A" wireframe />
              </mesh>
            )}

            {/* Occupied miniature parked car */}
            {slot.status === 'occupied' && !dimmed && (
              <MiniParkedCar
                color={CAR_PALETTE[idx % CAR_PALETTE.length]}
                position={[0, 0.04, 0]}
              />
            )}
          </group>
        );
      })}
    </group>
  );
};
