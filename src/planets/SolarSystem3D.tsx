import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { ProjectMission, SolarCategoryPlanet } from '../data/projects';

export type ExplorerMode = 'categories' | 'projects';

export interface PlanetNode {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  emissive: string;
  hasRings?: boolean;
  orbitRadius: number;
  speed: number;
  size: number;
  initialAngle: number;
}

interface OrbitingPlanetProps {
  planet: PlanetNode;
  isSelected: boolean;
  reducedMotion: boolean;
  onSelect: (id: string, worldPos: THREE.Vector3) => void;
}

const OrbitingPlanet: React.FC<OrbitingPlanetProps> = ({
  planet,
  isSelected,
  reducedMotion,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const angle = planet.initialAngle + t * planet.speed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angle) * planet.orbitRadius;
      groupRef.current.position.z = Math.sin(angle) * planet.orbitRadius;
    }
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.45;
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const pos = new THREE.Vector3();
    if (groupRef.current) {
      groupRef.current.getWorldPosition(pos);
    }
    onSelect(planet.id, pos);
  };

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.orbitRadius - 0.025, planet.orbitRadius + 0.025, 96]} />
        <meshBasicMaterial
          color={isSelected ? '#FF5148' : '#570B12'}
          transparent
          opacity={isSelected ? 0.78 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
          scale={hovered || isSelected ? 1.15 : 1}
        >
          <sphereGeometry args={[planet.size, 36, 36]} />
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.emissive}
            emissiveIntensity={isSelected || hovered ? 0.9 : 0.45}
            roughness={0.45}
            metalness={0.2}
          />
        </mesh>

        {(isSelected || hovered) && (
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.size * 1.35, planet.size * 1.48, 48]} />
            <meshBasicMaterial
              color="#FF8B70"
              transparent
              opacity={0.9}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {planet.hasRings && (
          <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
            <ringGeometry args={[planet.size * 1.35, planet.size * 1.95, 48]} />
            <meshBasicMaterial
              color="#FF8B70"
              transparent
              opacity={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        <Html
          position={[0, planet.size + 0.45, 0]}
          center
          distanceFactor={15}
          zIndexRange={[1, 5]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap rounded border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider backdrop-blur-sm transition ${
              isSelected
                ? 'border-[#FF5148] bg-[#240609]/95 text-white shadow-[0_0_12px_rgba(255,81,72,0.45)]'
                : 'border-[#941522]/60 bg-[#080304]/85 text-[#f2d6d8]'
            }`}
          >
            {planet.name}
          </div>
        </Html>
      </group>
    </>
  );
};

interface SolarWorldProps {
  nodes: PlanetNode[];
  selectedId: string | null;
  reducedMotion: boolean;
  focusTarget: THREE.Vector3 | null;
  onSelect: (id: string, pos: THREE.Vector3) => void;
}

const SolarWorld: React.FC<SolarWorldProps> = ({
  nodes,
  selectedId,
  reducedMotion,
  focusTarget,
  onSelect,
}) => {
  const controlsRef = useRef<any>(null);
  const sunRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (sunRef.current && !reducedMotion) {
      sunRef.current.rotation.y += delta * 0.15;
    }
    if (controlsRef.current && focusTarget) {
      controlsRef.current.target.lerp(focusTarget, 0.08);
      controlsRef.current.update();
    }
  });

  return (
    <>
      <color attach="background" args={['#080304']} />
      <ambientLight intensity={0.48} color="#ff8b70" />
      <pointLight position={[0, 0, 0]} intensity={3.6} distance={45} color="#FF5148" />
      <directionalLight position={[10, 12, 8]} intensity={0.75} color="#FF8B70" />

      <Stars
        radius={65}
        depth={40}
        count={2400}
        factor={3.4}
        saturation={0.2}
        fade
        speed={reducedMotion ? 0 : 0.35}
      />

      <Sparkles
        count={85}
        scale={[22, 6, 22]}
        size={2.3}
        speed={reducedMotion ? 0 : 0.25}
        color="#FF5148"
        opacity={0.65}
      />

      <group>
        <mesh ref={sunRef}>
          <sphereGeometry args={[1.35, 48, 48]} />
          <meshStandardMaterial
            color="#D62935"
            emissive="#FF5148"
            emissiveIntensity={1.5}
            roughness={0.3}
          />
        </mesh>
        <mesh scale={[1.24, 1.24, 1.24]}>
          <sphereGeometry args={[1.35, 32, 32]} />
          <meshBasicMaterial
            color="#FF8B70"
            transparent
            opacity={0.22}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {nodes.map((planet) => (
        <OrbitingPlanet
          key={planet.id}
          planet={planet}
          isSelected={selectedId === planet.id}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={6}
        maxDistance={26}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={0.25}
        enableDamping
        dampingFactor={0.07}
      />
    </>
  );
};

interface SolarSystem3DProps {
  mode: ExplorerMode;
  categories: SolarCategoryPlanet[];
  projects: ProjectMission[];
  selectedId: string | null;
  reducedMotion: boolean;
  onSelectPlanet: (id: string) => void;
}

export const SolarSystem3D: React.FC<SolarSystem3DProps> = ({
  mode,
  categories,
  projects,
  selectedId,
  reducedMotion,
  onSelectPlanet,
}) => {
  const [focusTarget, setFocusTarget] = useState<THREE.Vector3 | null>(
    () => new THREE.Vector3(0, 0, 0)
  );

  const nodes: PlanetNode[] = useMemo(() => {
    const crimsonTones = ['#FF5148', '#FF8B70', '#D62935', '#941522', '#ffaa8a'];
    if (mode === 'categories') {
      return categories.map((cat, idx) => ({
        id: cat.id,
        name: cat.name,
        subtitle: cat.subtitle,
        color: crimsonTones[idx % crimsonTones.length],
        emissive: '#570B12',
        hasRings: cat.ring,
        orbitRadius: cat.orbitRadius,
        speed: cat.speed,
        size: cat.size,
        initialAngle: (idx / categories.length) * Math.PI * 2,
      }));
    }

    return projects.map((proj, idx) => ({
      id: proj.id,
      name: proj.name,
      subtitle: proj.subtitle,
      color: crimsonTones[idx % crimsonTones.length],
      emissive: '#570B12',
      hasRings: proj.hasRings,
      orbitRadius: proj.orbitRadius,
      speed: proj.orbitSpeed,
      size: proj.planetSize,
      initialAngle: (idx / projects.length) * Math.PI * 2 + 0.6,
    }));
  }, [mode, categories, projects]);

  const handleSelect = (id: string, pos: THREE.Vector3) => {
    setFocusTarget(pos.clone().multiplyScalar(0.35));
    onSelectPlanet(id);
  };

  return (
    <Canvas
      camera={{ position: [0, 10.5, 16.5], fov: 46 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
      onPointerMissed={() => setFocusTarget(new THREE.Vector3(0, 0, 0))}
    >
      <SolarWorld
        nodes={nodes}
        selectedId={selectedId}
        reducedMotion={reducedMotion}
        focusTarget={focusTarget}
        onSelect={handleSelect}
      />
    </Canvas>
  );
};

export default SolarSystem3D;
