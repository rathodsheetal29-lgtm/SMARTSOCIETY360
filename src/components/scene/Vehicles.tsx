import React, { useMemo } from 'react';
import * as THREE from 'three';

interface CarProps {
  style?: 'sedan' | 'suv' | 'van';
  color?: string;
  nightGlow?: boolean;
  plateText?: string;
  scale?: number;
}

export const RealisticVehicle: React.FC<CarProps> = ({
  style = 'suv',
  color = '#F4F0E7',
  nightGlow = false,
  plateText,
  scale = 1,
}) => {
  const plateTex = useMemo(() => {
    if (!plateText) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#F4F0E7';
      ctx.fillRect(0, 0, 256, 64);
      ctx.strokeStyle = '#102B27';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, 250, 58);
      ctx.fillStyle = '#102B27';
      ctx.font = 'bold 28px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(plateText, 128, 34);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [plateText]);

  const isVan = style === 'van';
  const isSuv = style === 'suv';
  const bodyLen = isVan ? 4.3 : isSuv ? 4.1 : 3.9;
  const bodyH = isVan ? 1.05 : isSuv ? 0.68 : 0.56;
  const bodyW = isVan ? 1.78 : 1.74;
  const cabinLen = isVan ? 3.5 : isSuv ? 2.45 : 2.0;
  const cabinH = isVan ? 0.92 : isSuv ? 0.62 : 0.52;
  const cabinZ = isVan ? -0.18 : isSuv ? -0.22 : -0.18;

  const wheelPositions: [number, number, number][] = [
    [-0.86, 0.34, bodyLen * 0.32],
    [0.86, 0.34, bodyLen * 0.32],
    [-0.86, 0.34, -bodyLen * 0.32],
    [0.86, 0.34, -bodyLen * 0.32],
  ];

  return (
    <group scale={scale}>
      {/* Ground soft contact shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[bodyW * 1.18, bodyLen * 1.12]} />
        <meshBasicMaterial color="#081210" transparent opacity={0.42} depthWrite={false} />
      </mesh>

      {/* Lower chassis trim */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[bodyW + 0.04, 0.24, bodyLen + 0.04]} />
        <meshStandardMaterial color="#181F1C" roughness={0.6} metalness={0.25} />
      </mesh>

      {/* Main body */}
      <mesh position={[0, 0.42 + bodyH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[bodyW, bodyH, bodyLen]} />
        <meshStandardMaterial color={color} roughness={0.28} metalness={0.45} />
      </mesh>

      {/* Upper cabin / greenhouse */}
      <mesh position={[0, 0.42 + bodyH + cabinH / 2 - 0.04, cabinZ]} castShadow>
        <boxGeometry args={[bodyW * 0.88, cabinH, cabinLen]} />
        <meshStandardMaterial color={isVan ? color : '#142926'} roughness={0.15} metalness={0.65} />
      </mesh>

      {/* Windshield & side tint strip */}
      <mesh position={[0, 0.42 + bodyH + cabinH * 0.45, cabinZ + cabinLen / 2 + 0.01]}>
        <planeGeometry args={[bodyW * 0.78, cabinH * 0.72]} />
        <meshStandardMaterial color="#0D1C19" roughness={0.08} metalness={0.9} />
      </mesh>
      {isVan && (
        <mesh position={[0, 0.42 + bodyH + 0.1, -0.55]}>
          <boxGeometry args={[bodyW * 0.91, 0.42, 1.55]} />
          <meshStandardMaterial color="#102B27" roughness={0.4} metalness={0.3} />
        </mesh>
      )}

      {/* Roof cap */}
      <mesh position={[0, 0.42 + bodyH + cabinH - 0.02, cabinZ]} castShadow>
        <boxGeometry args={[bodyW * 0.86, 0.08, cabinLen * 0.96]} />
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.4} />
      </mesh>

      {/* Terracotta delivery stripe for vans */}
      {isVan && (
        <mesh position={[0, 0.86, 0]}>
          <boxGeometry args={[bodyW + 0.03, 0.14, bodyLen * 0.9]} />
          <meshStandardMaterial color="#C8A96A" roughness={0.35} metalness={0.4} />
        </mesh>
      )}

      {/* Headlights */}
      <mesh position={[-0.58, 0.68, bodyLen / 2 + 0.02]}>
        <boxGeometry args={[0.38, 0.14, 0.04]} />
        <meshStandardMaterial
          color="#FFF7E2"
          emissive="#FFE7A8"
          emissiveIntensity={nightGlow ? 2.6 : 0.75}
        />
      </mesh>
      <mesh position={[0.58, 0.68, bodyLen / 2 + 0.02]}>
        <boxGeometry args={[0.38, 0.14, 0.04]} />
        <meshStandardMaterial
          color="#FFF7E2"
          emissive="#FFE7A8"
          emissiveIntensity={nightGlow ? 2.6 : 0.75}
        />
      </mesh>

      {/* Headlight beam cone at dusk/evening */}
      {nightGlow && (
        <>
          <mesh position={[-0.58, 0.35, bodyLen / 2 + 2.4]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
            <coneGeometry args={[0.9, 4.8, 12, 1, true]} />
            <meshBasicMaterial color="#FFE7A8" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <mesh position={[0.58, 0.35, bodyLen / 2 + 2.4]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
            <coneGeometry args={[0.9, 4.8, 12, 1, true]} />
            <meshBasicMaterial color="#FFE7A8" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </>
      )}

      {/* Taillights */}
      <mesh position={[-0.6, 0.72, -bodyLen / 2 - 0.02]}>
        <boxGeometry args={[0.38, 0.12, 0.04]} />
        <meshStandardMaterial
          color="#C85540"
          emissive="#E0523A"
          emissiveIntensity={nightGlow ? 2.0 : 0.65}
        />
      </mesh>
      <mesh position={[0.6, 0.72, -bodyLen / 2 - 0.02]}>
        <boxGeometry args={[0.38, 0.12, 0.04]} />
        <meshStandardMaterial
          color="#C85540"
          emissive="#E0523A"
          emissiveIntensity={nightGlow ? 2.0 : 0.65}
        />
      </mesh>

      {/* Front Grille */}
      <mesh position={[0, 0.56, bodyLen / 2 + 0.02]}>
        <boxGeometry args={[0.72, 0.22, 0.04]} />
        <meshStandardMaterial color="#111715" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* License plate (front & rear) */}
      {plateTex && (
        <>
          <mesh position={[0, 0.44, bodyLen / 2 + 0.03]}>
            <planeGeometry args={[0.56, 0.14]} />
            <meshBasicMaterial map={plateTex} />
          </mesh>
          <mesh position={[0, 0.52, -bodyLen / 2 - 0.03]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.56, 0.14]} />
            <meshBasicMaterial map={plateTex} />
          </mesh>
        </>
      )}

      {/* Wheels */}
      {wheelPositions.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.24, 16]} />
            <meshStandardMaterial color="#151817" roughness={0.85} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 0.26, 12]} />
            <meshStandardMaterial color="#C8C4B8" roughness={0.28} metalness={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
