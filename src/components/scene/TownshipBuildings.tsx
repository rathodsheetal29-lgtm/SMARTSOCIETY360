import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSociety } from '../../store/societyStore';

interface TowerProps {
  position: [number, number, number];
  floors: number;
  width?: number;
  depth?: number;
  rotationY?: number;
  nightGlow?: boolean;
  label?: string;
}

const ResidentialTower: React.FC<TowerProps> = ({
  position,
  floors,
  width = 7.4,
  depth = 5.4,
  rotationY = 0,
  nightGlow = false,
}) => {
  const floorH = 1.45;
  const totalH = floors * floorH;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Ground Podium Plinth */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 1.4, 0.9, depth + 1.4]} />
        <meshStandardMaterial color="#202723" roughness={0.65} />
      </mesh>
      {/* Warm Ivory Entrance Lobby Glass */}
      <mesh position={[0, 1.3, depth / 2 + 0.05]}>
        <boxGeometry args={[width * 0.55, 1.4, 0.16]} />
        <meshStandardMaterial
          color="#C8A96A"
          emissive="#C8A96A"
          emissiveIntensity={nightGlow ? 1.15 : 0.25}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>

      {/* Deep Forest Glass Curtain Core */}
      <mesh position={[0, totalH / 2 + 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.5, totalH, depth - 0.5]} />
        <meshStandardMaterial
          color="#163530"
          roughness={0.22}
          metalness={0.55}
        />
      </mesh>

      {/* Warm Ivory Floor Slabs & Balcony Bands */}
      {Array.from({ length: floors }).map((_, i) => {
        const y = 1.65 + i * floorH;
        const litRow = nightGlow && (i % 2 === 0 || i % 5 === 1);
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[width + 0.25, 0.24, depth + 0.35]} />
              <meshStandardMaterial color="#EAE4D7" roughness={0.72} />
            </mesh>
            {/* Front & Back Glass Balcony Railing */}
            <mesh position={[0, 0.36, depth / 2 + 0.12]}>
              <boxGeometry args={[width - 0.2, 0.48, 0.08]} />
              <meshStandardMaterial color="#284A43" transparent opacity={0.72} roughness={0.12} metalness={0.6} />
            </mesh>
            {/* Subtle evening warm interior apartment glow */}
            {litRow && (
              <>
                <mesh position={[-width * 0.24, 0.56, depth / 2 - 0.22]}>
                  <planeGeometry args={[width * 0.22, 0.62]} />
                  <meshBasicMaterial color="#FFE2A4" transparent opacity={0.62} />
                </mesh>
                <mesh position={[width * 0.22, 0.56, depth / 2 - 0.22]}>
                  <planeGeometry args={[width * 0.18, 0.62]} />
                  <meshBasicMaterial color="#F5CFA0" transparent opacity={0.48} />
                </mesh>
              </>
            )}
          </group>
        );
      })}

      {/* Terracotta Vertical Architectural Fins */}
      {[-width * 0.46, 0, width * 0.46].map((fx, idx) => (
        <mesh key={idx} position={[fx, totalH / 2 + 1.0, depth / 2 + 0.18]} castShadow>
          <boxGeometry args={[0.26, totalH + 0.2, 0.42]} />
          <meshStandardMaterial color="#C87855" roughness={0.6} />
        </mesh>
      ))}
      {[-width * 0.46, width * 0.46].map((fx, idx) => (
        <mesh key={`b-${idx}`} position={[fx, totalH / 2 + 1.0, -depth / 2 - 0.18]} castShadow>
          <boxGeometry args={[0.26, totalH + 0.2, 0.42]} />
          <meshStandardMaterial color="#C87855" roughness={0.6} />
        </mesh>
      ))}

      {/* Crown Rooftop Pergola & Gold Trim */}
      <mesh position={[0, totalH + 1.25, 0]} castShadow>
        <boxGeometry args={[width + 0.6, 0.45, depth + 0.6]} />
        <meshStandardMaterial color="#102B27" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, totalH + 1.5, 0]}>
        <boxGeometry args={[width + 0.62, 0.09, depth + 0.62]} />
        <meshStandardMaterial color="#C8A96A" roughness={0.32} metalness={0.72} />
      </mesh>
      {/* Penthouse Lounge */}
      <mesh position={[0, totalH + 2.05, 0]} castShadow>
        <boxGeometry args={[width * 0.56, 1.1, depth * 0.56]} />
        <meshStandardMaterial color="#202723" roughness={0.55} />
      </mesh>
    </group>
  );
};

