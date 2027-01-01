import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSociety } from '../../store/societyStore';
import { RealisticVehicle } from './Vehicles';

// Dynamic LED Smart Parking Display Board rendered as crisp CanvasTexture
const LedParkingBoard: React.FC<{ total: number; occupied: number; available: number; reserved: number }> = ({
  total,
  occupied,
  available,
  reserved,
}) => {
  const { texture, canvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 384;
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return { texture: t, canvas: c };
  }, []);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep dark LED panel background
    ctx.fillStyle = '#151716';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle LED dot grid texture
    ctx.fillStyle = 'rgba(200, 169, 106, 0.06)';
    for (let x = 0; x < canvas.width; x += 16) {
      for (let y = 0; y < canvas.height; y += 16) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Gold border
    ctx.strokeStyle = '#E9A23B';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Header
    ctx.fillStyle = '#E9A23B';
    ctx.font = 'bold 42px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SMART PARKING  ·  LIVE DEMO', canvas.width / 2, 74);

    // Divider line
    ctx.fillStyle = 'rgba(200, 169, 106, 0.45)';
    ctx.fillRect(60, 96, canvas.width - 120, 3);

    // 3 Main metrics
    const cols = [
      { label: 'TOTAL', value: String(total), color: '#F5F1E9', x: 195 },
      { label: 'OCCUPIED', value: String(occupied), color: '#E65D42', x: 512 },
      { label: 'AVAILABLE', value: String(available), color: '#6DD09C', x: 830 },
    ];

    cols.forEach((col) => {
      ctx.fillStyle = 'rgba(244, 240, 231, 0.65)';
      ctx.font = '600 28px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(col.label, col.x, 158);

      ctx.fillStyle = col.color;
      ctx.font = 'bold 118px monospace';
      ctx.fillText(col.value, col.x, 282);
    });

    // Footer status strip
    ctx.fillStyle = '#202321';
    ctx.fillRect(28, 314, canvas.width - 56, 46);
    ctx.fillStyle = '#E9A23B';
    ctx.font = '600 22px monospace';
    ctx.fillText(`RESERVED: ${reserved}   ·   VISITOR ZONE OPEN   ·   ANPR + GATE SYNC`, canvas.width / 2, 344);

    texture.needsUpdate = true;
  }, [canvas, texture, total, occupied, available, reserved]);

  return (
    <group position={[0, 6.25, 1.55]}>
      {/* Housing bezel */}
      <mesh castShadow>
        <boxGeometry args={[7.4, 2.85, 0.36]} />
        <meshStandardMaterial color="#121A18" roughness={0.4} metalness={0.65} />
      </mesh>
      {/* Front LED screen */}
      <mesh position={[0, 0, 0.19]}>
        <planeGeometry args={[7.05, 2.55]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      {/* Rear LED screen (visible from inside society) */}
      <mesh position={[0, 0, -0.19]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[7.05, 2.55]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
};

// Canopy Brand Signage Canvas
const BrandSign: React.FC = () => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 180;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#202321';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#E9A23B';
      ctx.font = 'bold 74px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('SMARTSOCIETY 360', c.width / 2, 94);
      ctx.fillStyle = '#F5F1E9';
      ctx.font = '500 28px Arial, sans-serif';
      ctx.fillText('INTELLIGENT RESIDENTIAL GATE', c.width / 2, 144);
    }
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  return (
    <mesh position={[0, 4.45, 2.28]}>
      <planeGeometry args={[10.5, 1.4]} />
      <meshStandardMaterial map={tex} roughness={0.45} metalness={0.2} />
    </mesh>
  );
};

