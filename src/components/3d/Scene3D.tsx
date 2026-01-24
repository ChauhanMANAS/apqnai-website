import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { PhotonicParticles } from "./PhotonicParticles";
import { QuantumFlux } from "./QuantumFlux";
import { NeuronTransfer } from "./NeuronTransfer";

interface Scene3DProps {
  variant?: "particles" | "flux" | "neurons" | "combined";
  className?: string;
}

export function Scene3D({ variant = "combined", className = "" }: Scene3DProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          
          {(variant === "particles" || variant === "combined") && (
            <PhotonicParticles count={400} color="#666666" size={0.03} />
          )}
          
          {(variant === "flux" || variant === "combined") && (
            <QuantumFlux count={60} />
          )}
          
          {(variant === "neurons" || variant === "combined") && (
            <group position={[0, 0, -5]}>
              <NeuronTransfer nodeCount={30} />
            </group>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
