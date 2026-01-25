import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, useScroll } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function ChipLayers() {
  const scroll = useScroll();

  const substrate = useRef<THREE.Mesh>(null!);
  const waveguides = useRef<THREE.Mesh>(null!);
  const modulators = useRef<THREE.Mesh>(null!);
  const detectors = useRef<THREE.Mesh>(null!);

  const layers = [substrate, waveguides, modulators, detectors];

  useFrame(() => {
    const t = scroll.offset; // 0 → 1
    layers.forEach((layer, i) => {
      if (!layer.current) return;
      layer.current.position.z = i * 0.35 * t * 4;
    });
  });

  return (
    <group scale={0.9}>
      <mesh ref={substrate}>
        <boxGeometry args={[3, 0.25, 3]} />
        <meshStandardMaterial color="#0b0b0b" />
      </mesh>

      <mesh ref={waveguides}>
        <boxGeometry args={[2.8, 0.08, 2.8]} />
        <meshStandardMaterial color="#161616" />
      </mesh>

      <mesh ref={modulators}>
        <boxGeometry args={[2.4, 0.08, 2.4]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>

      <mesh ref={detectors}>
        <boxGeometry args={[2.0, 0.08, 2.0]} />
        <meshStandardMaterial color="#292929" />
      </mesh>

      {/* Photonic signal */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[2.2, 0.02, 0.02]} />
        <meshStandardMaterial
          emissive="#00ffff"
          emissiveIntensity={2}
          color="#003333"
        />
      </mesh>
    </group>
  );
}

export function PhotonicChipScroll() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 2.2, 5.5], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#000"]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} />

        <ScrollControls pages={1} damping={0.25}>
          <ChipLayers />
        </ScrollControls>
      </Canvas>
    </div>
  );
}
