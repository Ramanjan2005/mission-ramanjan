import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

const CockpitWorld: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const planetRef = useRef<THREE.Mesh | null>(null);
  const shipRef = useRef<THREE.Group | null>(null);
  const camTarget = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(({ camera, pointer, clock }, delta) => {
    if (!reducedMotion) {
      if (planetRef.current) {
        planetRef.current.rotation.y += delta * 0.06;
      }
      if (shipRef.current) {
        shipRef.current.position.y =
          1.2 + Math.sin(clock.getElapsedTime() * 0.6) * 0.1;
      }
      camTarget.current.set(pointer.x * 0.45, 0.2 + pointer.y * 0.2, 0);
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        pointer.x * 0.4,
        0.04
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        0.3 + pointer.y * 0.2,
        0.04
      );
      camera.lookAt(camTarget.current);
    }
  });

  return (
    <>
      <color attach="background" args={['#080304']} />
      <fog attach="fog" args={['#080304', 12, 42]} />

      <ambientLight intensity={0.45} color="#ff8b70" />
      <directionalLight position={[8, 6, 4]} intensity={1.7} color="#ff8b70" />
      <pointLight position={[-4, -2, 3]} intensity={1.6} color="#ff5148" />

      <Stars
        radius={45}
        depth={35}
        count={2200}
        factor={3.2}
        saturation={0.25}
        fade
        speed={reducedMotion ? 0 : 0.35}
      />

      <Sparkles
        count={85}
        scale={[14, 8, 12]}
        size={2.5}
        speed={reducedMotion ? 0 : 0.35}
        color="#FF5148"
        opacity={0.75}
      />

      {/* Crimson-lit Exoplanet */}
      <group position={[2.8, 0.3, -9.5]}>
        <mesh ref={planetRef}>
          <sphereGeometry args={[3.2, 48, 48]} />
          <meshStandardMaterial
            color="#570B12"
            emissive="#240609"
            emissiveIntensity={0.85}
            roughness={0.55}
            metalness={0.2}
          />
        </mesh>
        <mesh scale={[1.06, 1.06, 1.06]}>
          <sphereGeometry args={[3.2, 36, 36]} />
          <meshBasicMaterial
            color="#FF5148"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, -0.2, 0]}>
          <ringGeometry args={[4.0, 5.3, 64]} />
          <meshBasicMaterial
            color="#FF8B70"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Expedition Vessel */}
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.16}
      >
        <group ref={shipRef} position={[2.2, 1.2, -5.8]} rotation={[0.14, -0.5, 0.06]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.24, 2.4, 20]} />
            <meshStandardMaterial color="#b09496" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[-1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.18, 0.52, 16]} />
            <meshStandardMaterial color="#e6cecf" metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[0.15, 0, 0]}>
            <boxGeometry args={[0.85, 0.03, 1.8]} />
            <meshStandardMaterial
              color="#570B12"
              emissive="#941522"
              emissiveIntensity={0.6}
              metalness={0.5}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[1.28, 0, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshBasicMaterial color="#FF5148" />
          </mesh>
        </group>
      </Float>
    </>
  );
};

export const SpaceshipCockpit3D: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  return (
    <Canvas
      camera={{ position: [0, 0.3, 4.6], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <CockpitWorld reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default SpaceshipCockpit3D;
