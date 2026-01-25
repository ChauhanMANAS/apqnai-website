import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, Suspense, useMemo, useEffect } from "react";
import { useScroll, motion, useTransform, MotionValue, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

/* ========================= */
/* 3D CHIP EXPLOSION COMPONENT */
/* ========================= */

function ChipExplode({
  progress,
  activeLayer,
  selectedLayer
}: {
  progress: MotionValue<number>;
  activeLayer: number | null;
  selectedLayer: number | null;
}) {
  const { nodes } = useGLTF("/models/photonic_chip.glb");
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const layerPositions = useRef<THREE.Vector3[]>([]);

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

  useFrame((state) => {
    const scrollVal = progress.get();
    const t = THREE.MathUtils.smoothstep(scrollVal, 0.05, 0.95);
    const time = state.clock.elapsedTime;

    layers.forEach((layer, i) => {
      if (!layer || !materials.current[i]) return;
      // Expansion factor: 4
      const targetY = i * t * 4; 
      layer.position.y = THREE.MathUtils.lerp(layer.position.y, targetY, 0.1);
      
      if (!layerPositions.current[i]) layerPositions.current[i] = new THREE.Vector3();
      layer.getWorldPosition(layerPositions.current[i]);

      const mat = materials.current[i];
      layer.material = mat;

      if (layer.name.toLowerCase().includes("waveguide")) {
        const pulse = Math.sin(time * 4) * 0.5 + 0.5;
        const isActive = activeLayer === i || selectedLayer === i;
        mat.emissive.set(isActive ? "#00f2ff" : "#0088ff");
        mat.emissiveIntensity = isActive ? 5 : 2 + pulse * 2;
      } else {
        const isActive = activeLayer === i || selectedLayer === i;
        mat.emissive.set("#00f2ff"); 
        mat.emissiveIntensity = isActive ? (selectedLayer !== null ? 2 : 10) : 0;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, (selectedLayer !== null && !isActive) ? 0.1 : 1.0, 0.1);
      }
    });

    if (selectedLayer !== null && layerPositions.current[selectedLayer]) {
      const targetCenter = layerPositions.current[selectedLayer];
      const targetCameraPos = new THREE.Vector3(0, targetCenter.y, 18);
      state.camera.position.lerp(targetCameraPos, 0.07);
      state.camera.lookAt(0, targetCenter.y, 0);
      gl.toneMappingExposure = THREE.MathUtils.lerp(gl.toneMappingExposure, 0.6, 0.05);
    } else {
      state.camera.position.lerp(new THREE.Vector3(0, 10, 30), 0.05);
      state.camera.lookAt(0, 0, 0);
      gl.toneMappingExposure = THREE.MathUtils.lerp(gl.toneMappingExposure, 1.2, 0.05);
    }
  });

  return (
    // Group offset: -4
    <group ref={groupRef} scale={0.7} position={[0, -4, 0]}>
      {layers.map((layer) => (
        <primitive key={layer.uuid} object={layer} />
      ))}
    </group>
  );
}

/* ========================= */
/* MAIN SECTION */
/* ========================= */

export default function PhotonicChipSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // Smooth Fade-out for Heading
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const headerScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.9]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      // Auto-close side panel when scrolling past interactive range
      if (latest > 0.98 || latest < 0.02) {
        setSelectedLayer(null);
      }
    });
  }, [scrollYProgress]);

  const layerDetails = [
    { title: "Substrate", desc: "High-purity Silicon base for APQNAI operations." },
    { title: "Waveguides", desc: "Silicon Nitride paths for zero-loss photonic propagation." },
    { title: "Modulators", desc: "Electro-optic components for real-time signal encoding." },
    { title: "Detectors", desc: "Germanium-based absorbers for high-fidelity readout." }
  ];

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-[#020202]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Animated Heading */}
        <motion.div 
          style={{ opacity: headerOpacity, scale: headerScale }}
          className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
        >
          <h1 className="text-white text-7xl font-extralight tracking-tighter text-center max-w-4xl leading-tight">
            Photonic Quantum <br /> Processor Architecture
          </h1>
        </motion.div>

        {selectedLayer !== null && (
          <div className="absolute inset-0 z-[60]" onClick={() => setSelectedLayer(null)} />
        )}

        <Canvas camera={{ position: [0, 10, 30], fov: 20 }}>
          <color attach="background" args={["#020202"]} />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <ambientLight intensity={0.2} />
            <spotLight position={[20, 30, 20]} intensity={1} />
            <ChipExplode progress={scrollYProgress} activeLayer={activeLayer} selectedLayer={selectedLayer} />
            <ContactShadows position={[0, -4.1, 0]} opacity={0.4} scale={30} blur={3} />
          </Suspense>
          <EffectComposer multisampling={4}>
            <Bloom intensity={selectedLayer !== null ? 0.3 : 1.5} luminanceThreshold={0.2} radius={0.8} />
            <Noise opacity={0.02} />
            <Vignette darkness={1.2} />
          </EffectComposer>
        </Canvas>

        {/* LEFT PANEL UI */}
        <AnimatePresence>
          {selectedLayer !== null && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 120 }}
              className="fixed top-0 left-0 h-full w-[450px] bg-black/40 backdrop-blur-3xl border-r border-white/5 z-[100] p-20 flex flex-col justify-center pointer-events-auto"
            >
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span className="text-cyan-400 text-[10px] tracking-[0.6em] mb-6 block uppercase font-medium leading-none">Stage // 0{selectedLayer + 1}</span>
                <h2 className="text-6xl font-extralight text-white mb-6 tracking-tighter leading-none">{layerDetails[selectedLayer].title}</h2>
                <p className="text-white/40 leading-relaxed text-xl font-light mb-12">{layerDetails[selectedLayer].desc}</p>
                <div className="h-px w-24 bg-cyan-500/50 mb-12" />
                <button onClick={() => setSelectedLayer(null)} className="text-white/20 hover:text-white uppercase text-[10px] tracking-[0.5em] transition-all font-medium">
                  Exit Analysis // 0x
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0">
          {["Substrate", "Waveguides", "Modulators", "Detectors"].map((label, i) => (
            <Caption key={label} label={label} index={i} progress={scrollYProgress} setActiveLayer={setActiveLayer} setSelectedLayer={setSelectedLayer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Caption({ label, index, progress, setActiveLayer, setSelectedLayer }) {
  const baseTop = 90; 
  const spread = 25; 
  const top = useTransform(progress, [0, 1], [`${baseTop}%`, `${baseTop - index * spread}%`]);
  const opacity = useTransform(progress, [0.05, 0.25], [0, 1]);

  return (
    <motion.div
      style={{ top, opacity }}
      onMouseEnter={() => setActiveLayer(index)}
      onMouseLeave={() => setActiveLayer(null)}
      onClick={() => setSelectedLayer(index)}
      className="absolute right-[10%] flex items-center gap-12 -translate-y-1/2 cursor-pointer z-50 pointer-events-auto group"
    >
      <div className="h-[1px] w-16 bg-white/10 group-hover:bg-cyan-400 group-hover:w-24 transition-all duration-500" />
      <div className="flex flex-col text-right">
        <span className="text-[10px] tracking-[0.8em] uppercase text-white/20 mb-1 font-medium leading-none">Layer 0{index + 1}</span>
        <span className="text-4xl font-extralight text-white group-hover:text-cyan-400 transition-colors duration-500 tracking-tighter">{label}</span>
      </div>
    </motion.div>
  );
}