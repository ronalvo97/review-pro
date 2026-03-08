import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function MengerSponge({ size = 12, depth = 2, position = [0, 4, 0] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const positions: [number, number, number][] = [];

    function generate(s: number, d: number, pos: [number, number, number]) {
      if (d === 0) {
        positions.push(pos);
        return;
      }
      const sub = s / 3;
      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const zeros = (x === 0 ? 1 : 0) + (y === 0 ? 1 : 0) + (z === 0 ? 1 : 0);
            if (zeros >= 2) continue;
            generate(sub, d - 1, [
              pos[0] + x * sub,
              pos[1] + y * sub,
              pos[2] + z * sub,
            ]);
          }
        }
      }
    }

    generate(size, depth, position);
    return { positions, cubeSize: size / Math.pow(3, depth) };
  }, [size, depth, position]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.35;
      groupRef.current.position.y = 4 + Math.sin(t * 1.5) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {geometry.positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[geometry.cubeSize, geometry.cubeSize, geometry.cubeSize]} />
          <meshStandardMaterial
            color="#FFD700"
            metalness={1.0}
            roughness={0.08}
            emissive="#996600"
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

function ChipBase() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.25;
      groupRef.current.rotation.x = Math.sin(t * 0.4) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Substrate */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[20, 0.6, 20]} />
        <meshStandardMaterial color="#111111" metalness={0.95} roughness={0.15} emissive="#050505" />
      </mesh>
      {/* Metal 1 — copper */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[18, 0.3, 18]} />
        <meshStandardMaterial color="#B87333" metalness={0.95} roughness={0.25} emissive="#3a2210" />
      </mesh>
      <MengerSponge />
      {/* Thrust beam */}
      <mesh position={[0, 17, 0]}>
        <cylinderGeometry args={[5, 7, 20, 32, 1, true]} />
        <meshBasicMaterial color="#FFD700" transparent opacity={0.06} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function GoldParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 600;

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
      vel.push({
        x: (Math.random() - 0.5) * 0.015,
        y: (Math.random() - 0.5) * 0.015,
        z: (Math.random() - 0.5) * 0.015,
      });
    }
    return [pos, vel];
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const pp = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pp[i * 3] += velocities[i].x;
      pp[i * 3 + 1] += velocities[i].y;
      pp[i * 3 + 2] += velocities[i].z;
      if (Math.abs(pp[i * 3]) > 50) pp[i * 3] *= -1;
      if (Math.abs(pp[i * 3 + 1]) > 50) pp[i * 3 + 1] *= -1;
      if (Math.abs(pp[i * 3 + 2]) > 50) pp[i * 3 + 2] *= -1;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = clock.getElapsedTime() * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FFD700"
        size={0.12}
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function Lights() {
  const keyRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (keyRef.current) {
      keyRef.current.intensity = 2.5 + Math.sin(clock.getElapsedTime() * 1.8) * 0.4;
    }
  });

  return (
    <>
      <ambientLight color="#1a1a1a" intensity={0.3} />
      <pointLight ref={keyRef} color="#FFD700" intensity={2.5} distance={80} position={[10, 20, 15]} />
      <pointLight color="#B87333" intensity={1.5} distance={60} position={[-15, 5, -10]} />
      <pointLight color="#FFEC8B" intensity={1} distance={50} position={[0, -5, 20]} />
    </>
  );
}

const RegulusScene = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 8, 32], fov: 55, near: 0.1, far: 1000 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        style={{ background: "#0a0a0a" }}
      >
        <Lights />
        <ChipBase />
        <GoldParticles />
      </Canvas>
    </div>
  );
};

export default RegulusScene;