// Luxury Clubhouse & Amenities Pavilion (West side of township)
const ClubhouseAmenities: React.FC<{ nightGlow: boolean }> = ({ nightGlow }) => {
  const poolRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (poolRef.current) {
      const mat = poolRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = (nightGlow ? 0.45 : 0.15) + Math.sin(state.clock.elapsedTime * 1.8) * 0.06;
    }
  });

  return (
    <group position={[-19.5, 0, 2.5]}>
      {/* Clubhouse Terrace Deck */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[18, 0.2, 20]} />
        <meshStandardMaterial color="#DCD3C2" roughness={0.82} />
      </mesh>

      {/* Main Clubhouse Pavilion */}
      <group position={[0, 0.2, -4.5]}>
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[12.5, 3.8, 6.2]} />
          <meshStandardMaterial color="#102B27" roughness={0.42} metalness={0.28} />
        </mesh>
        {/* Floor-to-ceiling illuminated lounge glazing */}
        <mesh position={[0, 1.75, 3.12]}>
          <planeGeometry args={[10.8, 2.9]} />
          <meshStandardMaterial
            color="#355C54"
            emissive="#C8A96A"
            emissiveIntensity={nightGlow ? 0.72 : 0.16}
            roughness={0.12}
            metalness={0.7}
          />
        </mesh>
        {/* Floating Cantilevered Roof */}
        <mesh position={[0, 4.15, 0.6]} castShadow>
          <boxGeometry args={[15.0, 0.55, 8.6]} />
          <meshStandardMaterial color="#C87855" roughness={0.58} />
        </mesh>
        {/* Gold Rim */}
        <mesh position={[0, 4.46, 0.6]}>
          <boxGeometry args={[15.04, 0.08, 8.64]} />
          <meshStandardMaterial color="#C8A96A" roughness={0.35} metalness={0.7} />
        </mesh>
      </group>

      {/* Infinity Swimming Pool */}
      <group position={[-2.8, 0.2, 3.2]}>
        {/* Pool Coping */}
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.18, 4.8]} />
          <meshStandardMaterial color="#EFE9DC" roughness={0.7} />
        </mesh>
        {/* Water surface */}
        <mesh ref={poolRef} position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.6, 4.0]} />
          <meshStandardMaterial
            color="#2E8A84"
            emissive="#2E8A84"
            emissiveIntensity={0.2}
            roughness={0.08}
            metalness={0.55}
          />
        </mesh>
      </group>

      {/* Multi-Sport Court (Pickleball / Badminton) */}
      <group position={[5.2, 0.22, 4.2]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[5.4, 9.2]} />
          <meshStandardMaterial color="#4C6F5F" roughness={0.78} />
        </mesh>
        {/* Court white boundary */}
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.3, 2.38, 4]} />
          <meshBasicMaterial color="#F4F0E7" />
        </mesh>
        {/* Net */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[4.8, 0.06, 0.06]} />
          <meshStandardMaterial color="#F4F0E7" />
        </mesh>
      </group>
    </group>
  );
};

// Architectural Stylized Tree
const ArchTree: React.FC<{ position: [number, number, number]; scale?: number; tone?: string }> = ({
  position,
  scale = 1,
  tone = '#3B5E4D',
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.8, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.16, 1.6, 8]} />
      <meshStandardMaterial color="#4E3B30" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.1, 0]} castShadow>
      <dodecahedronGeometry args={[1.05, 0]} />
      <meshStandardMaterial color={tone} roughness={0.85} />
    </mesh>
    <mesh position={[0.45, 2.55, 0.25]} castShadow>
      <dodecahedronGeometry args={[0.68, 0]} />
      <meshStandardMaterial color="#668B78" roughness={0.85} />
    </mesh>
  </group>
);

