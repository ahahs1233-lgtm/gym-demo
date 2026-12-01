import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  scrollProgress: number;
  reducedMotion: boolean;
  onContextLost: () => void;
}

const PARTICLE_COUNT = 110;

function ParticleField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 11;
      arr[i3 + 1] = (Math.random() - 0.5) * 7;
      arr[i3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x += delta * 0.012;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#C6FF00"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

function OrbitingLimeLight({ reducedMotion }: { reducedMotion: boolean }) {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const t = reducedMotion ? 0.8 : clock.getElapsedTime();
    lightRef.current.position.set(
      Math.cos(t * 0.85) * 3.2,
      Math.sin(t * 0.65) * 1.6 + 0.4,
      Math.sin(t * 0.85) * 2.4 + 1.2,
    );
  });

  return (
    <pointLight
      ref={lightRef}
      color="#C6FF00"
      intensity={14}
      distance={11}
      decay={2}
    />
  );
}

interface DumbbellRigProps {
  dragRot: React.MutableRefObject<{ x: number; y: number }>;
  tiltRot: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgress: number;
  reducedMotion: boolean;
}

function DumbbellModel({
  dragRot,
  tiltRot,
  scrollProgress,
  reducedMotion,
}: DumbbellRigProps) {
  const groupRef = useRef<THREE.Group>(null);

  const chromeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#eef2f5',
        metalness: 0.96,
        roughness: 0.13,
        envMapIntensity: 1.4,
      }),
    [],
  );

  const plateMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#17191d',
        metalness: 0.82,
        roughness: 0.34,
        envMapIntensity: 1.1,
      }),
    [],
  );

  const gripMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#252930',
        metalness: 0.55,
        roughness: 0.65,
      }),
    [],
  );

  const limeRimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C6FF00',
        emissive: '#C6FF00',
        emissiveIntensity: 2.3,
        metalness: 0.3,
        roughness: 0.25,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      chromeMat.dispose();
      plateMat.dispose();
      gripMat.dispose();
      limeRimMat.dispose();
    };
  }, [chromeMat, plateMat, gripMat, limeRimMat]);

  useFrame(({ clock }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const t = clock.getElapsedTime();

    if (!reducedMotion) {
      // 4-second breathing scale pulse: 1.0 -> 1.04
      const breathe = 1.02 + 0.02 * Math.sin((t * Math.PI) / 2);
      const scrollScale = 1 - scrollProgress * 0.12;
      group.scale.setScalar(breathe * scrollScale);

      // Gentle float
      group.position.y = Math.sin(t * 1.15) * 0.13 - scrollProgress * 0.35;

      // Smooth idle + drag + deviceorientation + scroll rotation
      const targetRotY =
        0.42 + t * 0.28 + dragRot.current.y + tiltRot.current.y + scrollProgress * 1.1;
      const targetRotX =
        0.22 + Math.sin(t * 0.6) * 0.08 + dragRot.current.x + tiltRot.current.x + scrollProgress * 0.35;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 6, delta);
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 6, delta);
      group.rotation.z = THREE.MathUtils.damp(group.rotation.z, -0.26, 6, delta);
    } else {
      group.scale.setScalar(1);
      group.position.y = 0;
      group.rotation.set(0.22 + dragRot.current.x, 0.45 + dragRot.current.y, -0.26);
    }
  });

  const sides = [-1, 1];

  return (
    <group ref={groupRef} rotation={[0.22, 0.45, -0.26]}>
      {/* Central Chrome Shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={chromeMat}>
        <cylinderGeometry args={[0.11, 0.11, 3.1, 28]} />
      </mesh>

      {/* Ergonomic Knurled Center Grip */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={gripMat}>
        <cylinderGeometry args={[0.145, 0.145, 1.05, 32]} />
      </mesh>

      {/* Center Lime Accent Rings */}
      {[-0.53, 0.53].map((xPos, i) => (
        <mesh
          key={`center-ring-${i}`}
          position={[xPos, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          material={limeRimMat}
        >
          <torusGeometry args={[0.142, 0.015, 12, 32]} />
        </mesh>
      ))}

      {/* Weight Stacks on Both Sides */}
      {sides.map((dir) => (
        <group key={`side-${dir}`}>
          {/* Inner Chrome Locking Collar */}
          <mesh
            position={[dir * 0.8, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={chromeMat}
          >
            <cylinderGeometry args={[0.22, 0.22, 0.14, 28]} />
          </mesh>

          {/* Primary Heavy Disc */}
          <mesh
            position={[dir * 1.02, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={plateMat}
          >
            <cylinderGeometry args={[0.74, 0.74, 0.24, 40]} />
          </mesh>

          {/* Chrome Bevel Ring on Primary Disc */}
          <mesh
            position={[dir * 0.91, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            material={chromeMat}
          >
            <torusGeometry args={[0.72, 0.028, 14, 48]} />
          </mesh>

          {/* Emissive Lime Rim on Primary Disc */}
          <mesh
            position={[dir * 1.13, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            material={limeRimMat}
          >
            <torusGeometry args={[0.735, 0.02, 12, 48]} />
          </mesh>

          {/* Secondary Outer Disc */}
          <mesh
            position={[dir * 1.29, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={chromeMat}
          >
            <cylinderGeometry args={[0.56, 0.62, 0.2, 36]} />
          </mesh>

          {/* Outer Lime Rim Ring */}
          <mesh
            position={[dir * 1.39, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            material={limeRimMat}
          >
            <torusGeometry args={[0.55, 0.018, 12, 40]} />
          </mesh>

          {/* Hex End Cap Bolt */}
          <mesh
            position={[dir * 1.48, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={plateMat}
          >
            <cylinderGeometry args={[0.21, 0.23, 0.14, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Hero3DCanvas({
  scrollProgress,
  reducedMotion,
  onContextLost,
}: Hero3DCanvasProps) {
  const dragRot = useRef({ x: 0, y: 0 });
  const tiltRot = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  // DeviceOrientation tilt reaction
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const clampedGamma = THREE.MathUtils.clamp(e.gamma, -35, 35) / 35;
      const clampedBeta = THREE.MathUtils.clamp(e.beta - 45, -35, 35) / 35;
      tiltRot.current.y = clampedGamma * 0.45;
      tiltRot.current.x = clampedBeta * 0.3;
    };

    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  return (
    <div
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
      onPointerDown={(e) => {
        dragging.current = true;
        lastPointer.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        const dx = e.clientX - lastPointer.current.x;
        const dy = e.clientY - lastPointer.current.y;
        lastPointer.current = { x: e.clientX, y: e.clientY };
        dragRot.current.y += dx * 0.012;
        dragRot.current.x = THREE.MathUtils.clamp(
          dragRot.current.x + dy * 0.008,
          -0.8,
          0.8,
        );
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 4.6], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            onContextLost();
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 4]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[-4, -2, -3]} intensity={1.1} color="#C6FF00" />
        <OrbitingLimeLight reducedMotion={reducedMotion} />

        {/* Procedural Studio Environment for crisp chrome reflections (zero external HDR fetch) */}
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#ffffff"
            position={[0, 4, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[6, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#C6FF00"
            position={[-4, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[3, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#d8e6ff"
            position={[4, -1, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[3, 4, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#ffffff"
            position={[0, -3, -2]}
            scale={[4, 4, 1]}
          />
        </Environment>

        <DumbbellModel
          dragRot={dragRot}
          tiltRot={tiltRot}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />

        <ParticleField reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
