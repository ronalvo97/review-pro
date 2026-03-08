import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

/* ─── Instanced Menger Sponge ─── */
function MengerSponge({ size = 10, depth = 3, position = [0, 0, 0] as [number, number, number] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { cubeSize, matrices } = useMemo(() => {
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

    const cs = size / Math.pow(3, depth);
    const mats = positions.map((p) => {
      const m = new THREE.Matrix4();
      m.setPosition(p[0], p[1], p[2]);
      return m;
    });

    return { cubeSize: cs, matrices: mats };
  }, [size, depth, position]);

  useEffect(() => {
    if (!meshRef.current) return;
    matrices.forEach((m, i) => {
      meshRef.current!.setMatrixAt(i, m);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.15;
    meshRef.current.rotation.x = Math.sin(t * 0.08) * 0.15;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.3;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, matrices.length]} castShadow receiveShadow>
      <boxGeometry args={[cubeSize, cubeSize, cubeSize]} />
      <meshPhysicalMaterial
        color="#FFD700"
        metalness={1.0}
        roughness={0.05}
        envMapIntensity={2.5}
        clearcoat={0.3}
        clearcoatRoughness={0.1}
        emissive="#4a3500"
        emissiveIntensity={0.3}
      />
    </instancedMesh>
  );
}

/* ─── Energy Core — glowing sphere at center ─── */
function EnergyCore() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const s = 1.2 + Math.sin(t * 2) * 0.15;
    ref.current.scale.set(s, s, s);
    (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 
      2 + Math.sin(t * 3) * 0.8;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.2, 32, 32]} />
      <meshStandardMaterial
        color="#FFD700"
        emissive="#FFD700"
        emissiveIntensity={2}
        transparent
        opacity={0.6}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ─── Orbital Rings ─── */
function OrbitalRing({ radius, speed, tilt, thickness = 0.02 }: { radius: number; speed: number; tilt: number; thickness?: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = tilt;
    ref.current.rotation.y = clock.getElapsedTime() * speed;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshStandardMaterial
        color="#FFD700"
        emissive="#B87333"
        emissiveIntensity={1.5}
        transparent
        opacity={0.4}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ─── Particle Field (instanced for performance) ─── */
function GoldParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 800;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 + Math.random() * 35;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.02;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        color="#FFD700"
        size={0.08}
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Volumetric Light Cone ─── */
function LightCone() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 
      0.03 + Math.sin(clock.getElapsedTime() * 1.5) * 0.015;
  });

  return (
    <mesh ref={ref} position={[0, 12, 0]}>
      <coneGeometry args={[8, 20, 32, 1, true]} />
      <meshBasicMaterial
        color="#FFD700"
        transparent
        opacity={0.04}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ─── Lights ─── */
function Lights() {
  const keyRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (keyRef.current) {
      keyRef.current.intensity = 3 + Math.sin(clock.getElapsedTime() * 1.8) * 0.5;
    }
  });

  return (
    <>
      <ambientLight color="#0a0a0a" intensity={0.4} />
      <pointLight ref={keyRef} color="#FFD700" intensity={3} distance={80} position={[10, 15, 15]} castShadow />
      <pointLight color="#B87333" intensity={2} distance={60} position={[-15, 5, -10]} />
      <pointLight color="#FFEC8B" intensity={1.5} distance={50} position={[0, -10, 20]} />
      <spotLight
        color="#FFD700"
        intensity={4}
        distance={100}
        angle={0.3}
        penumbra={0.8}
        position={[0, 30, 0]}
        target-position={[0, 0, 0]}
      />
    </>
  );
}

/* ─── Slow camera drift ─── */
function CameraRig() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.1) * 3;
    camera.position.y = 5 + Math.sin(t * 0.15) * 2;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── Main Scene ─── */
const RegulusScene = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 5, 28], fov: 50, near: 0.1, far: 500 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.4,
        }}
        shadows
        style={{ background: "#050505" }}
      >
        <fog attach="fog" args={["#050505", 40, 120]} />

        <Lights />
        <CameraRig />

        {/* Core structure */}
        <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.3}>
          <MengerSponge />
        </Float>

        <EnergyCore />

        {/* Orbital rings */}
        <OrbitalRing radius={7} speed={0.3} tilt={0.4} thickness={0.03} />
        <OrbitalRing radius={9} speed={-0.2} tilt={-0.6} thickness={0.02} />
        <OrbitalRing radius={11.5} speed={0.15} tilt={1.2} thickness={0.015} />

        <LightCone />
        <GoldParticles />

        {/* Environment for reflections */}
        <Environment preset="night" />

        {/* Post-processing */}
        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={0.3}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0005, 0.0005)}
            radialModulation={false}
            modulationOffset={0}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default RegulusScene;