export const TownshipBuildings: React.FC = () => {
  const { lighting } = useSociety();
  const nightGlow = lighting !== 'day';

  const treeCoords: [number, number, number, number][] = [
    [-10, 0, 14, 1.05],
    [-14, 0, 14.5, 0.9],
    [10, 0, 14, 1.05],
    [15, 0, 14.5, 0.95],
    [22, 0, 14, 1.1],
    [29, 0, 14.2, 0.9],
    [-26, 0, 14.5, 1.0],
    [-31, 0, 8, 1.15],
    [-31, 0, -2, 0.95],
    [-31, 0, -14, 1.1],
    [-20, 0, -18, 1.15],
    [-8, 0, -22, 1.0],
    [4, 0, -22, 1.1],
    [16, 0, -22, 0.95],
    [32, 0, -12, 1.0],
    [32, 0, 2, 1.05],
    [-6.5, 0, -3.5, 0.78],
    [6.5, 0, -3.5, 0.78],
    [-5.5, 0, 6.5, 0.72],
    [5.5, 0, 6.5, 0.72],
  ];

  return (
    <group>
      {/* Master Ground Lawn Plane */}
      <mesh position={[0, -0.02, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 110]} />
        <meshStandardMaterial color="#274036" roughness={0.95} />
      </mesh>

      {/* Landscaped Central Courtyard Plaza */}
      <mesh position={[-2, 0.01, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#4A6B5B" roughness={0.92} />
      </mesh>
      {/* Courtyard Water Fountain & Gold Ring */}
      <group position={[0, 0.08, 1.8]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[3.2, 3.4, 0.34, 32]} />
          <meshStandardMaterial color="#EAE4D7" roughness={0.68} />
        </mesh>
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[2.8, 32]} />
          <meshStandardMaterial color="#2F7E79" roughness={0.12} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.55, 1.1, 16]} />
          <meshStandardMaterial color="#C8A96A" roughness={0.35} metalness={0.72} />
        </mesh>
      </group>

      {/* Main Internal Road Spine (Gate → Courtyard → Parking) */}
      <mesh position={[0, 0.025, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.4, 30]} />
        <meshStandardMaterial color="#1E2422" roughness={0.88} />
      </mesh>
      <mesh position={[12, 0.025, 11.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[34, 4.4]} />
        <meshStandardMaterial color="#1E2422" roughness={0.88} />
      </mesh>
      <mesh position={[-10, 0.025, 11.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 4.4]} />
        <meshStandardMaterial color="#1E2422" roughness={0.88} />
      </mesh>

      {/* Subtle Road Center Dashed Markings */}
      {[-9, -5, -1, 3, 7, 11].map((z) => (
        <mesh key={z} position={[0, 0.038, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.16, 1.8]} />
          <meshBasicMaterial color="#C8A96A" transparent opacity={0.55} />
        </mesh>
      ))}

      {/* Perimeter Compound Wall */}
      <mesh position={[-21, 0.85, 17]} castShadow receiveShadow>
        <boxGeometry args={[26, 1.7, 0.55]} />
        <meshStandardMaterial color="#EAE4D7" roughness={0.82} />
      </mesh>
      <mesh position={[21, 0.85, 17]} castShadow receiveShadow>
        <boxGeometry args={[26, 1.7, 0.55]} />
        <meshStandardMaterial color="#EAE4D7" roughness={0.82} />
      </mesh>
      {/* Top terracotta coping on compound wall */}
      <mesh position={[-21, 1.76, 17]}>
        <boxGeometry args={[26.1, 0.16, 0.7]} />
        <meshStandardMaterial color="#C87855" roughness={0.68} />
      </mesh>
      <mesh position={[21, 1.76, 17]}>
        <boxGeometry args={[26.1, 0.16, 0.7]} />
        <meshStandardMaterial color="#C87855" roughness={0.68} />
      </mesh>

      {/* Three Luxury Residential Towers */}
      <ResidentialTower position={[-10.5, 0, -12.5]} floors={11} nightGlow={nightGlow} rotationY={0.08} />
      <ResidentialTower position={[0.0, 0, -15.5]} floors={14} width={8.4} depth={6.0} nightGlow={nightGlow} />
      <ResidentialTower position={[-20.5, 0, -13.5]} floors={9} width={6.8} depth={5.2} nightGlow={nightGlow} rotationY={0.22} />

      {/* Luxury Clubhouse & Amenities */}
      <ClubhouseAmenities nightGlow={nightGlow} />

      {/* Trees */}
      {treeCoords.map(([x, y, z, s], idx) => (
        <ArchTree
          key={idx}
          position={[x, y, z]}
          scale={s}
          tone={idx % 2 === 0 ? '#2F5243' : '#3E6553'}
        />
      ))}

      {/* Street Lamps along internal ring road */}
      {[-14, -7, 7, 14, 21].map((lx) => (
        <group key={lx} position={[lx, 0, 13.6]}>
          <mesh position={[0, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 3.2, 8]} />
            <meshStandardMaterial color="#18221F" roughness={0.45} metalness={0.6} />
          </mesh>
          <mesh position={[0, 3.25, 0]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial
              color="#FFF0CD"
              emissive="#FFD07F"
              emissiveIntensity={nightGlow ? 2.6 : 0.35}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};