export const SmartGate: React.FC = () => {
  const { gateState, vehicleProgress, activeVehicle, parkingStats, lighting, sceneIndex, hardware } = useSociety();
  const nightGlow = lighting !== 'day';

  const barrierRef = useRef<THREE.Group>(null);
  const leftGateRef = useRef<THREE.Mesh>(null);
  const rightGateRef = useRef<THREE.Mesh>(null);
  const vehicleRef = useRef<THREE.Group>(null);
  const scanConeRef = useRef<THREE.Mesh>(null);
  const guardArmRef = useRef<THREE.Mesh>(null);

  const curBarrierAngle = useRef(0);
  const curSlideOffset = useRef(0);
  const curVehicleZ = useRef(13);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const isGateOpen = gateState === 'opening' || gateState === 'open';

    // Boom barrier angle: 0 = horizontal closed, 1.42 rad = upright open
    const targetBarrier = isGateOpen ? 1.42 : 0;
    curBarrierAngle.current = THREE.MathUtils.lerp(curBarrierAngle.current, targetBarrier, dt * 3.8);
    if (barrierRef.current) {
      barrierRef.current.rotation.z = curBarrierAngle.current;
    }

    // Sliding main gate dual panels
    const targetSlide = isGateOpen ? 3.2 : 0;
    curSlideOffset.current = THREE.MathUtils.lerp(curSlideOffset.current, targetSlide, dt * 2.5);
    if (leftGateRef.current) leftGateRef.current.position.x = -2.1 - curSlideOffset.current;
    if (rightGateRef.current) rightGateRef.current.position.x = 2.1 + curSlideOffset.current;

    // Hero approaching vehicle (travels from Z=+15 outside -> Z=+5 at barrier -> Z=-12 inside)
    // Remember SmartGate group is placed at [0, 0, 17]
    const targetZ = 14.5 - vehicleProgress * 26.5;
    curVehicleZ.current = THREE.MathUtils.lerp(curVehicleZ.current, targetZ, dt * 2.1);
    if (vehicleRef.current) {
      // Shift X slightly for visitor/delivery lane
      const targetX = activeVehicle.type === 'Pre-Approved' ? -2.3 : 2.3;
      vehicleRef.current.position.x = THREE.MathUtils.lerp(vehicleRef.current.position.x, targetX, dt * 3.0);
      vehicleRef.current.position.z = curVehicleZ.current;
      // Vehicle faces -Z (into society)
      vehicleRef.current.rotation.y = Math.PI;
    }

    // ANPR scan cone pulse
    if (scanConeRef.current) {
      const scanning = activeVehicle.anprStatus === 'scanning';
      scanConeRef.current.visible = scanning || sceneIndex === 1 || sceneIndex === 3 || sceneIndex === 9;
      const mat = scanConeRef.current.material as THREE.MeshBasicMaterial;
      if (scanning) {
        mat.color.set('#E9A23B');
        mat.opacity = 0.25 + Math.sin(state.clock.elapsedTime * 10) * 0.14;
      } else if (activeVehicle.anprStatus === 'matched') {
        mat.color.set('#6DD09C');
        mat.opacity = 0.14;
      } else if (activeVehicle.anprStatus === 'unknown') {
        mat.color.set('#E65D42');
        mat.opacity = 0.2;
      } else {
        mat.color.set('#737A76');
        mat.opacity = 0.06;
      }
    }

    // Security guard subtle wave/idle motion
    if (guardArmRef.current) {
      const base = isGateOpen ? -0.9 : 0.2;
      guardArmRef.current.rotation.z =
        base + Math.sin(state.clock.elapsedTime * (isGateOpen ? 4 : 1.5)) * (isGateOpen ? 0.18 : 0.04);
    }
  });

  return (
    <group position={[0, 0, 17]}>
      {/* Approach Driveway Apron */}
      <mesh position={[0, 0.03, 5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12.6, 26]} />
        <meshStandardMaterial color="#1E2422" roughness={0.85} />
      </mesh>

      {/* Lane Divider Strip (separates Entry & Visitor Lanes) */}
      <mesh position={[0, 0.06, 2.2]} receiveShadow>
        <boxGeometry args={[0.38, 0.08, 12]} />
        <meshStandardMaterial color="#E9A23B" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Left & Right Sculptural Architectural Pillars */}
      <mesh position={[-7.2, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 5.0, 2.8]} />
        <meshStandardMaterial color="#F5F1E9" roughness={0.75} />
      </mesh>
      <mesh position={[7.2, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 5.0, 2.8]} />
        <meshStandardMaterial color="#F5F1E9" roughness={0.75} />
      </mesh>
      {/* Terracotta accent ribs on pillars */}
      <mesh position={[-6.32, 2.5, 0.8]} castShadow>
        <boxGeometry args={[0.18, 4.8, 0.9]} />
        <meshStandardMaterial color="#E65D42" roughness={0.65} />
      </mesh>
      <mesh position={[6.32, 2.5, 0.8]} castShadow>
        <boxGeometry args={[0.18, 4.8, 0.9]} />
        <meshStandardMaterial color="#E65D42" roughness={0.65} />
      </mesh>

      {/* Grand Cantilever Gate Canopy */}
      <mesh position={[0, 4.55, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[18.2, 1.3, 4.1]} />
        <meshStandardMaterial color="#202321" roughness={0.42} metalness={0.32} />
      </mesh>
      {/* Warm terracotta soffit under canopy */}
      <mesh position={[0, 3.88, 0.2]}>
        <boxGeometry args={[17.4, 0.08, 3.6]} />
        <meshStandardMaterial color="#E65D42" roughness={0.6} />
      </mesh>
      {/* Gold fascia trim */}
      <mesh position={[0, 5.22, 2.26]}>
        <boxGeometry args={[18.2, 0.1, 0.08]} />
        <meshStandardMaterial color="#E9A23B" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Downlights under canopy */}
      {[-4.2, -1.8, 1.8, 4.2].map((x, idx) => (
        <mesh key={idx} position={[x, 3.84, 0.2]}>
          <boxGeometry args={[0.6, 0.04, 0.6]} />
          <meshStandardMaterial
            color="#FFF3D6"
            emissive="#FFE19D"
            emissiveIntensity={nightGlow ? 2.8 : 0.6}
          />
        </mesh>
      ))}

      <BrandSign />

      {/* LIVE SMART PARKING LED DISPLAY BOARD */}
      <LedParkingBoard
        total={parkingStats.total}
        occupied={parkingStats.occupied}
        available={parkingStats.vacantAvailable}
        reserved={parkingStats.reserved}
      />

      {/* Security Cabin (left side of entrance) */}
      <group position={[-8.8, 0, 1.4]}>
        {/* Cabin base */}
        <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 2.7, 3.2]} />
          <meshStandardMaterial color="#252927" roughness={0.55} />
        </mesh>
        {/* Cabin roof overhang */}
        <mesh position={[0, 2.82, 0]} castShadow>
          <boxGeometry args={[3.8, 0.24, 3.8]} />
          <meshStandardMaterial color="#202321" roughness={0.4} metalness={0.35} />
        </mesh>
        {/* Cabin warm glass window facing lane */}
        <mesh position={[1.62, 1.6, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[2.3, 1.35]} />
          <meshStandardMaterial
            color="#474D4A"
            emissive={nightGlow ? '#E9A23B' : '#737A76'}
            emissiveIntensity={nightGlow ? 0.55 : 0.15}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        {/* Front glass window */}
        <mesh position={[0, 1.6, 1.62]}>
          <planeGeometry args={[2.3, 1.35]} />
          <meshStandardMaterial
            color="#474D4A"
            emissive={nightGlow ? '#E9A23B' : '#737A76'}
            emissiveIntensity={nightGlow ? 0.5 : 0.12}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        {/* Warm interior monitor glow */}
        <mesh position={[0.7, 1.35, 0.2]}>
          <boxGeometry args={[0.12, 0.45, 0.72]} />
          <meshStandardMaterial color="#6DD09C" emissive="#3FA67A" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Stylized Security Guard standing beside cabin */}
      <group position={[-5.45, 0, 2.2]}>
        {/* Legs */}
        <mesh position={[-0.14, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.09, 0.9, 10]} />
          <meshStandardMaterial color="#172320" roughness={0.8} />
        </mesh>
        <mesh position={[0.14, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.09, 0.9, 10]} />
          <meshStandardMaterial color="#172320" roughness={0.8} />
        </mesh>
        {/* Uniform Torso */}
        <mesh position={[0, 1.18, 0]} castShadow>
          <boxGeometry args={[0.48, 0.62, 0.26]} />
          <meshStandardMaterial color="#353A37" roughness={0.7} />
        </mesh>
        {/* Gold badge strip */}
        <mesh position={[0.12, 1.28, 0.14]}>
          <boxGeometry args={[0.1, 0.08, 0.02]} />
          <meshStandardMaterial color="#E9A23B" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.66, 0]} castShadow>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#C69573" roughness={0.6} />
        </mesh>
        {/* Guard Cap */}
        <mesh position={[0, 1.79, 0.02]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 14]} />
          <meshStandardMaterial color="#202321" roughness={0.6} />
        </mesh>
        {/* Animated salute/signal arm */}
        <mesh ref={guardArmRef} position={[0.31, 1.32, 0.06]} castShadow>
          <boxGeometry args={[0.12, 0.48, 0.12]} />
          <meshStandardMaterial color="#353A37" roughness={0.7} />
        </mesh>
      </group>

      {/* Boom Barrier Pedestal & Animated Arm */}
      <group position={[-4.55, 0, 2.0]}>
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[0.52, 1.16, 0.52]} />
          <meshStandardMaterial color="#E65D42" roughness={0.45} metalness={0.3} />
        </mesh>
        {/* LED Status Indicator on pedestal */}
        <mesh position={[0, 1.22, 0]}>
          <sphereGeometry args={[0.12, 14, 14]} />
          <meshStandardMaterial
            color={gateState === 'open' || gateState === 'opening' ? '#6DD09C' : '#E05B45'}
            emissive={gateState === 'open' || gateState === 'opening' ? '#3FA67A' : '#C84B31'}
            emissiveIntensity={2.0}
          />
        </mesh>
        {/* Pivot Group */}
        <group ref={barrierRef} position={[0, 0.96, 0.24]}>
          {/* Boom arm spanning across lanes */}
          <mesh position={[4.5, 0, 0]} castShadow>
            <boxGeometry args={[9.0, 0.12, 0.1]} />
            <meshStandardMaterial color="#F5F1E9" roughness={0.4} />
          </mesh>
          {/* Hazard stripes */}
          {[1.1, 2.5, 3.9, 5.3, 6.7, 8.1].map((sx, idx) => (
            <mesh key={idx} position={[sx, 0, 0.055]}>
              <boxGeometry args={[0.68, 0.11, 0.015]} />
              <meshStandardMaterial color="#E65D42" roughness={0.5} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Sliding Main Gate Dual Panels (behind boom barrier) */}
      <group position={[0, 0, -0.4]}>
        <mesh ref={leftGateRef} position={[-2.1, 1.05, 0]} castShadow>
          <boxGeometry args={[4.1, 2.1, 0.14]} />
          <meshStandardMaterial color="#252927" roughness={0.5} metalness={0.55} />
        </mesh>
        <mesh ref={rightGateRef} position={[2.1, 1.05, 0]} castShadow>
          <boxGeometry args={[4.1, 2.1, 0.14]} />
          <meshStandardMaterial color="#252927" roughness={0.5} metalness={0.55} />
        </mesh>
        {/* Floor track */}
        <mesh position={[0, 0.045, 0]}>
          <boxGeometry args={[12.5, 0.04, 0.24]} />
          <meshStandardMaterial color="#E9A23B" roughness={0.4} metalness={0.7} />
        </mesh>
      </group>

      {/* ANPR Camera Gantry Pole & Scan Cone */}
      <group position={[4.9, 0, 3.8]}>
        <mesh position={[0, 1.85, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.14, 3.7, 12]} />
          <meshStandardMaterial color="#1B2623" roughness={0.4} metalness={0.6} />
        </mesh>
        {/* Camera Head angled at approach lane */}
        <mesh position={[-0.25, 3.55, 0.25]} rotation={[0.35, -0.65, 0]} castShadow>
          <boxGeometry args={[0.28, 0.22, 0.56]} />
          <meshStandardMaterial color="#202321" roughness={0.35} metalness={0.65} />
        </mesh>
        {/* Lens indicator LED */}
        <mesh position={[-0.4, 3.46, 0.48]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial
            color={activeVehicle.anprStatus === 'matched' ? '#6DD09C' : activeVehicle.anprStatus === 'unknown' ? '#E65D42' : '#E9A23B'}
            emissive={activeVehicle.anprStatus === 'matched' ? '#6DD09C' : activeVehicle.anprStatus === 'unknown' ? '#E65D42' : '#E9A23B'}
            emissiveIntensity={2.0}
          />
        </mesh>
        {/* Animated ANPR scan cone */}
        <mesh ref={scanConeRef} position={[-2.6, 1.9, 2.0]} rotation={[0.68, 0, -0.68]}>
          <coneGeometry args={[2.1, 6.2, 20, 1, true]} />
          <meshBasicMaterial color="#E9A23B" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>

      {/* Hero Interactive Visitor Vehicle */}
      <group ref={vehicleRef} position={[-2.3, 0, 10]}>
        <RealisticVehicle
          style={activeVehicle.vehicleStyle}
          color={activeVehicle.color}
          plateText={activeVehicle.plate}
          nightGlow={nightGlow}
        />
      </group>

      {/* Warm Entry Bollard Lamps */}
      {[-5.6, 5.6].map((bx) =>
        [4.8, 8.6, 12.4].map((bz) => (
          <group key={`${bx}-${bz}`} position={[bx, 0, bz]}>
            <mesh position={[0, 0.52, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.12, 1.04, 10]} />
              <meshStandardMaterial color="#18221F" roughness={0.5} metalness={0.5} />
            </mesh>
            <mesh position={[0, 1.02, 0]}>
              <cylinderGeometry args={[0.09, 0.09, 0.22, 10]} />
              <meshStandardMaterial
                color="#FFEAC2"
                emissive="#FFCF7C"
                emissiveIntensity={nightGlow ? 2.4 : 0.4}
              />
            </mesh>
          </group>
        ))
      )}

      {/* ENTRY RFID Reader Pedestal (with Live Status LED) */}
      <group position={[-4.55, 0, 5.2]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.34, 1.8, 0.24]} />
          <meshStandardMaterial color="#202321" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0.18, 1.38, 0]}>
          <boxGeometry args={[0.05, 0.45, 0.18]} />
          <meshStandardMaterial
            color={hardware.entryRfid === 'online' ? '#3FA67A' : '#E65D42'}
            emissive={hardware.entryRfid === 'online' ? '#3FA67A' : '#E65D42'}
            emissiveIntensity={1.9}
          />
        </mesh>
      </group>

      {/* EXIT RFID Reader Pedestal (with Live Status LED) */}
      <group position={[4.55, 0, -2.4]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.34, 1.8, 0.24]} />
          <meshStandardMaterial color="#202321" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[-0.18, 1.38, 0]}>
          <boxGeometry args={[0.05, 0.45, 0.18]} />
          <meshStandardMaterial
            color={hardware.exitRfid === 'online' ? '#3FA67A' : '#E65D42'}
            emissive={hardware.exitRfid === 'online' ? '#3FA67A' : '#E65D42'}
            emissiveIntensity={1.9}
          />
        </mesh>
      </group>

      {/* CCTV Dome Camera mounted under gate canopy */}
      <group position={[-5.4, 3.72, 1.8]}>
        <mesh>
          <cylinderGeometry args={[0.16, 0.16, 0.18, 14]} />
          <meshStandardMaterial color="#202321" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <sphereGeometry args={[0.13, 14, 12]} />
          <meshStandardMaterial
            color={hardware.cctv === 'online' ? '#3FA67A' : '#E65D42'}
            emissive={hardware.cctv === 'online' ? '#3FA67A' : '#E65D42'}
            emissiveIntensity={1.1}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </group>
    </group>
  );
};
