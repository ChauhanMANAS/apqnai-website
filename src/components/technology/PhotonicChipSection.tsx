import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";


/* ========================= */
/* 3D CHIP EXPLOSION */
/* ========================= */

function ChipExplode({
  progress,
  activeLayer,
}: {
  progress: MotionValue<number>;
  activeLayer: number | null;
}) {
  const { nodes } = useGLTF("/models/photonic_chip.glb");

  const layers = [
    nodes.Substrate,
    nodes.Waveguides,
    nodes.Modulators,
    nodes.Detectors,
  ] as THREE.Mesh[];

  // Clone materials ONCE
  const materials = useRef<THREE.MeshStandardMaterial[]>([]);
  if (materials.current.length === 0) {
    materials.current = layers.map((l) => {
      const m = (l.material as THREE.MeshStandardMaterial).clone();
      m.emissive = new THREE.Color("#000000");
      m.emissiveIntensity = 0;
      return m;
    });
  }

  useFrame(() => {
    const t = THREE.MathUtils.clamp(progress.get(), 0, 0.7);

    layers.forEach((layer, i) => {
      if (!layer) return;

      // Explosion spacing
      layer.position.y = i * t * 1.2;

      const mat = materials.current[i];
      layer.material = mat;

      if (activeLayer === i) {
        // ✨ Soft photonic glow
        mat.emissive.set("#bfe8e4"); // cyan-white
        mat.emissiveIntensity = 0.8;
        mat.color.setScalar(1.15);
      } else {
        mat.emissive.set("#000000");
        mat.emissiveIntensity = 0;
        mat.color.setScalar(1.0);
      }
    });
  });

  return (
    <group scale={0.55} position={[0, -0.7, 0]}>
      {layers.map((layer, i) => (
        <primitive key={i} object={layer} />
      ))}
    </group>
  );
}

/* ========================= */
/* CAPTION */
/* ========================= */

function Caption({
  label,
  index,
  progress,
  setActiveLayer,
}: {
  label: string;
  index: number;
  progress: MotionValue<number>;
  setActiveLayer: (i: number | null) => void;
}) {
  const baseTop = 68;
  const spread = 12;

  const top = useTransform(
    progress,
    [0, 0.7],
    [`${baseTop}%`, `${baseTop - index * spread}%`]
  );

  const opacity = useTransform(progress, [0.25, 0.5], [0, 1]);

  return (
    <motion.div
      style={{ top, opacity }}
      onMouseEnter={() => setActiveLayer(index)}
      onMouseLeave={() => setActiveLayer(null)}
      className="absolute right-[25%] flex items-center gap-6 -translate-y-1/2 cursor-default"
    >
      <div className="h-px w-10 bg-white/50" />
      <div className="flex flex-col">
        <span className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-2">
          Layer
        </span>
        <span className="text-lg font-semibold text-white">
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
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const layers = ["Substrate", "Waveguides", "Modulators", "Detectors"];

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
      <Canvas
        camera={{ position: [0, 2, 7], fov: 38 }}
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 1.4;
        }}
      >
        <color attach="background" args={["#000"]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[6, 8, 6]} intensity={1.4} />

        <ChipExplode
          progress={scrollYProgress}
          activeLayer={activeLayer}
        />

        {/* ===== STEP 6D: BLOOM ===== */}
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.05}          // subtle glow strength
            luminanceThreshold={0.15} // only bright areas bloom
            luminanceSmoothing={0.9}
            radius={0.65}             // soft halo, not fog
          />
        </EffectComposer>
      </Canvas>


        {/* Captions */}
        <div className="pointer-events-auto absolute inset-0">
          {layers.map((label, i) => (
            <Caption
              key={label}
              label={label}
              index={i}
              progress={scrollYProgress}
              setActiveLayer={setActiveLayer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
