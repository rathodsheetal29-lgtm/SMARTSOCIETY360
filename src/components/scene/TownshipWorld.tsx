import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useSociety } from '../../store/societyStore';
import { SCENES } from '../../data/scenesData';
import { TownshipBuildings } from './TownshipBuildings';
import { SmartGate } from './SmartGate';
import { ParkingDeck } from './ParkingDeck';
import { RealisticVehicle } from './Vehicles';
import { DeliveryPartner } from './DeliveryPartner';
import { HardwareVehicle } from './HardwareVehicle';

// Ambient smoothly moving society vehicles on the internal loop (Opening & Finale alive feel!)
const AmbientTraffic: React.FC<{ nightGlow: boolean }> = ({ nightGlow }) => {
  const car1Ref = useRef<THREE.Group>(null);
  const car2Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (car1Ref.current) {
      const p = ((t * 0.09) % 1) * 44 - 16;
      car1Ref.current.position.set(p, 0.03, 11.2);
      car1Ref.current.rotation.y = Math.PI / 2;
    }
    if (car2Ref.current) {
      const p = 24 - (((t * 0.07 + 0.5) % 1) * 42);
      car2Ref.current.position.set(p, 0.03, 10.1);
      car2Ref.current.rotation.y = -Math.PI / 2;
    }
  });

  return (
    <>
      <group ref={car1Ref}>
        <RealisticVehicle style="sedan" color="#E9A23B" nightGlow={nightGlow} scale={0.86} />
      </group>
      <group ref={car2Ref}>
        <RealisticVehicle style="suv" color="#E8E3D9" nightGlow={nightGlow} scale={0.82} />
      </group>
    </>
  );
};

// Smooth Cinematic Camera Rig with full OrbitControls override when user drags
const CameraRig: React.FC = () => {
  const { sceneIndex, delivery } = useSociety();
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isTransitioning = useRef(true);
  const targetPos = useRef(new THREE.Vector3(...SCENES[0].cameraPos));
  const targetLook = useRef(new THREE.Vector3(...SCENES[0].cameraTarget));

  useEffect(() => {
    const cfg = SCENES[sceneIndex];
    targetPos.current.set(...cfg.cameraPos);
    targetLook.current.set(...cfg.cameraTarget);
    isTransitioning.current = true;
  }, [sceneIndex]);

  // Smooth cinematic camera choreography for the Food Delivery Demo
  useEffect(() => {
    if (sceneIndex !== 2) return;
    if (delivery.status === 'arrived') {
      targetPos.current.set(7.8, 4.2, 29.0);
      targetLook.current.set(1.6, 1.8, 20.5);
    } else if (delivery.status === 'awaiting') {
      targetPos.current.set(-6.5, 4.8, 27.5);
      targetLook.current.set(-1.5, 2.0, 19.2);
    } else if (delivery.status === 'approved') {
      targetPos.current.set(5.5, 7.6, 21.5);
      targetLook.current.set(-1.0, 1.8, 9.0);
    } else if (delivery.status === 'completed') {
      targetPos.current.set(2.0, 11.5, 7.5);
      targetLook.current.set(-8.5, 2.2, -7.5);
    } else if (delivery.status === 'rejected') {
      targetPos.current.set(6.5, 4.6, 28.5);
      targetLook.current.set(0.8, 2.0, 19.8);
    }
    isTransitioning.current = true;
  }, [sceneIndex, delivery.status]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Subtle aerial breathing drift on Opening (0) and Finale (16)
    if ((sceneIndex === 0 || sceneIndex === 16) && !isTransitioning.current) {
      const drift = Math.sin(state.clock.elapsedTime * 0.18) * 3.5;
      const basePos = SCENES[sceneIndex].cameraPos;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, basePos[0] + drift, dt * 0.6);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, basePos[1] + Math.cos(state.clock.elapsedTime * 0.14) * 1.2, dt * 0.6);
    }

    if (isTransitioning.current) {
      camera.position.lerp(targetPos.current, dt * 2.2);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetLook.current, dt * 2.4);
        controlsRef.current.update();
      }
      if (camera.position.distanceTo(targetPos.current) < 0.25) {
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      maxPolarAngle={Math.PI / 2 - 0.06}
      minDistance={8}
      maxDistance={85}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
};

const LightingEnvironment: React.FC = () => {
  const { lighting } = useSociety();
  const cfg =
    lighting === 'day'
      ? {
          bg: '#D9D6CF',
          fog: '#D9D6CF',
          hemiSky: '#FFFFFF',
          hemiGround: '#3A3E3B',
          hemiInt: 1.05,
          sunColor: '#FFF6E8',
          sunInt: 2.25,
          sunPos: [36, 48, 28] as [number, number, number],
          ambInt: 0.45,
        }
      : lighting === 'dusk'
      ? {
          bg: '#342B27',
          fog: '#45342C',
          hemiSky: '#E9A23B',
          hemiGround: '#202321',
          hemiInt: 0.65,
          sunColor: '#E65D42',
          sunInt: 1.7,
          sunPos: [-32, 16, 22] as [number, number, number],
          ambInt: 0.28,
        }
      : {
          bg: '#131514',
          fog: '#1A1D1B',
          hemiSky: '#3A3E3B',
          hemiGround: '#0F1110',
          hemiInt: 0.48,
          sunColor: '#E5DFD3',
          sunInt: 0.72,
          sunPos: [-22, 34, 24] as [number, number, number],
          ambInt: 0.22,
        };

  return (
    <>
      <color attach="background" args={[cfg.bg]} />
      <fog attach="fog" args={[cfg.fog, 52, 130]} />
      <ambientLight intensity={cfg.ambInt} />
      <hemisphereLight args={[cfg.hemiSky, cfg.hemiGround, cfg.hemiInt]} />
      <directionalLight
        position={cfg.sunPos}
        intensity={cfg.sunInt}
        color={cfg.sunColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-44}
        shadow-camera-right={44}
        shadow-camera-top={44}
        shadow-camera-bottom={-44}
        shadow-camera-near={5}
        shadow-camera-far={120}
        shadow-bias={-0.0005}
      />
      {/* Warm architectural rim light on entrance */}
      <pointLight
        position={[0, 7.5, 22]}
        color="#FFE0A3"
        intensity={lighting === 'day' ? 12 : 45}
        distance={26}
        decay={2}
      />
    </>
  );
};

export const TownshipWorld: React.FC = () => {
  const { lighting } = useSociety();
  const nightGlow = lighting !== 'day';

  return (
    <div className="fixed inset-0 z-0 w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: SCENES[0].cameraPos, fov: 40, near: 0.5, far: 220 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.04 }}
      >
        <LightingEnvironment />
        <TownshipBuildings />
        <SmartGate />
        <DeliveryPartner />
        <HardwareVehicle />
        <ParkingDeck />
        <AmbientTraffic nightGlow={nightGlow} />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.28} scale={90} blur={2.4} far={24} />
        <CameraRig />
      </Canvas>
    </div>
  );
};
