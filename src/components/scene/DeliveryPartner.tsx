import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSociety } from '../../store/societyStore';

// Crisp dynamic floating status badge above the delivery partner
const StatusBanner: React.FC<{ text: string; accent: string }> = ({ text, accent }) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#202321';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, c.width - 8, c.height - 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, c.width / 2, c.height / 2 + 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, [text, accent]);

  return (
    <mesh position={[0, 2.65, 0]}>
      <planeGeometry args={[2.9, 0.54]} />
      <meshBasicMaterial map={tex} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const DeliveryPartner: React.FC = () => {
  const { delivery, sceneIndex, lighting } = useSociety();
  const groupRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const curZ = useRef(26);
  const curX = useRef(2.2);

  const visible = sceneIndex === 2 || delivery.status === 'approved' || delivery.status === 'completed';
  const nightGlow = lighting !== 'day';

  const typeLabel =
    delivery.type === 'food'
      ? 'FOOD DELIVERY'
      : delivery.type === 'grocery'
      ? 'GROCERY DELIVERY'
      : delivery.type === 'courier'
      ? 'COURIER / PARCEL'
      : delivery.type === 'cab'
      ? 'CAB ENTRY'
      : 'GUEST VISIT';

  const badgeText =
    delivery.status === 'completed'
      ? 'DELIVERY COMPLETED'
      : delivery.status === 'approved'
      ? 'ENTRY APPROVED'
      : delivery.status === 'rejected'
      ? 'ENTRY REJECTED'
      : delivery.status === 'awaiting'
      ? 'AWAITING APPROVAL'
      : `${typeLabel} ARRIVED`;

  const badgeAccent =
    delivery.status === 'approved' || delivery.status === 'completed'
      ? '#3FA67A'
      : delivery.status === 'rejected'
      ? '#E65D42'
      : '#E9A23B';

  // Generic unbranded jacket & bag color per delivery type (NO trademarked brand logos!)
  const jacketColor =
    delivery.type === 'food'
      ? '#E65D42' // Generic coral-red / orange
      : delivery.type === 'grocery'
      ? '#3FA67A'
      : delivery.type === 'courier'
      ? '#E9A23B'
      : delivery.type === 'cab'
      ? '#737A76'
      : '#F5F1E9';

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;

    // World coordinates: SmartGate is at Z=17. Visitor lane is X=+2.2.
    let targetZ = 22.4; // Stopped cleanly in front of boom barrier (Z=19)
    let targetX = 2.2;

    if (delivery.status === 'approved') {
      targetZ = 4.0; // Rides smoothly through the open gate into society!
      targetX = -1.8;
    } else if (delivery.status === 'completed') {
      targetZ = -7.5; // Arrived at Tower B drop-off lobby
      targetX = -8.5;
    }

    curZ.current = THREE.MathUtils.lerp(curZ.current, targetZ, dt * (delivery.status === 'approved' ? 0.95 : 1.8));
    curX.current = THREE.MathUtils.lerp(curX.current, targetX, dt * 0.85);

    groupRef.current.position.set(curX.current, 0, curZ.current);
    // Face -Z into the society
    const dx = targetX - curX.current;
    const dz = targetZ - curZ.current;
    if (Math.abs(dz) > 0.25 || Math.abs(dx) > 0.25) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.atan2(dx, dz),
        dt * 3
      );
    } else {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, Math.PI, dt * 2.5);
    }

    // Subtle realistic idle breathing
    if (torsoRef.current) {
      torsoRef.current.position.y = 1.05 + Math.sin(state.clock.elapsedTime * 2.4) * 0.015;
    }
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[2.2, 0, 22.4]}>
      {/* Soft Ground Contact Shadow */}
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.15, 2.3]} />
        <meshBasicMaterial color="#0A0B0A" transparent opacity={0.45} depthWrite={false} />
      </mesh>

      {/* Dynamic 3D Status Label */}
      <StatusBanner text={badgeText} accent={badgeAccent} />

      {/* SCOOTER (Generic Contemporary Urban Scooter) */}
      <group>
        {/* Front & Rear Wheels */}
        {[-0.68, 0.66].map((wz, idx) => (
          <group key={idx} position={[0, 0.28, wz]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.28, 0.28, 0.14, 16]} />
              <meshStandardMaterial color="#1A1D1B" roughness={0.85} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.15, 0.15, 0.16, 12]} />
              <meshStandardMaterial color="#737A76" roughness={0.35} metalness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Floorboard & Lower Frame */}
        <mesh position={[0, 0.34, 0.0]} castShadow>
          <boxGeometry args={[0.56, 0.14, 1.38]} />
          <meshStandardMaterial color="#202321" roughness={0.55} />
        </mesh>

        {/* Rear Side Body Cowling */}
        <mesh position={[0, 0.56, -0.34]} castShadow>
          <boxGeometry args={[0.58, 0.36, 0.82]} />
          <meshStandardMaterial color="#F5F1E9" roughness={0.35} metalness={0.25} />
        </mesh>
        {/* Coral Accent Stripe */}
        <mesh position={[0, 0.56, -0.34]}>
          <boxGeometry args={[0.6, 0.08, 0.68]} />
          <meshStandardMaterial color={jacketColor} roughness={0.4} />
        </mesh>

        {/* Padded Seat */}
        <mesh position={[0, 0.78, -0.22]} castShadow>
          <boxGeometry args={[0.42, 0.14, 0.76]} />
          <meshStandardMaterial color="#1E201F" roughness={0.85} />
        </mesh>

        {/* Front Apron / Shield */}
        <mesh position={[0, 0.72, 0.54]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.76, 0.24]} />
          <meshStandardMaterial color="#F5F1E9" roughness={0.32} metalness={0.22} />
        </mesh>

        {/* Handlebar Column & Grips */}
        <mesh position={[0, 1.15, 0.44]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.72, 10]} />
          <meshStandardMaterial color="#202321" roughness={0.4} metalness={0.65} />
        </mesh>

        {/* Glowing Headlight */}
        <mesh position={[0, 1.02, 0.68]}>
          <boxGeometry args={[0.24, 0.14, 0.06]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#FFF2CE"
            emissiveIntensity={nightGlow ? 2.8 : 1.0}
          />
        </mesh>

        {/* Taillight */}
        <mesh position={[0, 0.68, -0.76]}>
          <boxGeometry args={[0.24, 0.08, 0.04]} />
          <meshStandardMaterial color="#E65D42" emissive="#E65D42" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* INDIAN DELIVERY PARTNER (Generic Unbranded Uniform) */}
      <group ref={torsoRef} position={[0, 1.05, -0.14]}>
        {/* Legs / Jeans */}
        {[-0.16, 0.16].map((lx, idx) => (
          <mesh key={idx} position={[lx, -0.32, 0.22]} rotation={[0.55, 0, 0]} castShadow>
            <boxGeometry args={[0.14, 0.46, 0.16]} />
            <meshStandardMaterial color="#2A3035" roughness={0.85} />
          </mesh>
        ))}

        {/* Torso — Generic Red/Orange Delivery Jacket (No logos/brands) */}
        <mesh position={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.46, 0.56, 0.28]} />
          <meshStandardMaterial color={jacketColor} roughness={0.6} />
        </mesh>
        {/* Amber Safety Reflective Strip */}
        <mesh position={[0, 0.04, 0.145]}>
          <boxGeometry args={[0.46, 0.06, 0.015]} />
          <meshStandardMaterial color="#E9A23B" emissive="#E9A23B" emissiveIntensity={0.4} />
        </mesh>

        {/* Arms gripping handlebars */}
        {[-0.26, 0.26].map((ax, idx) => (
          <mesh key={idx} position={[ax, 0.14, 0.26]} rotation={[0.92, 0, 0]} castShadow>
            <boxGeometry args={[0.11, 0.46, 0.11]} />
            <meshStandardMaterial color={jacketColor} roughness={0.65} />
          </mesh>
        ))}

        {/* Head & Helmet */}
        <mesh position={[0, 0.56, 0.04]} castShadow>
          <sphereGeometry args={[0.17, 16, 16]} />
          <meshStandardMaterial color="#BA8262" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.62, 0.02]} castShadow>
          <sphereGeometry args={[0.195, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
          <meshStandardMaterial color="#202321" roughness={0.28} metalness={0.4} />
        </mesh>
        {/* Helmet Visor */}
        <mesh position={[0, 0.56, 0.17]}>
          <boxGeometry args={[0.24, 0.1, 0.05]} />
          <meshStandardMaterial color="#3A403D" roughness={0.1} metalness={0.85} />
        </mesh>

        {/* INSULATED FOOD DELIVERY BACKPACK (Generic, unbranded!) */}
        {(delivery.type === 'food' || delivery.type === 'grocery' || delivery.type === 'courier') && (
          <group position={[0, 0.16, -0.34]}>
            <mesh castShadow>
              <boxGeometry args={[0.52, 0.58, 0.42]} />
              <meshStandardMaterial color={jacketColor} roughness={0.5} />
            </mesh>
            {/* Top flap seam */}
            <mesh position={[0, 0.295, 0]}>
              <boxGeometry args={[0.54, 0.04, 0.44]} />
              <meshStandardMaterial color="#202321" roughness={0.6} />
            </mesh>
            {/* Generic warm-white & amber reflective stripe */}
            <mesh position={[0, -0.02, -0.215]}>
              <boxGeometry args={[0.42, 0.08, 0.015]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#E9A23B" emissiveIntensity={0.25} />
            </mesh>
            <mesh position={[0, -0.14, -0.215]}>
              <boxGeometry args={[0.32, 0.04, 0.015]} />
              <meshStandardMaterial color="#F5F1E9" />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};
