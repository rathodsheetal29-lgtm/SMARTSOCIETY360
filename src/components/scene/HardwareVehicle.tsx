import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSociety } from '../../store/societyStore';
import { RealisticVehicle } from './Vehicles';

// Animated 3D Vehicle for the Smart Vehicle & Parking Hardware Demo (Car or Motorcycle)
export const HardwareVehicle: React.FC = () => {
  const { hwDemo, sceneIndex, lighting } = useSociety();
  const ref = useRef<THREE.Group>(null);
  const curPos = useRef(new THREE.Vector3(-2.3, 0, 27));
  const nightGlow = lighting !== 'day';

  const visible = sceneIndex === 3 && hwDemo.mode !== 'idle';

  useFrame((_, delta) => {
    if (!ref.current || !visible) return;
    const dt = Math.min(delta, 0.05);

    let tx = hwDemo.vehicleType === 'car' ? -2.2 : 2.1;
    let tz = 22.8; // Stopped at gate RFID/ANPR zone

    if (hwDemo.stage === 'approaching') {
      tz = 24.5;
    } else if (hwDemo.stage === 'scanning' || hwDemo.stage === 'manual-required' || hwDemo.stage === 'denied') {
      tz = 22.2;
    } else if (hwDemo.stage === 'verified') {
      tz = 20.5;
    } else if (hwDemo.stage === 'entering') {
      tx = 4.0;
      tz = 10.5;
    } else if (hwDemo.stage === 'parking' || hwDemo.stage === 'parked') {
      tx = hwDemo.vehicleType === 'car' ? 14.5 : 14.5;
      tz = hwDemo.vehicleType === 'car' ? -10.5 : 2.5;
    } else if (hwDemo.stage === 'exiting') {
      tx = 2.2;
      tz = 13.5;
    } else if (hwDemo.stage === 'exited') {
      tx = 2.2;
      tz = 28.5;
    }

    curPos.current.x = THREE.MathUtils.lerp(curPos.current.x, tx, dt * 1.45);
    curPos.current.z = THREE.MathUtils.lerp(curPos.current.z, tz, dt * 1.35);
    ref.current.position.copy(curPos.current);

    const dx = tx - curPos.current.x;
    const dz = tz - curPos.current.z;
    if (Math.hypot(dx, dz) > 0.35) {
      ref.current.rotation.y = THREE.MathUtils.lerp(
        ref.current.rotation.y,
        Math.atan2(dx, dz),
        dt * 3.5
      );
    } else {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, Math.PI, dt * 2.5);
    }
  });

  if (!visible) return null;

  return (
    <group ref={ref} position={[-2.2, 0, 26]}>
      {hwDemo.vehicleType === 'car' ? (
        <RealisticVehicle
          style="sedan"
          color={hwDemo.mode === 'unauthorized' ? '#737A76' : '#E65D42'}
          plateText={hwDemo.plate}
          nightGlow={nightGlow}
        />
      ) : (
        /* Realistic 3D Motorcycle */
        <group>
          <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.0, 2.2]} />
            <meshBasicMaterial color="#0A0B0A" transparent opacity={0.45} depthWrite={false} />
          </mesh>
          {[-0.65, 0.65].map((wz, i) => (
            <mesh key={i} position={[0, 0.3, wz]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.14, 16]} />
              <meshStandardMaterial color="#1A1D1B" roughness={0.85} />
            </mesh>
          ))}
          <mesh position={[0, 0.66, 0]} castShadow>
            <boxGeometry args={[0.38, 0.34, 1.35]} />
            <meshStandardMaterial color="#E9A23B" roughness={0.35} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.94, 0.42]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.72, 10]} />
            <meshStandardMaterial color="#202321" metalness={0.7} />
          </mesh>
          {/* Rider silhouette */}
          <mesh position={[0, 1.18, -0.1]} castShadow>
            <boxGeometry args={[0.42, 0.56, 0.28]} />
            <meshStandardMaterial color="#202321" roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.6, -0.02]} castShadow>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#F5F1E9" roughness={0.3} />
          </mesh>
        </group>
      )}
    </group>
  );
};
