import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";

/* ========================= */
/* 3D CHIP EXPLOSION */
/* ========================= */

// Note: I kept your logic but matched the spacing multiplier (1.2) for the UI
function ChipExplode({
  progress,
  onExplodeComplete,
}: {
  progress: MotionValue<number>;
  onExplodeComplete: () => void;
}) {
  const { nodes } = useGLTF("/models/photonic_chip.glb");

  const layers = [
    nodes.Substrate,
    nodes.Waveguides,
    nodes.Modulators,
    nodes.Detectors,
  ] as THREE.Mesh[];

  const completed = useRef(false);

  useFrame(() => {
    const t = THREE.MathUtils.clamp(progress.get(), 0, 0.7);

    layers.forEach((layer, i) => {
      if (!layer) return;
      // This logic moves index 0 (Substrate) 0 units, and index 3 (Detectors) the most
      layer.position.y = i * t * 1.2;
    });

    if (t >= 0.7 && !completed.current) {
      completed.current = true;
      onExplodeComplete();
    }
  });

  return (
    <group scale={0.55} position={[0, -0.7, 0]}>
      {layers.map((layer, idx) => (
        <primitive key={idx} object={layer} />
      ))}
    </group>
  );
}

/* ========================= */
/* ANIMATED CAPTION */
/* ========================= */

function Caption({
  label,
  index,
  progress,
}: {
  label: string;
  index: number;
  progress: MotionValue<number>;
}) {
  /**
   * TUNING GUIDE:
   * 1. baseTop: Adjust this to move all labels up or down together.
   * 2. spread: Adjust this if the labels are expanding faster/slower than the 3D layers.
   */
  const baseTop = 68; // Starting % from top for the bottom-most layer (Substrate)
  const spread = 12;  // Vertical gap between labels in viewport height units

  // We reverse the index (3 - index) because Substrate is index 0 (bottom) 
  // but in your UI list it's at the bottom.
  const y = useTransform(
    progress, 
    [0, 0.7], 
    [`${baseTop}%`, `${baseTop - (index * spread)}%`]
  );

  const opacity = useTransform(progress, [0.2, 0.5], [0, 1]);

  return (
    <motion.div
      style={{ top: y, opacity }}
      className="absolute right-[25%] flex items-center gap-6 -translate-y-1/2"
    >
      <div className="h-px w-10 bg-white/50" />
      <div className="flex flex-col">
        <span className="text-[10px] tracking-[0.5em] uppercase text-white/40 leading-none mb-2">
          Layer
        </span>
        <span className="text-lg font-semibold text-white tracking-tight leading-none">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

/* ========================= */
/* MAIN SECTION */
/* ========================= */

export default function PhotonicChipSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const layerNames = ["Substrate", "Waveguides", "Modulators", "Detectors"];

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas camera={{ position: [0, 2, 7], fov: 38 }}>
          <color attach="background" args={["#000"]} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[6, 8, 6]} intensity={1.4} />

          <ChipExplode 
            progress={scrollYProgress} 
            onExplodeComplete={() => {}} 
          />
        </Canvas>

        {/* Labels dynamic container */}
        <div className="pointer-events-none absolute inset-0">
          {layerNames.map((name, i) => (
            <Caption 
              key={name} 
              label={name} 
              index={i} 
              progress={scrollYProgress} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}