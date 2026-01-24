import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { NeuralNetwork } from "./NeuralNetwork";

type NeuralSceneProps = {
  opacity?: number;
  speed?: number;
  morph?: number;
};

export default function NeuralScene({
  opacity = 1,
  speed = 1,
  morph = 0,
}: NeuralSceneProps) {
  return (
    <Canvas
      style={{
        width: "100%",
        height: "100%",
        opacity,
        transition: "opacity 0.5s ease",
      }}
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={2} />

      <NeuralNetwork speed={speed} morph={morph} />

      <EffectComposer>
        <Bloom
          intensity={0.55}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
      </EffectComposer>
    </Canvas>
  );
}
