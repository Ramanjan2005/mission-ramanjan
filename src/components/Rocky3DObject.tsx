import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import rockyCutout from '../assets/rocky-transparent.png';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

interface RockyMeshProps {
  excited: boolean;
  reducedMotion: boolean;
  onPoke: () => void;
}

const RockySculptedMesh: React.FC<RockyMeshProps> = ({
  excited,
  reducedMotion,
  onPoke,
}) => {
  const rootRef = useRef<THREE.Group | null>(null);
  const leftArmRef = useRef<THREE.Group | null>(null);
  const rightArmRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);

  const stoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8f6f54',
        roughness: 0.92,
        metalness: 0.06,
        flatShading: true,
      }),
    []
  );

  const darkStoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5a4332',
        roughness: 0.95,
        metalness: 0.08,
        flatShading: true,
      }),
    []
  );

  const tealMineralMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5a9c8b',
        roughness: 0.78,
        metalness: 0.15,
        flatShading: true,
      }),
    []
  );

  const cuffMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#342c2a',
        roughness: 0.55,
        metalness: 0.5,
      }),
    []
  );

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (reducedMotion) return;

    if (rootRef.current) {
      const targetRotY = hovered ? pointer.x * 0.45 : Math.sin(t * 0.65) * 0.22;
      const targetRotX = hovered ? -pointer.y * 0.2 : Math.sin(t * 0.5) * 0.06;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.07
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.07
      );
    }

    const waveSpeed = excited ? 8.5 : 2.1;
    const waveAmp = excited ? 0.34 : 0.09;

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.28 + Math.sin(t * waveSpeed) * waveAmp;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z =
        -0.28 - Math.sin(t * waveSpeed + 0.7) * waveAmp;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.15}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group
        ref={rootRef}
        onClick={(e) => {
          e.stopPropagation();
          onPoke();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        scale={hovered || excited ? 1.07 : 1}
      >
        {/* Central Faceted Pentagonal Carapace */}
        <mesh material={stoneMat} scale={[1.0, 0.92, 0.85]}>
          <dodecahedronGeometry args={[0.72, 1]} />
        </mesh>
        {/* Lower Rocky Belly Plate */}
        <mesh position={[0, -0.38, 0.04]} material={darkStoneMat} scale={[0.9, 0.65, 0.8]}>
          <dodecahedronGeometry args={[0.52, 0]} />
        </mesh>
        {/* Subtle Teal Mineral Accents */}
        <mesh position={[-0.36, -0.1, 0.32]} material={tealMineralMat} rotation={[0.4, 0.2, 0.5]}>
          <dodecahedronGeometry args={[0.16, 0]} />
        </mesh>
        <mesh position={[0.42, 0.12, 0.24]} material={tealMineralMat} rotation={[0.2, -0.4, 0.1]}>
          <dodecahedronGeometry args={[0.14, 0]} />
        </mesh>
        {/* Acoustic Speaker-Vent Pores on Front Face */}
        {[
          [-0.22, 0.08, 0.62],
          [-0.14, 0.02, 0.64],
          [-0.26, -0.02, 0.6],
          [0.2, 0.08, 0.62],
          [0.14, 0.02, 0.64],
          [0.25, -0.02, 0.6],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color="#1f120e" />
          </mesh>
        ))}

        {/* Raised Left Arm (Greeting Pose) */}
        <group ref={leftArmRef} position={[-0.58, 0.28, 0.06]} rotation={[0, 0, 0.28]}>
          <mesh position={[-0.36, 0.12, 0]} rotation={[0, 0, 1.25]} material={stoneMat}>
            <cylinderGeometry args={[0.13, 0.17, 0.78, 7]} />
          </mesh>
          <mesh position={[-0.64, 0.62, 0.05]} rotation={[0.15, 0, 0.18]} material={stoneMat}>
            <cylinderGeometry args={[0.11, 0.14, 0.74, 7]} />
          </mesh>
          {/* 3-Claw Hand */}
          <group position={[-0.7, 1.04, 0.08]}>
            <mesh position={[-0.08, 0.14, 0]} rotation={[0, 0, 0.35]} material={darkStoneMat}>
              <coneGeometry args={[0.06, 0.26, 5]} />
            </mesh>
            <mesh position={[0.08, 0.14, 0]} rotation={[0, 0, -0.35]} material={darkStoneMat}>
              <coneGeometry args={[0.06, 0.26, 5]} />
            </mesh>
            <mesh position={[0, 0.12, 0.08]} rotation={[0.35, 0, 0]} material={darkStoneMat}>
              <coneGeometry args={[0.055, 0.22, 5]} />
            </mesh>
          </group>
        </group>

        {/* Raised Right Arm (Greeting Pose) */}
        <group ref={rightArmRef} position={[0.58, 0.28, 0.06]} rotation={[0, 0, -0.28]}>
          <mesh position={[0.36, 0.12, 0]} rotation={[0, 0, -1.25]} material={stoneMat}>
            <cylinderGeometry args={[0.13, 0.17, 0.78, 7]} />
          </mesh>
          <mesh position={[0.64, 0.62, 0.05]} rotation={[0.15, 0, -0.18]} material={stoneMat}>
            <cylinderGeometry args={[0.11, 0.14, 0.74, 7]} />
          </mesh>
          {/* 3-Claw Hand */}
          <group position={[0.7, 1.04, 0.08]}>
            <mesh position={[-0.08, 0.14, 0]} rotation={[0, 0, 0.35]} material={darkStoneMat}>
              <coneGeometry args={[0.06, 0.26, 5]} />
            </mesh>
            <mesh position={[0.08, 0.14, 0]} rotation={[0, 0, -0.35]} material={darkStoneMat}>
              <coneGeometry args={[0.06, 0.26, 5]} />
            </mesh>
            <mesh position={[0, 0.12, 0.08]} rotation={[0.35, 0, 0]} material={darkStoneMat}>
              <coneGeometry args={[0.055, 0.22, 5]} />
            </mesh>
          </group>
        </group>

        {/* Front-Left Leg with Metallic Band */}
        <group position={[-0.56, -0.3, 0.18]}>
          <mesh position={[-0.36, -0.22, 0.06]} rotation={[0.15, 0, -0.82]} material={stoneMat}>
            <cylinderGeometry args={[0.15, 0.19, 0.78, 7]} />
          </mesh>
          {/* Metallic Band */}
          <mesh position={[-0.36, -0.22, 0.06]} rotation={[0.15, 0, -0.82]} material={cuffMat}>
            <cylinderGeometry args={[0.185, 0.185, 0.18, 12]} />
          </mesh>
          <mesh position={[-0.64, -0.78, 0.12]} rotation={[0.05, 0, 0.12]} material={stoneMat}>
            <cylinderGeometry args={[0.14, 0.11, 0.74, 7]} />
          </mesh>
        </group>

        {/* Center-Back Support Leg */}
        <group position={[-0.12, -0.45, -0.36]}>
          <mesh position={[-0.18, -0.32, -0.08]} rotation={[-0.25, 0, -0.28]} material={darkStoneMat}>
            <cylinderGeometry args={[0.14, 0.17, 0.84, 7]} />
          </mesh>
          <mesh position={[-0.26, -0.82, -0.14]} rotation={[0.1, 0, 0.08]} material={darkStoneMat}>
            <cylinderGeometry args={[0.12, 0.1, 0.62, 7]} />
          </mesh>
        </group>

        {/* Front-Right Leg */}
        <group position={[0.56, -0.3, 0.16]}>
          <mesh position={[0.34, -0.22, 0.06]} rotation={[0.15, 0, 0.85]} material={stoneMat}>
            <cylinderGeometry args={[0.15, 0.19, 0.78, 7]} />
          </mesh>
          <mesh position={[0.62, -0.78, 0.1]} rotation={[0.05, 0, -0.14]} material={stoneMat}>
            <cylinderGeometry args={[0.14, 0.1, 0.74, 7]} />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

interface Rocky3DObjectProps {
  excited?: boolean;
  reducedMotion?: boolean;
  onPoke?: () => void;
  className?: string;
}

/**
 * Interactive 3D Rocky companion viewport with background-free cutout fallback.
 */
export const Rocky3DObject: React.FC<Rocky3DObjectProps> = ({
  excited = false,
  reducedMotion = false,
  onPoke = () => {},
  className = 'h-48 w-full',
}) => {
  const fallback = (
    <div className={`flex items-center justify-center ${className}`}>
      <img
        src={rockyCutout}
        alt="Rocky — Eridian Companion"
        className="max-h-full w-auto object-contain drop-shadow-[0_12px_24px_rgba(8,3,4,0.45)]"
      />
    </div>
  );

  return (
    <div className={className} title="Drag to rotate Rocky in 3D or click to wave!">
      <CanvasErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            camera={{ position: [0, 0.05, 4.35], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.9} color="#fff2ec" />
            <directionalLight position={[3, 4, 4]} intensity={1.7} color="#ffe3d6" />
            <directionalLight position={[-4, 2, -2]} intensity={0.9} color="#FF8B70" />
            <pointLight position={[0, -2, 3]} intensity={0.8} color="#FF5148" />

            <RockySculptedMesh
              excited={excited}
              reducedMotion={reducedMotion}
              onPoke={onPoke}
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.85}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
};

export default Rocky3DObject;
