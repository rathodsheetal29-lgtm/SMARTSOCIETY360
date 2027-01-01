import React, { useMemo, useRef } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSociety, ParkingSlot, ParkingZoneId } from '../../store/societyStore';

const STATUS_COLOR = {
  vacant: '#3FA67A',      // Green = Available
  occupied: '#E65D42',    // Red = Occupied
  reserved: '#E9A23B',    // Amber = Reserved
  unavailable: '#737A76', // Grey = Unavailable
};

// Car Parking (C-001 to C-100) on North/Left bays; Bike Parking (B-001 to B-100) on South/Right bays
const ZONE_OFFSETS: Record<ParkingZoneId, [number, number, number]> = {
  P1: [12.5, 0.06, -12.5], // Car North (C-001 to C-050)
  P2: [26.5, 0.06, -12.5], // Car South (C-051 to C-100)
  PD: [12.5, 0.06, 2.5],   // Bike Deck A (B-001 to B-050)
  VZ: [26.5, 0.06, 2.5],   // Bike Deck B (B-051 to B-100)
};

const MiniParkedCar: React.FC<{ color: string; position: [number, number, number] }> = ({ color, position }) => (
  <group position={position}>
    <mesh position={[0, 0.2, 0]} castShadow>
      <boxGeometry args={[0.72, 0.28, 1.38]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.4} />
    </mesh>
    <mesh position={[0, 0.4, -0.08]}>
      <boxGeometry args={[0.62, 0.22, 0.78]} />
      <meshStandardMaterial color="#202321" roughness={0.18} metalness={0.75} />
    </mesh>
  </group>
);

const MiniParkedBike: React.FC<{ color: string; position: [number, number, number] }> = ({ color, position }) => (
  <group position={position}>
    <mesh position={[0, 0.22, 0]} castShadow>
      <boxGeometry args={[0.24, 0.3, 0.92]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.45} />
    </mesh>
    <mesh position={[0, 0.42, 0.24]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.03, 0.03, 0.46, 6]} />
      <meshStandardMaterial color="#202321" />
    </mesh>
  </group>
);

const SensorPulseRing: React.FC<{ position: [number, number, number]; color?: string }> = ({ position, color = '#E9A23B' }) => {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 8) * 0.32;
    ringRef.current.scale.set(s, s, 1);
  });
  return (
    <group position={position}>
      <mesh ref={ringRef} position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.82, 24]} />
        <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 1.95, 0]}>
        <sphereGeometry args={[0.17, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
};

const CAR_PALETTE = ['#F5F1E9', '#253531', '#737A76', '#3D4C47', '#C2B7A3', '#202321', '#E9A23B'];
const BIKE_PALETTE = ['#E65D42', '#202321', '#F5F1E9', '#E9A23B', '#737A76'];

export const ParkingDeck: React.FC = () => {
  const { slots, selectedSlotId, setSelectedSlotId, zoneFilter, lastEnteredSlot, hwDemo, hardware, wrongParkingAlert } = useSociety();

  const zoneSignTextures = useMemo(() => {
    const labels: Record<ParkingZoneId, string> = {
      P1: 'CAR PARKING · C-001 TO C-050',
      P2: 'CAR PARKING · C-051 TO C-100',
      PD: 'BIKE PARKING · B-001 TO B-050',
      VZ: 'BIKE PARKING · B-051 TO B-100',
    };
    const out: Record<string, THREE.CanvasTexture> = {};
    (Object.keys(labels) as ParkingZoneId[]).forEach((z) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 72;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#202321';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.strokeStyle = z === 'P1' || z === 'P2' ? '#E65D42' : '#E9A23B';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px monospace';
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
        <meshStandardMaterial color="#1B1F1D" roughness={0.9} />
      </mesh>
      {/* Zone Dividers */}
      <mesh position={[19.5, 0.055, -19.5]}>
        <boxGeometry args={[28.5, 0.08, 0.18]} />
        <meshStandardMaterial color="#E65D42" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[19.5, 0.055, -5.0]}>
        <boxGeometry args={[28.5, 0.07, 0.16]} />
        <meshStandardMaterial color="#E9A23B" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[19.5, 0.055, 9.5]}>
        <boxGeometry args={[28.5, 0.08, 0.18]} />
        <meshStandardMaterial color="#E9A23B" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Overhead Parking Sensor Health Pole */}
      <group position={[19.5, 0, -5.0]}>
        <mesh position={[0, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 3.2, 10]} />
          <meshStandardMaterial color="#202321" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 3.3, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial
            color={hardware.parkingSensors === 'online' ? '#3FA67A' : '#E65D42'}
            emissive={hardware.parkingSensors === 'online' ? '#3FA67A' : '#E65D42'}
            emissiveIntensity={2.2}
          />
        </mesh>
      </group>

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

      {/* 200 Interactive Parking Slots (100 Car + 100 Bike) */}
      {slots.map((slot, idx) => {
        const [ox, oy, oz] = ZONE_OFFSETS[slot.zone];
        const sx = ox + (slot.col - 4.5) * 1.15;
        const sz = oz + (slot.row - 2.0) * 2.18;
        const isSelected = selectedSlotId === slot.id;
        const isRecentlyEntered = lastEnteredSlot === slot.id;
        const isSensorTarget = hwDemo.sensorPing && hwDemo.slotId === slot.id;
        const isWrongParking = wrongParkingAlert.active && wrongParkingAlert.slotId === slot.id;
        const dimmed = zoneFilter !== 'ALL' && zoneFilter !== slot.zone;
        const baseColor = isWrongParking ? '#E65D42' : STATUS_COLOR[slot.status];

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
              <boxGeometry args={[slot.category === 'Car' ? 1.02 : 0.72, 0.04, slot.category === 'Car' ? 1.88 : 1.46]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={isSelected || isRecentlyEntered ? '#E9A23B' : baseColor}
                emissiveIntensity={isSelected ? 0.95 : isRecentlyEntered ? 0.75 : dimmed ? 0.02 : 0.18}
                transparent
                opacity={dimmed ? 0.22 : 0.95}
                roughness={0.55}
              />
            </mesh>

            {/* Elevated Selection Frame */}
            {(isSelected || isRecentlyEntered) && (
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[1.12, 0.08, 1.98]} />
                <meshBasicMaterial color="#E9A23B" wireframe />
              </mesh>
            )}

            {/* Pulsing Hardware Sensor / Wrong-Parking Alert Ring */}
            {isWrongParking ? (
              <SensorPulseRing position={[0, 0.05, 0]} color="#E65D42" />
            ) : (
              isSensorTarget && <SensorPulseRing position={[0, 0.05, 0]} color="#E9A23B" />
            )}

            {/* Occupied miniature car or bike */}
            {slot.status === 'occupied' && !dimmed &&
              (slot.category === 'Car' ? (
                <MiniParkedCar color={CAR_PALETTE[idx % CAR_PALETTE.length]} position={[0, 0.04, 0]} />
              ) : (
                <MiniParkedBike color={BIKE_PALETTE[idx % BIKE_PALETTE.length]} position={[0, 0.04, 0]} />
              ))}
          </group>
        );
      })}
    </group>
  );
};
