import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, Suspense, useMemo } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

/* ========================= */
/* 3D CHIP EXPLOSION COMPONENT */
/* ========================= */

function ChipExplode({
  progress,
  activeLayer,
}: {
  progress: MotionValue<number>;
  activeLayer: number | null;
}) {
  const { nodes } = useGLTF("/models/photonic_chip.glb");

  const layers = useMemo(() => {
    const searchTerms = ["Substrate", "Waveguides", "Modulators", "Detectors"];
    return searchTerms.map((term) => {
      return Object.values(nodes).find(
        (n) => n.type === "Mesh" && n.name.toLowerCase().includes(term.toLowerCase())
      ) as THREE.Mesh;
    }).filter(Boolean);
  }, [nodes]);

  const materials = useRef<THREE.MeshStandardMaterial[]>([]);
  
  if (materials.current.length === 0 && layers.length > 0) {
    materials.current = layers.map((l) => {
      const m = (l.material as THREE.MeshStandardMaterial).clone();
      m.envMapIntensity = 2.5;
      m.transparent = true; 
      return m;
    });
  }

  useFrame(() => {
    const scrollVal = progress.get();
    // Use a smoothstep to make the start/end of the scroll feel more natural
    const t = THREE.MathUtils.smoothstep(scrollVal, 0.05, 0.9);

    layers.forEach((layer, i) => {
      if (!layer || !materials.current[i]) return;

      // Spacing logic: Increased to 4.5 for more drama, but kept in-bounds
      const targetY = i * t * 3.5;
      layer.position.y = THREE.MathUtils.lerp(layer.position.y, targetY, 0.12);

      const mat = materials.current[i];
      layer.material = mat;

      if (activeLayer === i) {
        mat.emissive.set("#87eaf1"); 
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 15, 0.1);
        mat.opacity = 1.0;
      } else {
        mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 0, 0.1);
        const targetOpacity = activeLayer !== null ? 0.3 : 1.0;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
      }
      mat.needsUpdate = true;
    });
  });

  return (
    // Lowered the initial Y position to -4 to account for the upward explosion
    <group scale={0.75} position={[0, -4, 0]}>
      {layers.map((layer) => (
        <primitive key={layer.uuid} object={layer} />
      ))}
    </group>
  );
}

/* ========================= */
/* CAPTION COMPONENT */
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
  const spread = 14;

  const top = useTransform(
    progress,
    [0, 1],
    [`${baseTop}%`, `${baseTop - index * spread}%`]
  );

  const opacity = useTransform(progress, [0.05, 0.2], [0, 1]);

  return (
    <motion.div
      style={{ top, opacity }}
      onMouseEnter={() => setActiveLayer(index)}
      onMouseLeave={() => setActiveLayer(null)}
      className="absolute right-[12%] flex items-center gap-10 -translate-y-1/2 cursor-pointer z-50 pointer-events-auto group"
    >
      <div className="h-[1px] w-14 bg-white/10 group-hover:bg-cyan-400 group-hover:w-20 transition-all duration-500" />
      <div className="flex flex-col">
        <span className="text-[10px] tracking-[0.7em] uppercase text-white/20 mb-1 font-light">
          Layer 0{index + 1}
        </span>
        <span className="text-3xl font-extralight text-white group-hover:text-cyan-400 transition-colors duration-500 tracking-tight">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

/* ========================= */
/* MAIN SECTION EXPORT */
/* ========================= */

export default function PhotonicChipSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-[#020202]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas
          // INCREASED FAR CLIPPING (to 1000) to prevent the model from cutting off
          camera={{ position: [30, 10, 15], fov: 25, near: 0.1, far: 1000 }}
          gl={{ 
            antialias: true,
            powerPreference: "high-performance" 
          }}
          onCreated={({ gl }) => {
            gl.toneMappingExposure = 1.3;
          }}
        >
          <color attach="background" args={["#020202"]} />
          
          <Suspense fallback={null}>
            <Environment preset="city" />
            
            <ambientLight intensity={0.2} />
            <spotLight position={[20, 30, 20]} angle={0.15} penumbra={1} intensity={2.5} castShadow />
            <pointLight position={[-15, -15, -15]} color="#0033ff" intensity={0.8} />

            <ChipExplode
              progress={scrollYProgress}
              activeLayer={activeLayer}
            />

            <ContactShadows 
              position={[0, -4.1, 0]} 
              opacity={0.5} 
              scale={30} 
              blur={3} 
              far={10} 
            />
          </Suspense>

          <EffectComposer multisampling={4}>
            <Bloom
              intensity={0.5}          
              luminanceThreshold={0.15} 
              luminanceSmoothing={1}
              radius={0.4} 
            />
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.05} darkness={1.2} />
          </EffectComposer>
        </Canvas>

        {/* Captions */}
        <div className="pointer-events-none absolute inset-0">
          {["Substrate", "Waveguides", "Modulators", "Detectors"].map((label, i) => (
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