import { Suspense, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

interface RigProps {
  scrollRef: MutableRefObject<number>;
  reducedMotion: boolean;
}

/** Chrome-and-glass sculptural object with mouse parallax + scroll morph. */
function Sculpture({ scrollRef, reducedMotion }: RigProps) {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const scroll = scrollRef.current; // 0 at top → 1 when hero scrolled past
    const speed = reducedMotion ? 0.15 : 1;

    // mouse parallax — eased follow
    const targetX = state.pointer.y * 0.35 * speed;
    const targetY = state.pointer.x * 0.55 * speed;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX + scroll * 0.9, 2.2, delta);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY + scroll * 1.6, 2.2, delta);

    // scroll transformation — sinks, shrinks and drifts as you leave the hero
    g.position.y = THREE.MathUtils.damp(g.position.y, -scroll * 1.4 + Math.sin(t * 0.6) * 0.06, 3, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, scroll * 0.7, 3, delta);
    const s = 1 - scroll * 0.25;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 3, delta));

    if (knot.current) {
      knot.current.rotation.z = t * 0.12 * speed;
      knot.current.rotation.x = Math.sin(t * 0.25) * 0.18 * speed;
    }
    if (core.current) {
      core.current.rotation.y = -t * 0.35 * speed;
      core.current.rotation.x = t * 0.2 * speed;
      const pulse = 1 + Math.sin(t * 1.6) * 0.06;
      core.current.scale.setScalar(pulse);
    }
    if (ringA.current) {
      ringA.current.rotation.z = t * 0.22 * speed;
      ringA.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.12;
    }
    if (ringB.current) {
      ringB.current.rotation.z = -t * 0.16 * speed;
      ringB.current.rotation.x = Math.PI / 1.7 + Math.cos(t * 0.24) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <Float speed={reducedMotion ? 0.6 : 1.6} rotationIntensity={0.25} floatIntensity={0.7}>
        {/* glass-chrome knot */}
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.05, 0.32, 260, 36]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={1.4}
            roughness={0.12}
            transmission={1}
            ior={1.45}
            chromaticAberration={0.06}
            anisotropy={0.4}
            distortion={0.18}
            distortionScale={0.4}
            temporalDistortion={0.12}
            color="#cfd4ff"
            attenuationColor="#8B5CF6"
            attenuationDistance={1.8}
          />
        </mesh>

        {/* luminous core */}
        <mesh ref={core}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#1b1035"
            emissive="#8B5CF6"
            emissiveIntensity={2.4}
            wireframe
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshBasicMaterial color="#00D4FF" />
        </mesh>

        {/* orbital chrome rings */}
        <mesh ref={ringA}>
          <torusGeometry args={[1.85, 0.016, 16, 140]} />
          <meshStandardMaterial color="#e8e9f5" metalness={1} roughness={0.15} />
        </mesh>
        <mesh ref={ringB}>
          <torusGeometry args={[2.2, 0.01, 16, 140]} />
          <meshStandardMaterial
            color="#8B5CF6"
            metalness={0.9}
            roughness={0.25}
            emissive="#8B5CF6"
            emissiveIntensity={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
}

interface HeroSceneProps {
  scrollRef: MutableRefObject<number>;
  reducedMotion: boolean;
}

export default function HeroScene({ scrollRef, reducedMotion }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.25} />
        <pointLight position={[-6, 3, 4]} intensity={26} color="#8B5CF6" />
        <pointLight position={[6, -3, 3]} intensity={20} color="#00D4FF" />
        <pointLight position={[0, 4, -3]} intensity={10} color="#C7F36B" />

        <Sculpture scrollRef={scrollRef} reducedMotion={reducedMotion} />

        {/* floating dust / particles */}
        <Sparkles count={110} scale={[11, 7, 5]} size={2.2} speed={reducedMotion ? 0.1 : 0.45} color="#a5b4ff" opacity={0.55} />
        <Sparkles count={50} scale={[9, 6, 4]} size={4} speed={reducedMotion ? 0.05 : 0.3} color="#00D4FF" opacity={0.4} />

        {/* procedural studio reflections — no external HDR fetch */}
        <Environment resolution={256}>
          <Lightformer intensity={4} position={[0, 3, 2]} scale={[6, 2, 1]} color="#ffffff" />
          <Lightformer intensity={3} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[5, 1.4, 1]} color="#8B5CF6" />
          <Lightformer intensity={3} position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[5, 1.4, 1]} color="#00D4FF" />
          <Lightformer intensity={1.6} position={[0, -4, 2]} scale={[6, 1.6, 1]} color="#C7F36B" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
